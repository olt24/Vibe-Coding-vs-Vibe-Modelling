package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.fail;

import java.nio.charset.StandardCharsets;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.locks.LockSupport;
import org.eclipse.paho.client.mqttv3.MqttClient;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;

/**
 * Helpers of the tests that run against a real broker (MAI-2, tag "broker", `gradle brokerTest`). Only test code
 * publishes; the product never does (CON-3, I-7).
 */
final class BrokerSupport {

	static final String ADVICE = "Start the broker with `docker compose up -d broker` (and keep the replay source stopped), then run `gradle brokerTest` again.";

	private BrokerSupport() {
	}

	/** The broker of the tests: -Ddtps.test.broker, default tcp://127.0.0.1:1883. */
	static String brokerUrl() {
		return System.getProperty("dtps.test.broker", "tcp://127.0.0.1:1883");
	}

	static String uniqueId(String prefix) {
		return prefix + "-" + UUID.randomUUID();
	}

	private static MqttClient connect(String prefix) {
		try {
			MqttClient client = new MqttClient(brokerUrl(), uniqueId(prefix), new MemoryPersistence());
			MqttConnectOptions options = new MqttConnectOptions();
			options.setCleanSession(true);
			options.setConnectionTimeout(5);
			client.connect(options);
			return client;
		} catch (MqttException e) {
			fail("No MQTT broker answers at " + brokerUrl() + " (" + e.getMessage() + "). " + ADVICE);
			return null;
		}
	}

	/**
	 * Fails with advice unless the broker is reachable and quiet: a retained message or live traffic on PLC/# (a running
	 * replay) would change the counts the tests rely on.
	 */
	static void requireCleanBroker() throws Exception {
		MqttClient client = connect("dtps-test-guard");
		AtomicInteger seen = new AtomicInteger();
		StringBuilder first = new StringBuilder();
		try {
			client.subscribe("PLC/#", 0, (topic, message) -> {
				if (seen.incrementAndGet() == 1) {
					first.append(topic).append(message.isRetained() ? " (retained)" : " (live)");
				}
			});
			Thread.sleep(1500);
		} finally {
			client.disconnect();
			client.close();
		}
		if (seen.get() > 0) {
			fail("The broker is not clean: " + seen.get() + " message(s) arrived on PLC/# at once, the first " + first
					+ ". Restart it with `docker compose restart broker` and stop the replay source (`docker compose stop replay`).");
		}
	}

	/** A test publisher: QoS 1, retain off, optionally paced. */
	static final class Publisher implements AutoCloseable {

		private final MqttClient client = connect("dtps-test-pub");

		void publish(String topic, String payload) throws MqttException {
			MqttMessage message = new MqttMessage(payload.getBytes(StandardCharsets.UTF_8));
			message.setQos(1);
			message.setRetained(false);
			client.publish(topic, message);
		}

		/**
		 * Publishes {@code count} messages, the i-th being {@code topic(i)} and {@code payload(i)}, at most
		 * {@code perSecond} messages a second: message i is not sent before i / perSecond seconds after the start.
		 */
		void publishPaced(int count, int perSecond, java.util.function.IntFunction<String> topic, java.util.function.IntFunction<String> payload)
				throws MqttException {
			long spacing = 1_000_000_000L / perSecond;
			long start = System.nanoTime();
			for (int i = 0; i < count; i++) {
				long due = start + i * spacing;
				long wait;
				while ((wait = due - System.nanoTime()) > 0) {
					LockSupport.parkNanos(wait);
				}
				publish(topic.apply(i), payload.apply(i));
			}
		}

		@Override
		public void close() throws MqttException {
			client.disconnect();
			client.close();
		}
	}
}
