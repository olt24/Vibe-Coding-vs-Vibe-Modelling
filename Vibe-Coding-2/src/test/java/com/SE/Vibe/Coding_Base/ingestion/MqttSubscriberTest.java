package com.SE.Vibe.Coding_Base.ingestion;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatCode;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.io.IOException;
import java.lang.reflect.Proxy;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.function.BooleanSupplier;
import java.util.stream.IntStream;

import com.SE.Vibe.Coding_Base.config.MqttProperties;
import com.SE.Vibe.Coding_Base.twin.LiveTwinStore;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import org.eclipse.paho.client.mqttv3.MqttCallback;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.slf4j.Logger;

class MqttSubscriberTest {

	private static final String EXECUTING = "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting";
	private static final Duration PATIENCE = Duration.ofSeconds(15);

	private record Received(String topic, byte[] payload, Instant arrivalTime) {
	}

	private final List<Received> received = new CopyOnWriteArrayList<>();
	private final RecordingLogger log = new RecordingLogger();
	private final List<AutoCloseable> resources = new ArrayList<>();

	@AfterEach
	void cleanUp() throws Exception {
		for (int i = resources.size() - 1; i >= 0; i--) {
			resources.get(i).close();
		}
		await("all MQTT threads ended", () -> mqttThreads().isEmpty());
	}

	// ---- Session and subscription (ING-1) ----

	@Test
	void connectsWithMqtt311ACleanSessionAndNoWillAndSubscribes() throws Exception {
		FakeBroker broker = broker();

		connected(subscriber(broker.url()));

		assertThat(broker.connects).singleElement().satisfies(connect -> {
			assertThat(connect.protocol()).isEqualTo("MQTT");
			assertThat(connect.level()).isEqualTo(4);
			assertThat(connect.cleanSession()).isTrue();
			assertThat(connect.hasWill()).isFalse();
			assertThat(connect.clientId()).startsWith("ftdt-").hasSizeLessThanOrEqualTo(23);
			assertThat(connect.username()).isNull();
			assertThat(connect.password()).isNull();
		});
		assertThat(broker.subscriptions).containsExactly(new FakeBroker.Subscription("PLC/#", 1));
	}

	@Test
	void usesARandomClientId() throws Exception {
		FakeBroker first = broker();
		FakeBroker second = broker();

		connected(subscriber(first.url()));
		connected(subscriber(second.url()));

		assertThat(first.connects.get(0).clientId()).isNotEqualTo(second.connects.get(0).clientId());
	}

	@Test
	void sendsConfiguredCredentialsAndKeepsThemOutOfTheLog() throws Exception {
		FakeBroker broker = broker();
		broker.connectReturnCode = 5;
		MqttProperties properties = properties(broker.url());
		properties.setUsername("line-reader");
		properties.setPassword("s3cret-pässword");

		MqttSubscriber subscriber = start(properties, this::record);
		await("a refused attempt was logged", () -> !log.warnings.isEmpty());
		broker.connectReturnCode = 0;
		connected(subscriber);

		assertThat(broker.connects).allSatisfy(connect -> {
			assertThat(connect.username()).isEqualTo("line-reader");
			assertThat(connect.password()).isEqualTo("s3cret-pässword");
		});
		assertThat(log.allLines).isNotEmpty()
				.noneMatch(line -> line.contains("s3cret") || line.contains("line-reader"));
	}

	@Test
	void keepsCredentialsInsideTheBrokerUrlOutOfEveryLogLevel() throws Exception {
		FakeBroker broker = broker();
		MqttSubscriber subscriber = connected(subscriber(
				broker.url().replace("tcp://", "tcp://reader:url-s3cret@")));

		broker.stop();
		await("disconnected", () -> !subscriber.isConnected());

		assertThat(log.allLines).anyMatch(line -> line.startsWith("Connected to the MQTT broker at " + broker.url()))
				.noneMatch(line -> line.contains("url-s3cret"));
	}

	@Test
	void ignoresAPasswordWithoutAUserName() throws Exception {
		FakeBroker broker = broker();
		MqttProperties properties = properties(broker.url());
		properties.setPassword("s3cret");

		connected(start(properties, this::record));

		assertThat(broker.connects.get(0).password()).isNull();
		assertThat(log.warnings).containsExactly(
				"ftdt.mqtt.password is ignored because ftdt.mqtt.username is empty");
	}

	@ParameterizedTest
	@ValueSource(strings = { "tcp://user:s3cret@broker:1883", "tcp://user:pa#s@s?/s3cret@broker:1883" })
	void removesCredentialsFromAUrlBeforeItIsShown(String url) {
		assertThat(MqttSubscriber.withoutUserInfo(url)).isEqualTo("tcp://broker:1883");
	}

	@ParameterizedTest
	@ValueSource(strings = { "", "localhost:1883", "mqtt://user:s3cret@localhost:1883", "http://localhost",
			"tcp://user:s3 cret@localhost:1883" })
	void failsForAnUnusableUrlWithoutRepeatingIt(String url) {
		assertThatThrownBy(() -> new MqttSubscriber(properties(url), this::record, log.logger))
				.isInstanceOf(IllegalStateException.class)
				.hasMessageContaining("ftdt.mqtt.url")
				.hasMessageNotContaining("s3cret")
				.hasMessageNotContaining("s3 cret")
				.hasNoCause();
	}

	// ---- Delivery (ING-1, ING-5, REL-1) ----

	@Test
	void passesEveryMessageOnInOrderWithItsBytesAndArrivalTime() throws Exception {
		FakeBroker broker = broker();
		connected(subscriber(broker.url()));
		byte[] binary = { 0, (byte) 0xFF, (byte) 0xC0, 13, 10 };
		Instant before = Instant.now();

		for (int i = 0; i < 200; i++) {
			broker.publish("PLC/Island 1/n/" + i, binary);
		}

		await("200 messages", () -> received.size() == 200);
		assertThat(received).extracting(Received::topic)
				.containsExactlyElementsOf(IntStream.range(0, 200)
						.mapToObj(i -> "PLC/Island 1/n/" + i).toList());
		assertThat(received).allSatisfy(message -> {
			assertThat(message.payload()).isEqualTo(binary);
			assertThat(message.arrivalTime()).isBetween(before, Instant.now());
		});
	}

	@Test
	void anErrorFromProcessingDoesNotLeaveTheCallback() throws Exception {
		List<String> handled = new ArrayList<>();
		MqttSubscriber subscriber = new MqttSubscriber(properties("tcp://127.0.0.1:1"), (topic, payload, at) -> {
			if (topic.equals("PLC/fail")) {
				throw new AssertionError("processing failed");
			}
			handled.add(topic);
		}, log.logger);
		MqttCallback callback = subscriber.callback();

		assertThatCode(() -> callback.messageArrived("PLC/fail", new MqttMessage(new byte[0])))
				.doesNotThrowAnyException();
		callback.messageArrived("PLC/next", new MqttMessage(new byte[0]));

		assertThat(handled).containsExactly("PLC/next");
		assertThat(log.warnings).containsExactly("Processing a message failed");
	}

	@Test
	void staysConnectedAndKeepsAcknowledgingAfterBadAndFailingMessages() throws Exception {
		FakeBroker broker = broker();
		LiveTwinStore twins = new LiveTwinStore();
		MessageProcessor processor = new MessageProcessor(twins, new RecordingLogger().logger);
		connected(start(properties(broker.url()), (topic, payload, at) -> {
			if (topic.equals("PLC/fail")) {
				throw new OutOfMemoryError("simulated");
			}
			processor.process(topic, payload, at);
		}));

		List<Integer> sent = new ArrayList<>();
		sent.add(broker.publish(EXECUTING, new byte[] { (byte) 0xFF, (byte) 0xFE, 0, 1 }));
		sent.add(broker.publish("PLC/fail", new byte[0]));
		sent.add(broker.publish(EXECUTING, "{\"value\": true}".getBytes(StandardCharsets.UTF_8)));

		await("all acknowledged", () -> broker.acknowledged.size() == 3);
		assertThat(broker.acknowledged).containsExactlyElementsOf(sent);
		assertThat(twins.get(Machine.CONVEYOR_BELT_01).state()).isEqualTo(TwinState.RUNNING);
		assertThat(broker.connects).hasSize(1);
	}

	// ---- Absent and lost broker ----

	@Test
	void keepsTryingUntilTheBrokerAppearsAndReportsTheOutageOnce() throws Exception {
		int port = FakeBroker.freePort();
		MqttSubscriber subscriber = subscriber("tcp://127.0.0.1:" + port);
		// Long enough for the first attempt and at least two retries.
		Thread.sleep(5_000);
		assertThat(subscriber.isConnected()).isFalse();

		FakeBroker broker = resource(new FakeBroker(port));
		broker.start();

		connected(subscriber);
		assertThat(log.warnings).singleElement().asString().startsWith("Cannot connect to the MQTT broker");
	}

	@Test
	void reconnectsAndSubscribesAgainAfterEveryBrokerRestart() throws Exception {
		FakeBroker broker = broker();
		MqttSubscriber subscriber = connected(subscriber(broker.url()));

		for (int restart = 1; restart <= 2; restart++) {
			broker.stop();
			await("disconnected", () -> !subscriber.isConnected());
			// Longer than the first reconnect delays, so some attempts fail.
			Thread.sleep(4_000);
			broker.start();
			connected(subscriber);
			assertThat(broker.subscriptions).hasSize(restart + 1)
					.containsOnly(new FakeBroker.Subscription("PLC/#", 1));
			int before = received.size();
			broker.publish(EXECUTING, new byte[0]);
			await("delivery after restart", () -> received.size() == before + 1);
		}
		assertThat(broker.receivedPublish()).isFalse();
		assertThat(broker.connects).allSatisfy(connect -> assertThat(connect.hasWill()).isFalse());
	}

	/** MAI-1: each change of the connection once, at INFO or WARN, whatever the attempts in between. */
	@Test
	void logsThatItConnectedLostTheConnectionAndConnectedAgain() throws Exception {
		FakeBroker broker = broker();
		MqttSubscriber subscriber = connected(subscriber(broker.url()));
		broker.stop();
		await("disconnected", () -> !subscriber.isConnected());
		// Long enough for attempts that fail.
		Thread.sleep(4_000);

		broker.start();
		connected(subscriber);

		assertThat(log.infos).filteredOn(line -> line.contains("onnected to the MQTT broker"))
				.containsExactly("Connected to the MQTT broker at " + broker.url(),
						"Reconnected to the MQTT broker at " + broker.url());
		assertThat(log.warnings).singleElement().asString()
				.startsWith("Lost the connection to the MQTT broker at " + broker.url());
	}

	@Test
	void givesUpAFirstAttemptThatTheBrokerNeverAnswers() throws Exception {
		FakeBroker broker = broker();
		broker.silent = true;
		MqttSubscriber subscriber = subscriber(broker.url());
		await("the unanswered attempt", () -> broker.connects.size() == 1);

		// The broker recovers, but the first connection stays silent for ever.
		broker.silent = false;

		connected(subscriber, Duration.ofSeconds(30));
	}

	@Test
	void givesUpAReconnectAttemptThatTheBrokerNeverAnswers() throws Exception {
		FakeBroker broker = broker();
		MqttSubscriber subscriber = connected(subscriber(broker.url()));
		broker.silent = true;
		broker.stop();
		broker.start();
		await("an unanswered reconnect attempt", () -> broker.connects.size() == 2);

		broker.silent = false;

		connected(subscriber, Duration.ofSeconds(30));
	}

	@Test
	void isNotConnectedWhileTheSubscriptionIsRejectedAndTriesAgain() throws Exception {
		FakeBroker broker = broker();
		broker.rejectSubscriptions = true;
		MqttSubscriber subscriber = subscriber(broker.url());

		await("a second subscription attempt", () -> broker.subscriptions.size() >= 2);
		assertThat(subscriber.isConnected()).isFalse();

		broker.rejectSubscriptions = false;
		connected(subscriber);
	}

	// ---- Shutdown and read-only ----

	@Test
	void stopsCleanlyWhileConnectedWithoutPublishing() throws Exception {
		FakeBroker broker = broker();
		MqttSubscriber subscriber = connected(subscriber(broker.url()));

		subscriber.stop();

		assertStopped(subscriber);
		assertThat(broker.receivedPublish()).isFalse();
	}

	@Test
	void stopsCleanlyWhenItNeverConnected() throws Exception {
		MqttSubscriber subscriber = subscriber("tcp://127.0.0.1:" + FakeBroker.freePort());
		Thread.sleep(500);

		subscriber.stop();

		assertStopped(subscriber);
	}

	@ParameterizedTest
	@ValueSource(longs = { 100, 1_200, 3_500 })
	void stopsCleanlyWhileReconnecting(long afterTheLossMillis) throws Exception {
		FakeBroker broker = broker();
		MqttSubscriber subscriber = connected(subscriber(broker.url()));
		broker.stop();
		await("disconnected", () -> !subscriber.isConnected());
		Thread.sleep(afterTheLossMillis);

		subscriber.stop();

		assertStopped(subscriber);
		// A reconnect timer that survived would connect once the broker is back.
		broker.start();
		Thread.sleep(9_000);
		assertThat(broker.connects).hasSize(1);
	}

	/**
	 * Paho first tells the subscriber of a lost connection and only then, on the
	 * same thread, starts its reconnect timer. The logger holds that thread in
	 * between, so that the stop falls into this gap every time.
	 */
	@Test
	void stopsCleanlyWhileTheLostConnectionIsStillBeingHandled() throws Exception {
		FakeBroker broker = broker();
		CountDownLatch handlingTheLoss = new CountDownLatch(1);
		Logger slow = (Logger) Proxy.newProxyInstance(Logger.class.getClassLoader(), new Class<?>[] { Logger.class },
				(proxy, method, arguments) -> {
					if (method.getName().equals("warn") && arguments[0].toString().startsWith("Lost the connection")) {
						handlingTheLoss.countDown();
						Thread.sleep(1_500);
					}
					return method.getReturnType() == boolean.class ? Boolean.FALSE : null;
				});
		MqttSubscriber subscriber = new MqttSubscriber(properties(broker.url()), this::record, slow);
		resources.add(subscriber::stop);
		subscriber.start();
		connected(subscriber);
		broker.stop();
		assertThat(handlingTheLoss.await(PATIENCE.toSeconds(), TimeUnit.SECONDS)).isTrue();

		subscriber.stop();

		// Past the moment at which the held thread goes on.
		Thread.sleep(2_000);
		assertStopped(subscriber);
	}

	// ---- Helpers ----

	private void record(String topic, byte[] payload, Instant arrivalTime) {
		received.add(new Received(topic, payload, arrivalTime));
	}

	private FakeBroker broker() throws IOException {
		return resource(new FakeBroker());
	}

	private <T extends AutoCloseable> T resource(T resource) {
		resources.add(resource);
		return resource;
	}

	private static MqttProperties properties(String url) {
		MqttProperties properties = new MqttProperties();
		properties.setUrl(url);
		return properties;
	}

	private MqttSubscriber subscriber(String url) {
		return start(properties(url), this::record);
	}

	private MqttSubscriber start(MqttProperties properties, MessageSink sink) {
		MqttSubscriber subscriber = new MqttSubscriber(properties, sink, log.logger);
		resources.add(subscriber::stop);
		subscriber.start();
		return subscriber;
	}

	private static MqttSubscriber connected(MqttSubscriber subscriber) throws InterruptedException {
		await("connected and subscribed", subscriber::isConnected);
		return subscriber;
	}

	private static void connected(MqttSubscriber subscriber, Duration within) throws InterruptedException {
		await("connected and subscribed", subscriber::isConnected, within);
	}

	private static void assertStopped(MqttSubscriber subscriber) throws InterruptedException {
		assertThat(subscriber.isRunning()).isFalse();
		assertThat(subscriber.isConnected()).isFalse();
		await("no MQTT thread left", () -> mqttThreads().isEmpty());
	}

	/** Paho names its threads "MQTT ..."; the subscriber's own retry thread is "ftdt-mqtt-retry". */
	private static List<String> mqttThreads() {
		return Thread.getAllStackTraces().keySet().stream()
				.map(Thread::getName)
				.filter(name -> name.startsWith("MQTT ") || name.startsWith("ftdt-mqtt"))
				.sorted()
				.toList();
	}

	private static void await(String what, BooleanSupplier condition) throws InterruptedException {
		await(what, condition, PATIENCE);
	}

	private static void await(String what, BooleanSupplier condition, Duration patience) throws InterruptedException {
		Instant deadline = Instant.now().plus(patience);
		while (!condition.getAsBoolean()) {
			if (Instant.now().isAfter(deadline)) {
				throw new AssertionError("Timed out waiting for: " + what + "; MQTT threads: " + mqttThreads());
			}
			Thread.sleep(20);
		}
	}
}
