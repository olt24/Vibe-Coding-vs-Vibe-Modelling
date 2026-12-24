package com.SE.Vibe.Coding_Base.ingestion;

import static com.SE.Vibe.Coding_Base.ingestion.FakeMqttBroker.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

import com.SE.Vibe.Coding_Base.config.MqttProperties;
import com.SE.Vibe.Coding_Base.twin.LiveTwins;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinState;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

/** The real Paho client against the stand-in broker. */
@Timeout(60)
class MqttIngestionTest {

	private static final Duration SOON = Duration.ofSeconds(15);
	private static final String EXECUTING =
			"PLC/Island 1/SortingLine/SortingLine01/measurements/internal/isExecuting";
	private static final String ON = "{\"value\": true}";
	private static final String OFF = "{\"value\": false}";

	private final LiveTwins twins = new LiveTwins();
	private final MessageProcessor processor = new MessageProcessor(twins);
	private final List<MqttIngestion> started = new ArrayList<>();
	private final List<FakeMqttBroker> brokers = new ArrayList<>();

	@AfterEach
	void stopEverything() {
		started.forEach(MqttIngestion::stop);
		brokers.forEach(FakeMqttBroker::close);
	}

	@Test
	void connectsWithMqtt311AndACleanSessionWithoutAWillAndSubscribesWithQos1() {
		FakeMqttBroker broker = broker();

		start(properties(broker.url()), processor::process);
		await("subscribed", SOON, () -> !broker.subscriptions.isEmpty());

		FakeMqttBroker.Connect connect = broker.connects.get(0);
		assertEquals("MQTT", connect.protocolName());
		assertEquals(4, connect.protocolLevel(), "protocol level 4 is MQTT 3.1.1");
		assertTrue(connect.cleanSession());
		assertFalse(connect.willFlag());
		assertTrue(connect.clientId().matches("ftdt-[0-9a-f]{16}"), connect.clientId());
		assertNull(connect.username());
		assertNull(connect.password());
		assertEquals(List.of(new FakeMqttBroker.Subscription("PLC/#", 1)), broker.subscriptions);
	}

	@Test
	void eachClientHasItsOwnRandomIdentifier() {
		FakeMqttBroker broker = broker();

		start(properties(broker.url()), processor::process);
		start(properties(broker.url()), processor::process);
		await("both connected", SOON, () -> broker.connects.size() == 2);

		assertNotEquals(broker.connects.get(0).clientId(), broker.connects.get(1).clientId());
	}

	@Test
	void presentsTheConfiguredCredentials() {
		FakeMqttBroker broker = broker();

		start(new MqttProperties(true, broker.url(), "reader", "s3cret"), processor::process);
		await("connected", SOON, () -> !broker.connects.isEmpty());

		assertEquals("reader", broker.connects.get(0).username());
		assertEquals("s3cret", broker.connects.get(0).password());
	}

	@Test
	void sendsNoPasswordWithoutAUserName() {
		FakeMqttBroker broker = broker();

		start(new MqttProperties(true, broker.url(), "", "s3cret"), processor::process);
		await("connected", SOON, () -> !broker.connects.isEmpty());

		assertNull(broker.connects.get(0).username());
		assertNull(broker.connects.get(0).password());
	}

	@Test
	void deliveredMessagesUpdateTheTwinsAndAreAcknowledged() {
		FakeMqttBroker broker = broker();
		subscribedIngestion(broker, processor::process);
		Instant before = Instant.now();

		int id = broker.deliver(EXECUTING, ON);
		await("acknowledged", SOON, () -> broker.acknowledged.contains(id));

		assertEquals(TwinState.RUNNING, twins.get(Machine.SORTING_LINE_01).state());
		Instant timestamp = twins.get(Machine.SORTING_LINE_01).timestamp();
		assertFalse(timestamp.isBefore(before.minusMillis(50)), timestamp + " before " + before);
		assertFalse(timestamp.isAfter(Instant.now()), timestamp.toString());
	}

	@Test
	void manyMessagesArriveInOrder() {
		FakeMqttBroker broker = broker();
		List<String> seen = new CopyOnWriteArrayList<>();
		subscribedIngestion(broker, (topic, payload, arrival) -> seen.add(new String(payload, StandardCharsets.UTF_8)));

		List<String> sent = new ArrayList<>();
		for (int i = 0; i < 2_000; i++) {
			sent.add("{\"value\": " + i + "}");
			broker.deliver(EXECUTING, sent.get(i));
		}
		await("all received", SOON, () -> seen.size() == sent.size());

		assertEquals(sent, seen);
	}

	@Test
	void malformedMessagesDoNotDisconnect() {
		FakeMqttBroker broker = broker();
		MqttIngestion ingestion = subscribedIngestion(broker, processor::process);

		broker.deliver(EXECUTING, new byte[] { (byte) 0xff, 0, (byte) 0xc3 });
		broker.deliver(EXECUTING, new byte[0]);
		broker.deliver("PLC/short", "not json");
		broker.deliver(EXECUTING, "{\"value\":" + "[".repeat(100_000) + "]".repeat(100_000) + "}");
		int last = broker.deliver(EXECUTING, ON);
		await("acknowledged", SOON, () -> broker.acknowledged.contains(last));

		assertEquals(TwinState.RUNNING, twins.get(Machine.SORTING_LINE_01).state());
		assertTrue(ingestion.isConnected());
		assertEquals(1, broker.connects.size(), "the connection was never lost");
		assertEquals(new IngestionCounts(5, 1, 4), processor.counts());
	}

	@Test
	void aSeriousErrorInProcessingDoesNotDisconnect() {
		FakeMqttBroker broker = broker();
		List<String> handled = new CopyOnWriteArrayList<>();
		MqttIngestion ingestion = subscribedIngestion(broker, (topic, payload, arrival) -> {
			handled.add(topic);
			if (topic.endsWith("boom")) {
				throw new OutOfMemoryError("simulated");
			}
		});

		int failing = broker.deliver("PLC/boom", ON);
		int next = broker.deliver("PLC/next", ON);
		await("both acknowledged", SOON,
				() -> broker.acknowledged.contains(failing) && broker.acknowledged.contains(next));

		assertEquals(List.of("PLC/boom", "PLC/next"), handled);
		assertTrue(ingestion.isConnected());
		assertEquals(1, broker.connects.size());
	}

	@Test
	void startsWithoutABrokerAndConnectsWhenOneAppears() throws InterruptedException {
		FakeMqttBroker broker = new FakeMqttBroker(FakeMqttBroker.freePort());
		brokers.add(broker);

		long begin = System.nanoTime();
		MqttIngestion ingestion = start(properties(broker.url()), processor::process);

		assertTrue(Duration.ofNanos(System.nanoTime() - begin).compareTo(Duration.ofSeconds(2)) < 0,
				"starting must not wait for the broker");
		Thread.sleep(2_500); // a few failed attempts
		assertFalse(ingestion.isConnected());

		broker.start();
		await("subscribed", SOON, () -> !broker.subscriptions.isEmpty() && ingestion.isConnected());
		broker.deliver(EXECUTING, ON);
		await("applied", SOON, () -> twins.get(Machine.SORTING_LINE_01).state() == TwinState.RUNNING);
	}

	@Test
	void reconnectsAndSubscribesAgainAfterEveryBrokerRestart() {
		FakeMqttBroker broker = broker();
		MqttIngestion ingestion = subscribedIngestion(broker, processor::process);
		broker.deliver(EXECUTING, ON);
		await("applied", SOON, () -> twins.get(Machine.SORTING_LINE_01).state() == TwinState.RUNNING);

		for (int restart = 1; restart <= 2; restart++) {
			broker.stop();
			await("connection lost", SOON, () -> !ingestion.isConnected());

			broker.start();
			int subscriptions = restart + 1;
			await("subscribed again", SOON,
					() -> broker.subscriptions.size() == subscriptions && ingestion.isConnected());

			String payload = restart == 1 ? OFF : ON;
			TwinState expected = restart == 1 ? TwinState.IDLE : TwinState.RUNNING;
			broker.deliver(EXECUTING, payload);
			await("applied after the restart", SOON, () -> twins.get(Machine.SORTING_LINE_01).state() == expected);
		}
		assertEquals(1, broker.connects.stream().map(FakeMqttBroker.Connect::clientId).distinct().count());
		assertTrue(broker.connects.stream().noneMatch(FakeMqttBroker.Connect::willFlag));
	}

	@Test
	void neverPublishesAcrossItsWholeLife() {
		FakeMqttBroker broker = broker();
		MqttIngestion ingestion = subscribedIngestion(broker, processor::process);
		int id = broker.deliver(EXECUTING, ON);
		await("acknowledged", SOON, () -> broker.acknowledged.contains(id));
		broker.dropConnections();
		await("reconnected", SOON, () -> broker.subscriptions.size() == 2 && ingestion.isConnected());

		ingestion.stop();
		await("disconnected", SOON, () -> !broker.disconnects.isEmpty());

		assertEquals(List.of(), broker.publicationsAndOtherPackets);
		assertTrue(broker.connects.stream().noneMatch(FakeMqttBroker.Connect::willFlag));
	}

	@Test
	void aRefusedSubscriptionLeavesTheConnectionUp() {
		FakeMqttBroker broker = broker();
		broker.refuseSubscriptions = true;

		MqttIngestion ingestion = start(properties(broker.url()), processor::process);
		await("subscription answered", SOON, () -> !broker.subscriptions.isEmpty() && ingestion.isConnected());

		assertTrue(ingestion.isConnected());
	}

	@Test
	void stopsPromptlyWhileConnectedAndLeavesNoThreads() {
		FakeMqttBroker broker = broker();
		MqttIngestion ingestion = subscribedIngestion(broker, processor::process);

		assertStopsCleanly(ingestion);

		int connects = broker.connects.size();
		sleep(2_000);
		assertEquals(connects, broker.connects.size(), "no further attempt after stop");
	}

	@Test
	void stopsPromptlyWhileStillTryingToConnect() {
		FakeMqttBroker broker = new FakeMqttBroker(FakeMqttBroker.freePort());
		brokers.add(broker);
		MqttIngestion ingestion = start(properties(broker.url()), processor::process);
		sleep(1_500);

		assertStopsCleanly(ingestion);

		broker.start();
		sleep(2_500);
		assertEquals(0, broker.connects.size(), "no further attempt after stop");
	}

	@Test
	void stopsPromptlyWhileReconnecting() {
		FakeMqttBroker broker = broker();
		MqttIngestion ingestion = subscribedIngestion(broker, processor::process);
		broker.stop();
		await("connection lost", SOON, () -> !ingestion.isConnected());
		sleep(2_500); // Paho is now between reconnect attempts

		assertStopsCleanly(ingestion);

		broker.start();
		sleep(6_500); // longer than the largest pause between reconnect attempts
		assertEquals(1, broker.connects.size(), "no further attempt after stop");
	}

	@Test
	void doesNotConnectWhenSwitchedOff() {
		FakeMqttBroker broker = broker();

		MqttIngestion ingestion = start(new MqttProperties(false, broker.url(), "", ""), processor::process);
		sleep(1_000);

		assertEquals(0, broker.connects.size());
		assertFalse(ingestion.isConnected());
		ingestion.stop();
		assertFalse(ingestion.isRunning());
	}

	@ParameterizedTest
	@ValueSource(strings = { "http://u:urlsecret@host:1883", "localhost:1883", "tcp://", "",
			"tcp://localhost:abc", "tcp://my_broker:1883", "tcp://u:urlsecret@ho st:1883" })
	void aMalformedAddressFailsTheStartWithoutRevealingCredentials(String url) {
		MqttIngestion ingestion = new MqttIngestion(new MqttProperties(true, url, "", ""), processor::process);
		started.add(ingestion);

		IllegalStateException failure = assertThrows(IllegalStateException.class, ingestion::start);

		assertTrue(failure.getMessage().contains("ftdt.mqtt.url"), failure.getMessage());
		assertFalse(failure.getMessage().contains("urlsecret"), failure.getMessage());
		assertNull(failure.getCause());
		assertFalse(ingestion.isRunning());
	}

	@ParameterizedTest
	@ValueSource(strings = { "tcp://localhost", "tcp://127.0.0.1:1", "tcp://[::1]:1", "ssl://broker.example:8883",
			"ws://broker-1.local:9001/mqtt" })
	void wellFormedAddressesAreAccepted(String url) {
		MqttIngestion ingestion = start(properties(url), processor::process);

		assertTrue(ingestion.isRunning());
	}

	@Test
	void keepsTryingWhileTheBrokerRefusesTheLogin() {
		FakeMqttBroker broker = broker();
		broker.connectsToRefuse = 2;

		MqttIngestion ingestion = start(properties(broker.url()), processor::process);
		await("subscribed", SOON, () -> !broker.subscriptions.isEmpty() && ingestion.isConnected());

		assertEquals(3, broker.connects.size(), "two refused attempts and the accepted one");
		await("first connection finished", SOON, () -> !ingestion.isMakingFirstConnection());
	}

	@Test
	void aConnectionCutRightAfterTheFirstSuccessIsLeftToAutomaticReconnect() {
		FakeMqttBroker broker = broker();
		broker.dropRightAfterNextAccept = true;

		MqttIngestion ingestion = start(properties(broker.url()), processor::process);
		await("first connection finished", SOON, () -> !ingestion.isMakingFirstConnection());
		await("reconnected and subscribed", SOON,
				() -> broker.connects.size() >= 2 && !broker.subscriptions.isEmpty() && ingestion.isConnected());

		broker.deliver(EXECUTING, ON);
		await("applied", SOON, () -> twins.get(Machine.SORTING_LINE_01).state() == TwinState.RUNNING);
	}

	private FakeMqttBroker broker() {
		FakeMqttBroker broker = new FakeMqttBroker();
		brokers.add(broker);
		return broker;
	}

	private static MqttProperties properties(String url) {
		return new MqttProperties(true, url, "", "");
	}

	private MqttIngestion start(MqttProperties properties, MqttMessageCallback.MessageHandler handler) {
		MqttIngestion ingestion = new MqttIngestion(properties, handler);
		started.add(ingestion);
		ingestion.start();
		return ingestion;
	}

	private MqttIngestion subscribedIngestion(FakeMqttBroker broker, MqttMessageCallback.MessageHandler handler) {
		MqttIngestion ingestion = start(properties(broker.url()), handler);
		await("subscribed", SOON, () -> !broker.subscriptions.isEmpty() && ingestion.isConnected());
		return ingestion;
	}

	/** Paho names its threads after the client, which tells them apart from those of other clients. */
	private static void assertStopsCleanly(MqttIngestion ingestion) {
		String clientId = ingestion.clientId();
		long begin = System.nanoTime();

		ingestion.stop();

		Duration took = Duration.ofNanos(System.nanoTime() - begin);
		assertTrue(took.compareTo(Duration.ofSeconds(5)) < 0, "stop took " + took);
		assertFalse(ingestion.isConnected());
		await("no threads of " + clientId + " remain: " + threadsNaming(clientId), Duration.ofSeconds(5),
				() -> threadsNaming(clientId).isEmpty());
	}

	private static List<String> threadsNaming(String clientId) {
		return Thread.getAllStackTraces().keySet().stream()
				.filter(Thread::isAlive)
				.map(Thread::getName)
				.filter(name -> name.contains(clientId))
				.sorted()
				.toList();
	}

	private static void sleep(long millis) {
		try {
			Thread.sleep(millis);
		}
		catch (InterruptedException e) {
			throw new IllegalStateException(e);
		}
	}
}
