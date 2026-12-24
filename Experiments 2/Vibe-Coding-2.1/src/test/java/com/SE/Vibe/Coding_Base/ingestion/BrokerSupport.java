package com.SE.Vibe.Coding_Base.ingestion;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.function.BooleanSupplier;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.eclipse.paho.client.mqttv3.MqttClient;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Primary;
import org.springframework.test.context.DynamicPropertyRegistry;

/** What the tests against a real broker share: a publisher, a way to know the backend is subscribed, M-1. */
final class BrokerSupport {

	static final String BROKER_URL = "tcp://127.0.0.1:1883";
	/** At most this many messages a second are sent. */
	static final int MESSAGES_PER_SECOND = 2_000;
	/** A topic of no registered machine, used to find out when the backend is subscribed. */
	private static final String PROBE_TOPIC = "PLC/Island 1/Probe/Probe01/measurements/input/probe";
	private static final Pattern RECORD = Pattern.compile("^([^,]*),\"((?:[^\"]|\"\")*)\",.*");

	private BrokerSupport() {
	}

	/** Points the backend at the broker with a client ID of its own, so tests cannot take each other's. */
	static void useBroker(DynamicPropertyRegistry registry) {
		registry.add("dtps.mqtt.enabled", () -> "true");
		registry.add("dtps.mqtt.broker-url", () -> BROKER_URL);
		registry.add("dtps.mqtt.client-id", () -> "dtps-broker-test-" + UUID.randomUUID());
	}

	/** Wraps the message processor, so the test can see what the backend has handled. */
	@TestConfiguration
	static class Observation {

		static final Handled HANDLED = new Handled();

		@Bean
		@Primary
		MessageHandler observingHandler(MessageProcessor processor) {
			HANDLED.reset();
			return (topic, payload) -> {
				processor.handle(topic, payload);
				HANDLED.note(topic);
			};
		}
	}

	/** The messages handled so far, probes apart. */
	static final class Handled {

		private final AtomicInteger messages = new AtomicInteger();
		private final ConcurrentHashMap<String, Boolean> topics = new ConcurrentHashMap<>();
		private volatile boolean probed;

		void reset() {
			messages.set(0);
			topics.clear();
			probed = false;
		}

		void note(String topic) {
			if (topic.equals(PROBE_TOPIC)) {
				probed = true;
			} else {
				messages.incrementAndGet();
				topics.put(topic, true);
			}
		}

		int messages() {
			return messages.get();
		}

		boolean handled(String topic) {
			return topics.containsKey(topic);
		}
	}

	/** Publishes to the broker, retained messages off, at no more than {@link #MESSAGES_PER_SECOND} a second. */
	static final class Publisher implements AutoCloseable {

		private final MqttClient client;
		private final Pacer pacer = new Pacer(MESSAGES_PER_SECOND);

		Publisher() throws MqttException {
			client = new MqttClient(BROKER_URL, "dtps-test-publisher-" + UUID.randomUUID(), new MemoryPersistence());
			MqttConnectOptions options = new MqttConnectOptions();
			options.setCleanSession(true);
			client.connect(options);
		}

		void publish(String topic, byte[] payload) throws MqttException {
			pacer.beforeSending();
			MqttMessage message = new MqttMessage(payload);
			message.setQos(1);
			message.setRetained(false);
			client.publish(topic, message);
		}

		void publish(String topic, String payload) throws MqttException {
			publish(topic, payload.getBytes(StandardCharsets.UTF_8));
		}

		/** Publishes until the backend has handled a probe: only then is it subscribed. */
		void untilSubscribed(Handled handled) throws MqttException, InterruptedException {
			for (int attempt = 0; attempt < 300 && !handled.probed; attempt++) {
				publish(PROBE_TOPIC, "{\"value\": 1}");
				Thread.sleep(100);
			}
			if (!handled.probed) {
				throw new IllegalStateException("The backend did not subscribe within 30 s");
			}
		}

		@Override
		public void close() throws MqttException {
			client.disconnect();
			client.close();
		}
	}

	/** Topic and payload of every record of M-1, in recorded order. */
	static List<String[]> recording() throws IOException {
		List<String[]> records = new ArrayList<>();
		for (String line : Files.readAllLines(Path.of("material/simple_process.csv"), StandardCharsets.UTF_8)) {
			Matcher record = RECORD.matcher(line);
			if (!record.matches()) {
				throw new IllegalStateException("Not a record of M-1: " + line);
			}
			records.add(new String[] { record.group(1), record.group(2).replace("\"\"", "\"") });
		}
		return records;
	}

	/** Waits up to the time for the condition, which is checked every 50 ms. */
	static boolean await(long millis, BooleanSupplier condition) throws InterruptedException {
		for (long end = System.currentTimeMillis() + millis; System.currentTimeMillis() < end;) {
			if (condition.getAsBoolean()) {
				return true;
			}
			Thread.sleep(50);
		}
		return condition.getAsBoolean();
	}
}
