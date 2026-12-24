package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.SE.Vibe.Coding_Base.monitoring.MachineRegistry;
import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringStats;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringVacuumGripper;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.Map;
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

/**
 * AC-1 and AC-2 through a real broker on a fresh backend: all of M-1 in order, without the recorded delays, retain
 * off, at most 2,000 messages a second (MAI-2). It takes about 16 s.
 */
@Tag("broker")
@SpringBootTest(properties = "dtps.mqtt.enabled=true")
@Import(BrokerReplayTest.Recorder.class)
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_CLASS)
class BrokerReplayTest {

	static final int MESSAGES_PER_SECOND = 2000;
	/** 31,911 records, of which 17 island-level and 10 PunchingMachine messages are ignored. */
	static final int ACCEPTED = 31_911 - 27;

	@TestConfiguration
	static class Recorder {
		@Bean
		Changes changes() {
			return new Changes();
		}
	}

	/** State changes and RUNNING phases per machine. */
	static class Changes implements MachineStateListener {
		final Map<String, Integer> changes = new ConcurrentHashMap<>();
		final Map<String, Integer> runningPhases = new ConcurrentHashMap<>();
		final Map<String, MachineState> last = new ConcurrentHashMap<>();
		final List<String> log = new CopyOnWriteArrayList<>();

		@Override
		public synchronized void onStateChanged(MonitoringMachine machine) {
			String id = machine.getMachineId();
			changes.merge(id, 1, Integer::sum);
			if (machine.getState() == MachineState.RUNNING && last.get(id) != MachineState.RUNNING) {
				runningPhases.merge(id, 1, Integer::sum);
			}
			last.put(id, machine.getState());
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
		registry.add("spring.datasource.url", () -> "jdbc:h2:mem:" + BrokerSupport.uniqueId("brokerreplay") + ";DB_CLOSE_DELAY=-1");
	}

	@Autowired
	MqttLifecycle lifecycle;
	@Autowired
	MachineRegistry registry;
	@Autowired
	MonitoringStats stats;
	@Autowired
	Changes changes;

	private MonitoringMachine machine(String id) {
		return registry.machines().stream().filter(m -> m.getMachineId().equals(id)).findFirst().orElseThrow();
	}

	@Test
	void allOfM1ThroughTheBrokerGivesTheAc1AndAc2Values() throws Exception {
		List<String[]> m1 = ReplayOfM1Test.readM1();
		assertEquals(31_911, m1.size());
		BrokerAc3Test.await("the backend to subscribe", 20_000, lifecycle::isConnected);

		try (BrokerSupport.Publisher publisher = new BrokerSupport.Publisher()) {
			publisher.publishPaced(m1.size(), MESSAGES_PER_SECOND, i -> m1.get(i)[0], i -> m1.get(i)[1]);
		}

		List<String> ids = MachineRegistry.LINE_ORDER;
		BrokerAc3Test.await("the backend to accept all " + ACCEPTED + " messages", 60_000,
				() -> ids.stream().mapToLong(stats::count).sum() == ACCEPTED);

		// AC-1: state changes and RUNNING phases in line order
		assertArrayEquals(new int[] { 4, 22, 4, 7, 4, 8 }, ids.stream().mapToInt(id -> changes.changes.getOrDefault(id, 0)).toArray());
		assertArrayEquals(new int[] { 1, 7, 1, 2, 1, 2 }, ids.stream().mapToInt(id -> changes.runningPhases.getOrDefault(id, 0)).toArray());

		// Table 7.1
		for (String id : ids) {
			MonitoringMachine m = machine(id);
			assertEquals(MachineState.INITIALIZED_IDLE, m.getState(), m.getDisplayName());
			assertEquals("Never", m.getLastMaintenance());
			assertEquals("Unknown", m.getMaintenanceDue());
		}
		var sorting = (com.SE.Vibe.Coding_Base.monitoring.MonitoringSortingLine) machine("SortingLine01");
		assertFalse(sorting.isConveyorRunning() || sorting.isCompressorRunning() || sorting.isActRedEjector());
		var g1 = (MonitoringVacuumGripper) machine("VacuumGripper01");
		var g2 = (MonitoringVacuumGripper) machine("VacuumGripper02");
		assertEquals(296.47, g1.getRotation(), 0.01);
		assertEquals(0, g1.getHeight());
		assertEquals(0, g1.getForward());
		assertEquals(124.71, g2.getRotation(), 0.01);
		assertEquals(54, g2.getHeight());
		assertEquals(124, g2.getForward());
		for (MonitoringVacuumGripper g : List.of(g1, g2)) {
			assertFalse(g.isActVerticalUp() || g.isActVerticalDown() || g.isActRotRight() || g.isActRotLeft() || g.isActArmOut()
					|| g.isActArmIn() || g.isCompressorOn() || g.isValve(), g.getDisplayName());
		}
		var conveyor = (com.SE.Vibe.Coding_Base.monitoring.MonitoringConveyorBelt) machine("ConveyorBelt01");
		assertFalse(conveyor.isForward() || conveyor.isConveyorRunning());
		assertTrue(((com.SE.Vibe.Coding_Base.monitoring.MonitoringMultiProcessing) machine("MultiProcessing01")).isSensOven());
		var highBay = (com.SE.Vibe.Coding_Base.monitoring.MonitoringHighBay) machine("HighBay01");
		assertFalse(highBay.isActDown() || highBay.isActUp() || highBay.isActCantileverForward() || highBay.isActCantileverBackward());

		// AC-2: the totals and the health score
		assertEquals(new BigDecimal("41000.00"), stats.totalCo2().setScale(2, RoundingMode.HALF_UP));
		assertEquals(new BigDecimal("109.21"), stats.totalEnergy().setScale(2, RoundingMode.HALF_UP));
		assertEquals(-1, stats.healthScore(), "health score N/A");
	}
}
