package com.SE.Vibe.Coding_Base.ingestion;

import static com.SE.Vibe.Coding_Base.ingestion.FakeBroker.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.spy;

import java.nio.charset.StandardCharsets;
import java.time.Clock;
import java.time.Duration;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

import com.SE.Vibe.Coding_Base.config.MqttProperties;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineState;
import com.SE.Vibe.Coding_Base.twin.TwinRegistry;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

/** The subscriber with a real network connection to {@link FakeBroker}. */
class MqttSubscriberTest {

	private static final Duration RETRY = Duration.ofMillis(200);
	private static final String TOPIC = "PLC/Island 1/HighBay/HighBay01/measurements/internal/isExecuting";
	private static final String COUNTER =
			"PLC/Island 1/HighBay/HighBay01/measurements/input/highbaySensHorizontalEncoderCounter";

	private final TwinRegistry registry = new TwinRegistry();
	private final MessageProcessor processor = new MessageProcessor(registry);
	private MqttSubscriber subscriber;
	private FakeBroker broker;

	@AfterEach
	void tearDown() {
		if (subscriber != null) {
			subscriber.stop();
		}
		if (broker != null) {
			broker.close();
		}
	}

	@Test
	void connectsWithMqtt311AndSubscribesToTheLineWithQos1() {
		broker = new FakeBroker();
		start(broker.url(), "", "");

		FakeBroker.Connect connect = broker.awaitConnect();
		assertEquals("MQTT", connect.protocolName());
		assertEquals(4, connect.protocolLevel(), "protocol level of MQTT 3.1.1");
		assertTrue(connect.cleanSession());
		assertFalse(connect.willFlag(), "last will");
		assertTrue(connect.clientId().startsWith("ftdt-"), connect.clientId());
		assertNull(connect.username());
		assertNull(connect.password());
		assertEquals(new FakeBroker.Subscribe("PLC/#", 1), broker.awaitSubscribe());
		await("the connection", subscriber::isConnected);
	}

	@Test
	void sendsTheConfiguredCredentials() {
		broker = new FakeBroker();
		start(broker.url(), "reader", "from-settings");

		FakeBroker.Connect connect = broker.awaitConnect();

		assertEquals("reader", connect.username());
		assertEquals("from-settings", connect.password());
	}

	@Test
	void processesEveryMessageInOrderAndNeverPublishes() {
		List<Object> seen = Collections.synchronizedList(new ArrayList<>());
		processor.addListener((previous, current) -> seen.add(current.attribute("horizontal")));
		broker = new FakeBroker();
		start(broker.url(), "", "");
		broker.awaitSubscribe();

		List<Object> sent = new ArrayList<>();
		int last = 0;
		for (long count = 1; count <= 500; count++) {
			last = broker.deliver(COUNTER, json(String.valueOf(count)));
			sent.add(count);
		}
		await("500 messages", () -> processor.counts().received() == 500);

		assertEquals(sent, seen);
		for (int id = 1; id <= last; id++) {
			broker.awaitAcknowledgement(id);
		}
		subscriber.stop();
		await("the DISCONNECT", () -> broker.packetTypes().contains(FakeBroker.DISCONNECT));
		assertFalse(broker.packetTypes().contains(FakeBroker.PUBLISH), broker.packetTypes().toString());
	}

	@Test
	void malformedBytesNeitherEndTheConnectionNorAffectLaterMessages() {
		broker = new FakeBroker();
		start(broker.url(), "", "");
		broker.awaitConnect();
		broker.awaitSubscribe();

		byte[] binary = new byte[256];
		for (int i = 0; i < binary.length; i++) {
			binary[i] = (byte) i;
		}
		broker.deliver(TOPIC, binary);
		broker.deliver(TOPIC, new byte[0]);
		broker.deliver(TOPIC, ("{\"value\":" + "[".repeat(100_000)).getBytes(StandardCharsets.UTF_8));
		broker.deliver("PLC/short", binary);
		broker.deliver(TOPIC, new byte[2_000_000]);
		broker.deliver(TOPIC, json("true"));

		await("the valid message", () -> state() == MachineState.RUNNING);
		assertEquals(new MessageCounts(6, 1, 5), processor.counts());
		assertTrue(subscriber.isConnected());
		assertTrue(broker.noConnectWithin(Duration.ofSeconds(2)), "it reconnected");
	}

	@Test
	void aFailureWhileProcessingKeepsTheConnectionAndLaterMessages() {
		MessageProcessor failing = spy(processor);
		doThrow(new AssertionError("processing broke")).doCallRealMethod()
				.when(failing).process(anyString(), any(), any());
		broker = new FakeBroker();
		MqttProperties properties = new MqttProperties();
		properties.setUrl(broker.url());
		subscriber = new MqttSubscriber(properties, failing, Clock.systemUTC(), RETRY);
		subscriber.start();
		broker.awaitConnect();
		broker.awaitSubscribe();

		int first = broker.deliver(TOPIC, json("true"));
		int second = broker.deliver(TOPIC, json("true"));

		await("the second message", () -> state() == MachineState.RUNNING);
		broker.awaitAcknowledgement(first);
		broker.awaitAcknowledgement(second);
		assertTrue(subscriber.isConnected());
		assertTrue(broker.noConnectWithin(Duration.ofSeconds(2)), "it reconnected");
	}

	@Test
	void keepsTryingWithOneLoopWhileTheBrokerRejectsTheConnection() {
		broker = new FakeBroker();
		broker.answerConnectWith(5); // not authorised
		start(broker.url(), "reader", "wrong");
		for (int attempt = 0; attempt < 4; attempt++) {
			broker.awaitConnect();
		}
		assertFalse(subscriber.isConnected());

		broker.answerConnectWith(0);

		broker.awaitSubscribe();
		await("the connection", subscriber::isConnected);
		broker.deliver(TOPIC, json("true"));
		await("the message", () -> state() == MachineState.RUNNING);
		// An attempt may have been under way while the answer changed; after the success none may follow.
		while (!broker.noConnectWithin(Duration.ZERO)) {
			// drop connects that were already recorded
		}
		assertTrue(broker.noConnectWithin(Duration.ofSeconds(8)), "a second retry loop is still running");
		assertTrue(subscriber.isConnected());
	}

	@Test
	void keepsTryingUntilTheBrokerAppears() throws InterruptedException {
		int port = FakeBroker.freePort();
		start("tcp://127.0.0.1:" + port, "", "");
		// Several attempts fail first.
		Thread.sleep(RETRY.toMillis() * 5);
		assertFalse(subscriber.isConnected());

		broker = new FakeBroker(port);

		broker.awaitSubscribe();
		await("the connection", subscriber::isConnected);
		broker.deliver(TOPIC, json("true"));
		await("the message", () -> state() == MachineState.RUNNING);
	}

	@Test
	void reconnectsAndSubscribesAgainAfterEveryBrokerRestart() {
		broker = new FakeBroker();
		start(broker.url(), "", "");
		broker.awaitConnect();
		broker.awaitSubscribe();

		for (int restart = 1; restart <= 2; restart++) {
			broker.stop();
			await("the loss", () -> !subscriber.isConnected());
			broker.start();

			broker.awaitConnect();
			assertEquals(new FakeBroker.Subscribe("PLC/#", 1), broker.awaitSubscribe());
			await("the reconnect", subscriber::isConnected);
			broker.deliver(TOPIC, json(String.valueOf(restart % 2 == 1)));
			MachineState expected = restart % 2 == 1 ? MachineState.RUNNING : MachineState.IDLE;
			await("message after restart " + restart,
					() -> processor.counts().received() > 0 && state() == expected);
		}
		assertEquals(2, processor.counts().applied());
		// One CONNECT per outage: no second retry loop runs beside the library's reconnect.
		assertTrue(broker.noConnectWithin(Duration.ofSeconds(5)), "a further connect arrived");
	}

	@Test
	void asksAgainAfterARefusedSubscription() {
		broker = new FakeBroker();
		broker.refuseSubscriptions(true);
		start(broker.url(), "", "");
		broker.awaitSubscribe();
		broker.awaitSubscribe();

		broker.refuseSubscriptions(false);
		broker.awaitSubscribe();

		broker.deliver(TOPIC, json("true"));
		await("the message", () -> state() == MachineState.RUNNING);
		assertTrue(subscriber.isConnected());
	}

	@Test
	void stopsPromptlyWhileTheBrokerIsGoneAndStaysAway() {
		broker = new FakeBroker();
		start(broker.url(), "", "");
		broker.awaitConnect();
		broker.awaitSubscribe();
		broker.stop();
		await("the loss", () -> !subscriber.isConnected());

		assertTimeoutPreemptively(Duration.ofSeconds(5), () -> subscriber.stop());
		String reconnectThread = "MQTT Reconnect: " + subscriber.clientId();
		await("the end of the reconnect timer thread", () -> Thread.getAllStackTraces().keySet().stream()
				.noneMatch(thread -> thread.getName().equals(reconnectThread)));
		broker.start();

		assertTrue(broker.noConnectWithin(Duration.ofSeconds(10)), "it connected after stop");
		assertFalse(subscriber.isRunning());
	}

	/**
	 * The library calls the loss handler and then creates its reconnect timer, on one thread. A stop in
	 * between comes before there is a timer to cancel.
	 */
	@Test
	void noReconnectTimerSurvivesAStopThatComesJustBeforeTheLibraryCreatesIt() throws InterruptedException {
		broker = new FakeBroker();
		start(broker.url(), "", "");
		broker.awaitConnect();
		broker.awaitSubscribe();
		CountDownLatch handling = new CountDownLatch(1);
		CountDownLatch stopped = new CountDownLatch(1);
		subscriber.afterConnectionLost = () -> {
			handling.countDown();
			try {
				stopped.await(20, TimeUnit.SECONDS);
			}
			catch (InterruptedException ex) {
				Thread.currentThread().interrupt();
			}
		};
		String reconnectThread = "MQTT Reconnect: " + subscriber.clientId();
		broker.stop();
		assertTrue(handling.await(10, TimeUnit.SECONDS), "the loss was not noticed");

		assertTimeoutPreemptively(Duration.ofSeconds(5), () -> subscriber.stop());
		stopped.countDown();

		// Longer than a late timer takes to appear and to be cancelled. One that is not cancelled stays.
		Thread.sleep(1_500);
		assertTrue(Thread.getAllStackTraces().keySet().stream()
				.noneMatch(thread -> thread.getName().equals(reconnectThread)), "a reconnect timer survived the stop");
	}

	@Test
	void stopsPromptlyBeforeTheFirstConnectionAndStaysAway() {
		int port = FakeBroker.freePort();
		start("tcp://127.0.0.1:" + port, "", "");

		assertTimeoutPreemptively(Duration.ofSeconds(5), () -> subscriber.stop());
		broker = new FakeBroker(port);

		assertTrue(broker.noConnectWithin(Duration.ofSeconds(3)), "it connected after stop");
	}

	@Test
	void stopAbortsAConnectionAttemptThatIsInProgress() {
		broker = new FakeBroker();
		broker.holdConnack();
		start(broker.url(), "", "");
		broker.awaitConnect();

		assertTimeoutPreemptively(Duration.ofSeconds(5), () -> subscriber.stop());
		broker.releaseConnack();

		await("no connection", () -> !subscriber.isConnected());
		assertTrue(broker.noConnectWithin(Duration.ofSeconds(3)), "it connected again");
		assertFalse(subscriber.isConnected(), "connected after stop");
		assertFalse(broker.packetTypes().contains(FakeBroker.SUBSCRIBE), "subscribed after stop");
		await("the end of the client's threads", () -> Thread.getAllStackTraces().keySet().stream()
				.noneMatch(thread -> thread.getName().endsWith(subscriber.clientId())));
	}

	private void start(String url, String username, String password) {
		MqttProperties properties = new MqttProperties();
		properties.setUrl(url);
		properties.setUsername(username);
		properties.setPassword(password);
		subscriber = new MqttSubscriber(properties, processor, Clock.systemUTC(), RETRY);
		subscriber.start();
	}

	private MachineState state() {
		return registry.get(Machine.HIGH_BAY_01).state();
	}

	private static byte[] json(String value) {
		return ("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8);
	}
}
