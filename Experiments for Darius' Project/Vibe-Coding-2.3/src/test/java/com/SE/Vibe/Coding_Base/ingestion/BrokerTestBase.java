package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.fail;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doAnswer;

import com.SE.Vibe.Coding_Base.monitoring.MachineRegistry;
import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.SE.Vibe.Coding_Base.monitoring.StateChangeListener;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.locks.LockSupport;
import java.util.function.BooleanSupplier;
import org.eclipse.paho.client.mqttv3.MqttClient;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.SpyBean;
import org.springframework.context.annotation.Import;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;

/**
 * The backend subscribed to a real broker, and a publisher that exists only in test code (I-7). Each test class
 * gets a fresh backend. Run with {@code gradle brokerTest}; the replay source must be stopped.
 */
@Tag("broker")
@SpringBootTest
@Import(BrokerTestBase.Recording.class)
@DirtiesContext
abstract class BrokerTestBase {

	private static final String BROKER = System.getenv().getOrDefault("DTPS_TEST_BROKER_URL", "tcp://127.0.0.1:1883");
	/** At most 2,000 messages per second. */
	private static final long GAP_NANOS = 500_000;

	/** Counts state changes and RUNNING phases per machine (AC-1). */
	static class Recording implements StateChangeListener {
		final Map<String, Integer> changes = new ConcurrentHashMap<>();
		final Map<String, Integer> phases = new ConcurrentHashMap<>();

		@Override
		public void onStateChanged(MonitoringMachine machine) {
			changes.merge(machine.getMachineId(), 1, Integer::sum);
			if (machine.getState() == MachineState.RUNNING) {
				phases.merge(machine.getMachineId(), 1, Integer::sum);
			}
		}
	}

	@DynamicPropertySource
	static void broker(DynamicPropertyRegistry properties) {
		String clientId = "dtps-test-" + UUID.randomUUID();
		properties.add("dtps.mqtt.enabled", () -> "true");
		properties.add("dtps.mqtt.broker-url", () -> BROKER);
		properties.add("dtps.mqtt.client-id", () -> clientId);
		properties.add("spring.datasource.url", () -> "jdbc:h2:mem:" + clientId);
	}

	@BeforeAll
	static void brokerMustAnswer() {
		try {
			connect().disconnectForcibly(0, 1000);
		} catch (MqttException e) {
			fail("No MQTT broker answers at " + BROKER + ". Start it first: docker compose up -d broker (" + e.getMessage() + ")");
		}
	}

	private static MqttClient connect() throws MqttException {
		MqttClient client = new MqttClient(BROKER, "dtps-test-pub-" + UUID.randomUUID(), new MemoryPersistence());
		MqttConnectOptions options = new MqttConnectOptions();
		options.setCleanSession(true);
		options.setConnectionTimeout(3);
		options.setMaxInflight(10_000);
		client.connect(options);
		return client;
	}

	@Autowired
	MqttIngestionClient ingestion;
	@Autowired
	MachineRegistry registry;
	@Autowired
	Recording recording;
	@SpyBean
	MessageProcessor processor;

	private final AtomicInteger processed = new AtomicInteger();
	private MqttClient publisher;
	private int published;
	private long due;

	@BeforeEach
	void startPublisher() throws Exception {
		doAnswer(invocation -> {
			Object outcome = invocation.callRealMethod();
			processed.incrementAndGet();
			return outcome;
		}).when(processor).process(any(), any());
		await(ingestion::isSubscribed, 15_000, () -> "the backend did not subscribe");
		publisher = connect();
		due = System.nanoTime();
	}

	@AfterEach
	void stopPublisher() throws Exception {
		publisher.disconnect();
		publisher.close();
	}

	/** Publishes with QoS 0 and without retain, paced. */
	void publish(String topic, String payload) throws MqttException {
		while (System.nanoTime() < due) {
			LockSupport.parkNanos(due - System.nanoTime());
		}
		due = Math.max(due, System.nanoTime() - GAP_NANOS) + GAP_NANOS;
		publisher.publish(topic, payload.getBytes(StandardCharsets.UTF_8), 0, false);
		published++;
	}

	/** Waits until the backend has processed everything published so far. */
	void awaitProcessed() {
		await(() -> processed.get() >= published, 60_000,
				() -> "processed " + processed.get() + " of " + published + " published messages");
	}

	private static void await(BooleanSupplier condition, long timeoutMs, java.util.function.Supplier<String> otherwise) {
		long end = System.nanoTime() + timeoutMs * 1_000_000;
		while (!condition.getAsBoolean()) {
			if (System.nanoTime() > end) {
				fail(otherwise.get());
			}
			LockSupport.parkNanos(20_000_000);
		}
	}

	MonitoringMachine machine(String id) {
		return registry.findAllInLineOrder().stream().filter(m -> m.getMachineId().equals(id)).findFirst().orElseThrow();
	}
}
