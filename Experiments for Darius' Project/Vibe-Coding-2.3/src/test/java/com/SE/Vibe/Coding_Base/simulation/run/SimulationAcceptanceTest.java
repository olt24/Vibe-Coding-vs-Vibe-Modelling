package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.simulation.run.RunTestSupport.*;
import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.simulation.*;
import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimMachineView;
import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimResultView;
import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimulationView;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

/** The run values of AC-5 to AC-8, speed independence (PER-3) and PER-4, through the real-time run service. */
class SimulationAcceptanceTest {

	private SimulationService service;

	@BeforeEach
	void setUp() {
		service = service();
	}

	@AfterEach
	void tearDown() {
		service.shutdown();
	}

	private static void table72Row(SimulationView v, String key, int processed, long plant, long wh, double throughput) {
		SimResultView r = slot(v, key).result();
		assertNotNull(r, key);
		assertEquals(processed, r.processedPackagesCount(), key);
		assertEquals(2, r.totalPackagesCount(), key);
		assertEquals(plant, r.simulatedDurationMs(), key + " plant duration");
		assertEquals(wh, r.consumption(), key + " consumption");
		assertEquals(throughput, r.throughput(), 0.05, key + " throughput");
		assertEquals(0, r.errorCount(), key);
		assertEquals(0, r.downtimeMs(), key);
		assertTrue(r.duration() >= 1, key);
		assertTrue(r.realDurationMs() > 0, key);
	}

	@Test
	void ac5FullRunFinishesAfterAboutOneSecondWithTheTable72Results() {
		long t0 = System.nanoTime();
		SimulationView started = start(service, AC5);
		assertEquals("RUNNING", started.state());
		SimulationView v = awaitEnd(service, started.simulationId(), 15_000);
		double seconds = (System.nanoTime() - t0) / 1e9;
		assertEquals("FINISHED", v.state());
		assertEquals("", v.failureReason());
		assertTrue(seconds > 0.8 && seconds < 3.0, "about 1 s real, took " + seconds);

		table72Row(v, "sortingLine", 2, 9_000, 16, 800.0);
		table72Row(v, "vacuumGripper-1", 2, 14_000, 24, 514.3);
		table72Row(v, "conveyorBelt", 2, 8_000, 12, 900.0);
		table72Row(v, "vacuumGripper-2", 2, 14_000, 24, 514.3);
		table72Row(v, "multiProcessing", 2, 28_500, 36, 252.6);
		table72Row(v, "highBay", 2, 23_200, 32, 310.3);

		assertEquals(144, v.totalConsumption());
		assertEquals(24, v.avgConsumption());
		assertEquals(6, v.countMachines());
		assertTrue(v.duration() >= 1);
		double averageThroughput = v.simMachines().stream().mapToDouble(m -> m.result().throughput()).average().orElseThrow();
		assertEquals(548.6, averageThroughput, 0.05);
		long errors = v.simMachines().stream().mapToLong(m -> m.result().errorCount()).sum();
		long processed = v.simMachines().stream().mapToLong(m -> m.result().processedPackagesCount()).sum();
		long downtime = v.simMachines().stream().mapToLong(m -> m.result().downtimeMs()).sum();
		assertEquals(0, errors);
		assertEquals(12, processed);
		assertEquals(0, downtime);
		// every slot finished: none is running, internal attributes are reset
		assertTrue(v.simMachines().stream().noneMatch(SimMachineView::running));
		assertEquals(2, slot(v, "highBay").internal().get("storedItems"));
	}

	@Test
	void ac5RealDurationsAddUpToTheRunBecauseSlotsRunOneAfterAnother() {
		SimulationView v = awaitEnd(service, start(service, AC5).simulationId(), 15_000);
		long sum = v.simMachines().stream().mapToLong(m -> m.result().realDurationMs()).sum();
		// 96,700 ms plant at speed 100 = 967 ms
		assertTrue(sum > 900 && sum < 2500, "sum of real durations " + sum);
	}

	@Test
	void ac6PartialRunSortingLineAndHighBay() {
		long t0 = System.nanoTime();
		SimulationView v = awaitEnd(service, start(service, AC6).simulationId(), 30_000);
		double seconds = (System.nanoTime() - t0) / 1e9;
		assertEquals("FINISHED", v.state());
		assertTrue(seconds > 5.0 && seconds < 8.5, "about 6 s real, took " + seconds);

		SimResultView s = slot(v, "sortingLine").result();
		assertEquals(5, s.processedPackagesCount());
		assertEquals(21_000, s.simulatedDurationMs());
		assertEquals(40, s.consumption());
		assertEquals(857.1, s.throughput(), 0.05);
		SimResultView h = slot(v, "highBay").result();
		assertEquals(5, h.processedPackagesCount());
		assertEquals(59_600, h.simulatedDurationMs());
		assertEquals(80, h.consumption());
		assertEquals(302.0, h.throughput(), 0.05);

		assertEquals(120, v.totalConsumption());
		assertEquals(60, v.avgConsumption());
		assertEquals(2, v.countMachines());
		assertEquals(579.6, (s.throughput() + h.throughput()) / 2, 0.05);
		// the slots ran side by side: the sorting line (2.1 s) ended well before the high bay (6 s)
		assertTrue(s.realDurationMs() < 3000 && h.realDurationMs() > 5000, s.realDurationMs() + " / " + h.realDurationMs());
		assertEquals(Math.max(1, h.realDurationMs() / 1000), h.duration());
	}

	@Test
	void ac7SortingLineFailsAtOnceAndTheOtherSlotsStayInInit() {
		String json = AC5.replace("\"redPackagesCount\":1,\"bluePackagesCount\":1", "\"redPackagesCount\":1,\"bluePackagesCount\":0")
				.replace("\"allMachines\":true", "\"allMachines\":true,\"errorChancePercent\":100,\"nonRecoverableErrorChancePercent\":100");
		SimulationView v = awaitEnd(service, start(service, json).simulationId(), 10_000);
		assertEquals("FAILED", v.state());
		assertTrue(List.of("sortingLine: Component broke down, maintenance required", "sortingLine: Not enough power")
				.contains(v.failureReason()), v.failureReason());
		SimResultView r = slot(v, "sortingLine").result();
		assertEquals(0, r.processedPackagesCount());
		assertEquals(0, r.errorCount());
		assertEquals(500, r.simulatedDurationMs());
		assertEquals(2, r.consumption());
		assertEquals(0.0, r.throughput());
		assertEquals("ERROR", slot(v, "sortingLine").currentState());
		long withResult = v.simMachines().stream().filter(m -> m.result() != null).count();
		assertEquals(1, withResult, "only sortingLine has a result");
		assertEquals(5, v.simMachines().stream().filter(m -> m.currentState().equals("INIT")).count());
		assertEquals(2, v.totalConsumption());
		assertEquals(1, v.countMachines());
		assertEquals(2, v.avgConsumption());
	}

	@Test
	void ac8ConveyorBeltRunsOutOfRetriesAfterAboutOneThirdOfASecond() {
		String json = "{\"simulationName\":\"AC-8\",\"allMachines\":false,\"machineKeys\":\"conveyorBelt\",\"simulationSpeed\":100,"
				+ "\"errorChancePercent\":100,\"nonRecoverableErrorChancePercent\":0,\"maxRetriesPerPackage\":2,"
				+ "\"errorRecoveryTimeSec\":10,\"redPackagesCount\":1,\"bluePackagesCount\":0}";
		long t0 = System.nanoTime();
		SimulationView v = awaitEnd(service, start(service, json).simulationId(), 10_000);
		double seconds = (System.nanoTime() - t0) / 1e9;
		assertEquals("FAILED", v.state());
		assertTrue(List.of("conveyorBelt: Recalibration needed", "conveyorBelt: Overheated").contains(v.failureReason()), v.failureReason());
		SimResultView r = slot(v, "conveyorBelt").result();
		assertEquals(3, r.errorCount());
		assertEquals(30_000, r.downtimeMs());
		assertEquals(1_500, r.simulatedDurationMs());
		assertEquals(12, r.consumption());
		assertEquals(0, r.processedPackagesCount());
		assertEquals(0.0, r.throughput());
		assertTrue(seconds > 0.25 && seconds < 1.5, "about 0.3 s real, took " + seconds);
		assertEquals(12, v.totalConsumption());
		assertEquals(1, v.countMachines());
	}

	@Test
	void plantDurationsAndAllNonRealResultsDoNotDependOnTheSpeed() {
		String base = "{\"simulationName\":\"S\",\"allMachines\":true,\"errorChancePercent\":30,\"nonRecoverableErrorChancePercent\":10,"
				+ "\"maxRetriesPerPackage\":2,\"errorRecoveryTimeSec\":1,\"redPackagesCount\":5,\"bluePackagesCount\":5,"
				+ "\"packageOrder\":\"RANDOM\",\"randomSeed\":42,\"simulationSpeed\":";
		SimulationView a = awaitEnd(service, start(service, base + "1000}").simulationId(), 60_000);
		SimulationView b = awaitEnd(service, start(service, base + "20000}").simulationId(), 60_000);
		assertEquals(a.state(), b.state());
		assertEquals(a.failureReason(), b.failureReason());
		assertEquals(a.totalConsumption(), b.totalConsumption());
		assertEquals(a.avgConsumption(), b.avgConsumption());
		assertEquals(a.countMachines(), b.countMachines());
		for (int i = 0; i < a.simMachines().size(); i++) {
			SimMachineView x = a.simMachines().get(i);
			SimMachineView y = b.simMachines().get(i);
			assertEquals(x.currentState(), y.currentState(), x.slotKey());
			assertEquals(x.internal(), y.internal(), x.slotKey());
			assertEquals(x.result() == null, y.result() == null, x.slotKey());
			if (x.result() != null) {
				assertEquals(x.result().processedPackagesCount(), y.result().processedPackagesCount(), x.slotKey());
				assertEquals(x.result().errorCount(), y.result().errorCount(), x.slotKey());
				assertEquals(x.result().downtimeMs(), y.result().downtimeMs(), x.slotKey());
				assertEquals(x.result().simulatedDurationMs(), y.result().simulatedDurationMs(), x.slotKey());
				assertEquals(x.result().consumption(), y.result().consumption(), x.slotKey());
				assertEquals(x.result().throughput(), y.result().throughput(), 1e-9, x.slotKey());
			}
		}
	}

	@Test
	void per4AGripperSlotProcessesAThousandWorkpiecesInUnderThreeSecondsAtSpeed10000() {
		RunParameters p = new RunParameters(10_000, 0, 0, 2, 10_000, 1, 500, 500, PackageOrder.COLOR_SORTED, false);
		long start = System.nanoTime();
		SlotResult r = new SlotProcessor(SlotKey.VACUUM_GRIPPER_1, p, Batch.create(p),
				new RealTimePacer(start, 10_000, new CountDownLatch(1)), SlotListener.NONE).run();
		double seconds = (System.nanoTime() - start) / 1e9;
		assertEquals(SlotOutcome.FINISHED, r.outcome());
		assertEquals(1000, r.processed());
		assertEquals(7_000_000, r.simulatedDurationMs());
		assertTrue(seconds < 3.0, "took " + seconds + " s");
		assertTrue(seconds > 0.6, "7,000 s plant at speed 10,000 cannot take less than 0.7 s, took " + seconds);
	}

	@Test
	void per4AlsoHoldsThroughTheRunService() {
		String json = "{\"simulationName\":\"PER-4\",\"allMachines\":false,\"machineKeys\":\"vacuumGripper-1\",\"simulationSpeed\":10000,"
				+ "\"redPackagesCount\":500,\"bluePackagesCount\":500}";
		long t0 = System.nanoTime();
		SimulationView v = awaitEnd(service, start(service, json).simulationId(), 10_000);
		double seconds = (System.nanoTime() - t0) / 1e9;
		assertEquals("FINISHED", v.state());
		assertEquals(1000, slot(v, "vacuumGripper-1").result().processedPackagesCount());
		assertTrue(seconds < 3.0, "took " + seconds + " s");
	}

	@Test
	void per4StillHoldsWithVerboseLogging() {
		RunParameters p = new RunParameters(10_000, 0, 0, 2, 10_000, 1, 500, 500, PackageOrder.COLOR_SORTED, true);
		SlotLog log = new SlotLog();
		long start = System.nanoTime();
		SlotResult r = new SlotProcessor(SlotKey.VACUUM_GRIPPER_1, p, Batch.create(p),
				new RealTimePacer(start, 10_000, new CountDownLatch(1)), new LoggingSlotListener(log, true)).run();
		double seconds = (System.nanoTime() - start) / 1e9;
		assertEquals(SlotOutcome.FINISHED, r.outcome());
		assertEquals(1000, r.processed());
		assertEquals(7001, log.total(), "1,000 x (1 started + 6 states) + the end line");
		assertEquals(400, log.window().size());
		assertTrue(seconds < 3.0, "verbose logging made it take " + seconds + " s");
	}

	@Test
	void per4WithVerboseLoggingThroughTheRunServiceIncludingPersistence() {
		String json = "{\"simulationName\":\"PER-4v\",\"allMachines\":false,\"machineKeys\":\"vacuumGripper-1\",\"simulationSpeed\":10000,"
				+ "\"redPackagesCount\":500,\"bluePackagesCount\":500,\"verboseLog\":true}";
		long t0 = System.nanoTime();
		SimulationView v = awaitEnd(service, start(service, json).simulationId(), 10_000);
		double seconds = (System.nanoTime() - t0) / 1e9;
		assertEquals("FINISHED", v.state());
		assertEquals(400, slot(v, "vacuumGripper-1").actionLog().size());
		assertTrue(seconds < 3.0, "took " + seconds + " s");
	}
}
