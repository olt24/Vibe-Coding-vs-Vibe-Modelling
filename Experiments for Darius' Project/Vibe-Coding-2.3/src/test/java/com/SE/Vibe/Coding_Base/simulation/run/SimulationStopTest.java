package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.simulation.run.RunTestSupport.*;
import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.simulation.*;
import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimulationView;
import java.util.List;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

/** MOD-7 and SIM-6: stopping runs. */
class SimulationStopTest {

	private SimulationService service;

	@BeforeEach
	void setUp() {
		service = service();
	}

	@AfterEach
	void tearDown() {
		service.shutdown();
	}

	private static long stopLines(SimulationView v) {
		return v.simMachines().stream().flatMap(m -> m.actionLog().stream()).filter(l -> l.endsWith(" Stopped by user")).count();
	}

	@Test
	void ac10FullRunStoppedAfterFiveSecondsEndsWithinOneSecond() throws Exception {
		String json = "{\"simulationName\":\"AC-10\",\"allMachines\":true,\"simulationSpeed\":1,\"redPackagesCount\":50,"
				+ "\"bluePackagesCount\":50,\"packageOrder\":\"COLOR_SORTED\"}";
		SimulationView started = start(service, json);
		Thread.sleep(5000);
		long t0 = System.nanoTime();
		SimulationView v = service.stop(started.simulationId());
		double stopSeconds = (System.nanoTime() - t0) / 1e9;
		assertTrue(stopSeconds < 1.0, "the stop took " + stopSeconds + " s");

		assertEquals("FAILED", v.state());
		assertEquals("Stopped by user", v.failureReason());
		assertTrue(v.duration() >= 5 && v.duration() <= 6, "stopped after about 5 s, duration " + v.duration());
		var sorting = slot(v, "sortingLine");
		assertEquals("ERROR", sorting.currentState());
		assertFalse(sorting.running());
		assertEquals(0, sorting.result().duration(), "a stopped slot has duration 0");
		assertTrue(sorting.result().processedPackagesCount() >= 1 && sorting.result().processedPackagesCount() < 100,
				"results reached are kept: " + sorting.result().processedPackagesCount());
		assertTrue(sorting.result().simulatedDurationMs() > 4_000);
		// the stop is the last line of the sorting line, exactly once in the whole run
		List<String> log = sorting.actionLog();
		assertTrue(log.get(log.size() - 1).endsWith(" Stopped by user"));
		assertTrue(log.get(log.size() - 2).substring(24).startsWith("Slot ended: "), "the slot-ended line comes first");
		assertEquals(1, stopLines(v));
		// later slots never started
		for (String k : List.of("vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing", "highBay")) {
			assertEquals("INIT", slot(v, k).currentState(), k);
			assertNull(slot(v, k).result(), k);
		}
		assertEquals(1, v.countMachines(), "only the slot that started counts");
		assertEquals(v, service.get(started.simulationId()));
	}

	@Test
	void aStopDuringARecoveryWaitEndsWithinOneSecond() throws Exception {
		String json = "{\"simulationName\":\"R\",\"allMachines\":false,\"machineKeys\":\"conveyorBelt\",\"simulationSpeed\":1,"
				+ "\"errorChancePercent\":100,\"nonRecoverableErrorChancePercent\":0,\"maxRetriesPerPackage\":5,"
				+ "\"errorRecoveryTimeSec\":60,\"redPackagesCount\":1,\"bluePackagesCount\":0}";
		SimulationView started = start(service, json);
		Thread.sleep(1200); // the first transition (0.5 s) failed; the slot waits for 60 s of downtime
		long t0 = System.nanoTime();
		SimulationView v = service.stop(started.simulationId());
		assertTrue((System.nanoTime() - t0) / 1e9 < 1.0);
		assertEquals("FAILED", v.state());
		assertEquals("Stopped by user", v.failureReason());
		var slot = slot(v, "conveyorBelt");
		assertEquals(1, slot.result().errorCount());
		assertEquals(60_000, slot.result().downtimeMs());
		assertEquals(0, slot.result().duration());
		assertEquals("ERROR", slot.currentState());
		assertEquals(1, stopLines(v));
	}

	@Test
	void aStopEndsEverySlotOfAPartialRunAndOnlyOneCarriesTheStopLine() throws Exception {
		String json = "{\"simulationName\":\"P\",\"allMachines\":false,\"machineKeys\":\"sortingLine,vacuumGripper-1,highBay\","
				+ "\"simulationSpeed\":1,\"redPackagesCount\":10,\"bluePackagesCount\":10}";
		SimulationView started = start(service, json);
		Thread.sleep(1500);
		SimulationView v = service.stop(started.simulationId());
		assertEquals("FAILED", v.state());
		assertEquals("Stopped by user", v.failureReason());
		for (var m : v.simMachines()) {
			assertEquals("ERROR", m.currentState(), m.slotKey());
			assertEquals(0, m.result().duration(), m.slotKey());
			assertTrue(m.actionLog().stream().anyMatch(l -> l.substring(24).startsWith("Slot ended: ")), m.slotKey());
		}
		assertEquals(1, stopLines(v));
		// the stop line is on the slot that is latest in line order among the running ones: highBay
		var highBay = slot(v, "highBay");
		assertTrue(highBay.actionLog().get(highBay.actionLog().size() - 1).endsWith(" Stopped by user"));
	}

	@Test
	void anEarlierFailureDoesNotChangeTheStopReason() throws Exception {
		// find a seed where the sorting line fails early while the high bay keeps working for a long time
		RunParameters base = new RunParameters(100, 1, 100, 2, 10_000, 0, 500, 500, PackageOrder.COLOR_SORTED, false);
		long seed = -1;
		for (long s = 1; s < 3000 && seed < 0; s++) {
			RunParameters p = base.withOrder(PackageOrder.COLOR_SORTED, s);
			var batch = Batch.create(p);
			SlotResult sl = new SlotProcessor(SlotKey.SORTING_LINE, p, batch, InstantPacer.INSTANCE, SlotListener.NONE).run();
			SlotResult hb = new SlotProcessor(SlotKey.HIGH_BAY, p, batch, InstantPacer.INSTANCE, SlotListener.NONE).run();
			if (sl.outcome() == SlotOutcome.FAILED && sl.simulatedDurationMs() < 30_000
					&& (hb.simulatedDurationMs() + hb.downtimeMs()) > 400_000) {
				seed = s;
			}
		}
		assertTrue(seed > 0, "no suitable seed found");
		String json = "{\"simulationName\":\"E\",\"allMachines\":false,\"machineKeys\":\"sortingLine,highBay\",\"simulationSpeed\":100,"
				+ "\"errorChancePercent\":1,\"nonRecoverableErrorChancePercent\":100,\"redPackagesCount\":500,\"bluePackagesCount\":500,"
				+ "\"randomSeed\":" + seed + "}";
		SimulationView started = start(service, json);
		long end = System.nanoTime() + 10_000_000_000L;
		SimulationView now = started;
		while (System.nanoTime() < end) {
			now = service.get(started.simulationId());
			var s = slot(now, "sortingLine");
			if (s.result() != null && !s.running()) {
				break;
			}
			Thread.sleep(10);
		}
		assertFalse(slot(now, "sortingLine").running(), "the sorting line failed already");
		assertTrue(slot(now, "highBay").running(), "the high bay still works");
		assertEquals("RUNNING", now.state());
		SimulationView v = service.stop(started.simulationId());
		assertEquals("FAILED", v.state());
		assertEquals("Stopped by user", v.failureReason(), "not the reason of the earlier failure");
		assertEquals("ERROR", slot(v, "highBay").currentState());
		assertEquals(0, slot(v, "highBay").result().duration());
		assertTrue(slot(v, "sortingLine").actionLog().stream().anyMatch(l -> l.substring(24).startsWith("Fatal error: ")));
		assertEquals(1, stopLines(v));
	}

	@Test
	void stoppingAnEndedRunIsRefusedAndChangesNothing() {
		SimulationView done = awaitEnd(service, start(service, AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":10000")).simulationId(), 10_000);
		assertThrows(ConflictException.class, () -> service.stop(done.simulationId()));
		assertEquals(done, service.get(done.simulationId()));
		assertThrows(NotFoundException.class, () -> service.stop(424242));
	}

	@Test
	void aStopCanComeRightAfterTheStartAndStillEndsTheRun() {
		SimulationView started = start(service, AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":1"));
		SimulationView v = service.stop(started.simulationId());
		assertEquals("FAILED", v.state());
		assertEquals("Stopped by user", v.failureReason());
		assertTrue(v.simMachines().stream().noneMatch(m -> m.running()));
	}

	@Test
	void theStopLineIsWrittenOnceEvenWhenStoppedTwice() throws Exception {
		SimulationView started = start(service, AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":1"));
		Thread.sleep(300);
		service.activeRun(started.simulationId()).stop();
		service.activeRun(started.simulationId()).stop();
		SimulationView v = awaitEnd(service, started.simulationId(), 5_000);
		assertEquals(1, stopLines(v));
	}
}
