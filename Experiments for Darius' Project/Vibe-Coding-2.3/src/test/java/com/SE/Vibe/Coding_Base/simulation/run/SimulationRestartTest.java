package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.simulation.run.RunTestSupport.*;
import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimMachineView;
import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimulationView;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

/** SIM-6 and AC-9: restarting runs. */
class SimulationRestartTest {

	private static final String AC9 = "{\"simulationName\":\"AC-9\",\"allMachines\":true,\"simulationSpeed\":1000,\"randomSeed\":42,"
			+ "\"redPackagesCount\":5,\"bluePackagesCount\":5,\"packageOrder\":\"RANDOM\",\"errorChancePercent\":30,"
			+ "\"nonRecoverableErrorChancePercent\":10,\"maxRetriesPerPackage\":2,\"errorRecoveryTimeSec\":1}";

	private SimulationService service;

	@BeforeEach
	void setUp() {
		service = service();
	}

	@AfterEach
	void tearDown() {
		service.shutdown();
	}

	private static List<String> figures(SimulationView v) {
		List<String> list = new ArrayList<>();
		list.add(v.state() + "|" + v.failureReason() + "|" + v.totalConsumption() + "|" + v.countMachines());
		for (SimMachineView m : v.simMachines()) {
			var r = m.result();
			list.add(m.slotKey() + "|" + m.currentState() + "|" + (r == null ? "none" : r.processedPackagesCount() + "|" + r.errorCount()
					+ "|" + r.downtimeMs() + "|" + r.simulatedDurationMs() + "|" + r.consumption()));
		}
		return list;
	}

	@Test
	void ac9TwoRunsWithSeed42AndARestartGiveEqualResults() {
		SimulationView a = awaitEnd(service, start(service, AC9).simulationId(), 60_000);
		SimulationView b = awaitEnd(service, start(service, AC9).simulationId(), 60_000);
		SimulationView restarted = service.restart(a.simulationId());
		assertEquals("RUNNING", restarted.state());
		SimulationView c = awaitEnd(service, restarted.simulationId(), 60_000);
		assertEquals(figures(a), figures(b));
		assertEquals(figures(a), figures(c));
		assertEquals(a.state(), c.state());
		assertEquals(a.failureReason(), c.failureReason());
	}

	@Test
	void theRestartHasTheSameNameParametersMachinesAndSeedAndTheOldRunStays() {
		String json = "{\"simulationName\":\"Partial\",\"allMachines\":false,\"machineKeys\":\"highBay,sortingLine\",\"simulationSpeed\":5000,"
				+ "\"errorChancePercent\":20,\"nonRecoverableErrorChancePercent\":5,\"maxRetriesPerPackage\":3,\"errorRecoveryTimeSec\":2,"
				+ "\"redPackagesCount\":4,\"bluePackagesCount\":3,\"packageOrder\":\"RANDOM\",\"verboseLog\":true}";
		SimulationView old = awaitEnd(service, start(service, json).simulationId(), 30_000);
		SimulationView again = service.restart(old.simulationId());
		assertNotEquals(old.simulationId(), again.simulationId());
		assertEquals(old.name(), again.name());
		assertEquals("highBay,sortingLine", again.machineKeys());
		assertEquals(old.fullSimulation(), again.fullSimulation());
		assertEquals(old.simConfig(), again.simConfig(), "the stored seed is the old run's seed, everything else equal");
		assertEquals(List.of("sortingLine", "highBay"), keys(again));
		assertEquals(0.2, again.simConfig().errorChance(), 1e-9);
		assertEquals(2000, again.simConfig().errorRecoveryTimeMs());
		assertTrue(again.simConfig().verboseLog());
		awaitEnd(service, again.simulationId(), 30_000);
		// the old run stays unchanged and both are listed
		assertEquals(old, service.get(old.simulationId()));
		assertEquals(2, service.list().size());
	}

	@Test
	void aRunWithSeedZeroRestartsWithItsRealSeed() {
		SimulationView old = awaitEnd(service, start(service, AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":10000")).simulationId(), 10_000);
		long seed = old.simConfig().randomSeed();
		assertTrue(seed > 0);
		assertEquals(seed, service.restart(old.simulationId()).simConfig().randomSeed());
	}

	@Test
	void aRunningRunCannotBeRestartedAndNothingIsCreated() {
		SimulationView running = start(service, AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":1"));
		assertThrows(ConflictException.class, () -> service.restart(running.simulationId()));
		assertEquals(1, service.list().size());
		service.stop(running.simulationId());
	}

	@Test
	void aStoppedRunCanBeRestarted() {
		SimulationView running = start(service, AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":1"));
		SimulationView stopped = service.stop(running.simulationId());
		assertEquals("FAILED", stopped.state());
		SimulationView again = service.restart(stopped.simulationId());
		assertEquals("RUNNING", again.state());
		assertEquals(stopped.name(), again.name());
		service.stop(again.simulationId());
		assertEquals(2, service.list().size());
	}

	@Test
	void unknownRunsAreNotFound() {
		assertThrows(NotFoundException.class, () -> service.restart(5555));
	}
}
