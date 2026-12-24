package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.SE.Vibe.Coding_Base.monitoring.MachineRegistry;
import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.function.BooleanSupplier;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;

/** AC-3 through a real broker: the backend subscribes, a test publisher sends the messages (MAI-2). */
@Tag("broker")
@SpringBootTest(properties = "dtps.mqtt.enabled=true")
@Import(BrokerAc3Test.Recorder.class)
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_CLASS)
class BrokerAc3Test {

	static final String CONVEYOR = "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting";
	static final String PUNCHING = "PLC/Island 1/PunchingMachine/PunchingMachine01/measurements/internal/isExecuting";

	@TestConfiguration
	static class Recorder {
		@Bean
		StateChanges stateChanges() {
			return new StateChanges();
		}
	}

	/** Every state change the backend made, as {@code machineId:STATE}. */
	static class StateChanges implements MachineStateListener {
		final List<String> changes = new CopyOnWriteArrayList<>();

		@Override
		public void onStateChanged(MonitoringMachine machine) {
			changes.add(machine.getMachineId() + ":" + machine.getState());
		}
	}

	@BeforeAll
	static void brokerIsReadyAndQuiet() throws Exception {
		BrokerSupport.requireCleanBroker();
	}

	@DynamicPropertySource
	static void backend(DynamicPropertyRegistry registry) {
		registry.add("dtps.mqtt.broker-url", BrokerSupport::brokerUrl);
		registry.add("dtps.mqtt.client-id", () -> BrokerSupport.uniqueId("dtps-test-backend"));
		registry.add("spring.datasource.url", () -> "jdbc:h2:mem:" + BrokerSupport.uniqueId("brokerac3") + ";DB_CLOSE_DELAY=-1");
	}

	@Autowired
	MqttLifecycle lifecycle;
	@Autowired
	MachineRegistry registry;
	@Autowired
	StateChanges states;

	static void await(String what, long timeoutMs, BooleanSupplier condition) throws InterruptedException {
		long deadline = System.currentTimeMillis() + timeoutMs;
		while (!condition.getAsBoolean()) {
			assertTrue(System.currentTimeMillis() < deadline, "timed out waiting for " + what);
			Thread.sleep(10);
		}
	}

	private MonitoringMachine machine(String id) {
		return registry.machines().stream().filter(m -> m.getMachineId().equals(id)).findFirst().orElseThrow();
	}

	@Test
	void notJsonMakesTheConveyorBeltErrorThenRunningAndTheUnknownMachineChangesNothing() throws Exception {
		await("the backend to subscribe", 20_000, lifecycle::isConnected);
		try (BrokerSupport.Publisher publisher = new BrokerSupport.Publisher()) {
			publisher.publish(CONVEYOR, "not json");
			await("ConveyorBelt #1 in ERROR", 5000, () -> machine("ConveyorBelt01").getState() == MachineState.ERROR);
			publisher.publish(CONVEYOR, "{\"value\": true}");
			await("ConveyorBelt #1 RUNNING", 5000, () -> machine("ConveyorBelt01").getState() == MachineState.RUNNING);
			publisher.publish(PUNCHING, "{\"value\": true}"); // a machine that is not registered
			// the ingest queue is ordered: once this marker is processed, the PunchingMachine message was too
			publisher.publish(CONVEYOR, "{\"value\": false}");
			await("the closing marker", 5000, () -> machine("ConveyorBelt01").getState() == MachineState.STOPPED);
		}
		assertEquals(List.of("ConveyorBelt01:ERROR", "ConveyorBelt01:RUNNING", "ConveyorBelt01:STOPPED"), states.changes);
		for (MonitoringMachine m : registry.machines()) {
			if (!m.getMachineId().equals("ConveyorBelt01")) {
				assertEquals(MachineState.STOPPED, m.getState(), m.getDisplayName());
			}
		}
	}
}
