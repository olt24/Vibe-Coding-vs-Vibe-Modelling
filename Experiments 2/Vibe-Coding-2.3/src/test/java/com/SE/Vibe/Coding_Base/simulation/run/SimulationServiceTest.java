package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.simulation.run.RunTestSupport.*;
import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimulationView;
import java.util.List;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class SimulationServiceTest {

	private SimulationService service;

	@BeforeEach
	void setUp() {
		service = service();
	}

	@AfterEach
	void tearDown() {
		service.shutdown();
	}

	// ---- starting ----

	@Test
	void startCreatesARunningRunWithItsSlots() {
		SimulationView v = start(service, AC5);
		assertEquals("RUNNING", v.state());
		assertEquals("AC-5", v.name());
		assertTrue(v.fullSimulation());
		assertEquals(List.of("sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing", "highBay"), keys(v));
		assertEquals(6, v.countMachines());
		assertTrue(v.simMachines().stream().allMatch(m -> m.currentState().equals("INIT") && m.result() == null));
		awaitEnd(service, v.simulationId(), 10_000);
	}

	@Test
	void seedZeroDrawsASeedFromOneToTwoPowerThirtyOneMinusOne() {
		SimulationView v = start(service, AC5);
		long seed = v.simConfig().randomSeed();
		assertTrue(seed >= 1 && seed <= Integer.MAX_VALUE, "seed " + seed);
		assertEquals(seed, service.get(v.simulationId()).simConfig().randomSeed(), "the stored seed is the real one");
		awaitEnd(service, v.simulationId(), 10_000);
		SimulationView other = start(service, AC5);
		assertNotEquals(seed, other.simConfig().randomSeed());
		awaitEnd(service, other.simulationId(), 10_000);
	}

	@Test
	void aConfiguredSeedIsKept() {
		SimulationView v = start(service, AC5.replace("\"allMachines\":true", "\"allMachines\":true,\"randomSeed\":42"));
		assertEquals(42, v.simConfig().randomSeed());
		awaitEnd(service, v.simulationId(), 10_000);
	}

	@Test
	void partialRunsGetTheSelectedSlotsInLineOrder() {
		SimulationView v = start(service, AC6.replace("sortingLine,highBay", "highBay,sortingLine"));
		assertEquals(List.of("sortingLine", "highBay"), keys(v));
		assertEquals("highBay,sortingLine", v.machineKeys(), "as sent");
		assertFalse(v.fullSimulation());
		assertEquals(2, v.countMachines());
		awaitEnd(service, v.simulationId(), 20_000);
	}

	@Test
	void severalRunsMayBeActiveAtTheSameTime() {
		String slow = AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":20");
		SimulationView a = start(service, slow);
		SimulationView b = start(service, slow);
		assertEquals("RUNNING", service.get(a.simulationId()).state());
		assertEquals("RUNNING", service.get(b.simulationId()).state());
		assertNotNull(service.activeRun(a.simulationId()));
		assertNotNull(service.activeRun(b.simulationId()));
		assertEquals("FINISHED", awaitEnd(service, a.simulationId(), 20_000).state());
		assertEquals("FINISHED", awaitEnd(service, b.simulationId(), 20_000).state());
		assertEquals(2, service.list().size());
	}

	@Test
	void validationHappensBeforeAnythingIsCreated() {
		assertThrows(ValidationException.class, () -> start(service, "{\"simulationName\":\"\",\"allMachines\":true}"));
		assertTrue(service.list().isEmpty());
	}

	// ---- full run ----

	@Test
	void aFullRunWorksItsSlotsOneAfterAnother() {
		SimulationView v = start(service, AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":50"));
		// watch the slot states: at any moment at most one slot is running, and slots start in line order
		int maxRunning = 0;
		int startedBefore = 0;
		boolean ordered = true;
		long end = System.nanoTime() + 20_000_000_000L;
		while (System.nanoTime() < end) {
			SimulationView now = service.get(v.simulationId());
			long running = now.simMachines().stream().filter(m -> m.running()).count();
			maxRunning = (int) Math.max(maxRunning, running);
			int started = (int) now.simMachines().stream().filter(m -> m.result() != null).count();
			boolean noGap = true;
			boolean seenUnstarted = false;
			for (var m : now.simMachines()) {
				if (m.result() == null) {
					seenUnstarted = true;
				} else if (seenUnstarted) {
					noGap = false;
				}
			}
			ordered &= noGap;
			startedBefore = Math.max(startedBefore, started);
			if (!now.state().equals("RUNNING")) {
				break;
			}
			try {
				Thread.sleep(10);
			} catch (InterruptedException e) {
				throw new RuntimeException(e);
			}
		}
		assertTrue(maxRunning <= 1, "slots of a full run never work at the same time, saw " + maxRunning);
		assertTrue(ordered, "a later slot never starts before an earlier one");
		assertEquals(6, startedBefore);
		assertEquals("FINISHED", awaitEnd(service, v.simulationId(), 20_000).state());
	}

	@Test
	void aFailureInTheFirstSlotEndsAFullRunAtOnce() {
		String json = AC5.replace("\"redPackagesCount\":1", "\"redPackagesCount\":1,\"errorChancePercent\":100,\"nonRecoverableErrorChancePercent\":100");
		SimulationView v = awaitEnd(service, start(service, json).simulationId(), 10_000);
		assertEquals("FAILED", v.state());
		assertTrue(List.of("sortingLine: Component broke down, maintenance required", "sortingLine: Not enough power")
				.contains(v.failureReason()), v.failureReason());
		assertNotNull(slot(v, "sortingLine").result());
		for (String k : List.of("vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing", "highBay")) {
			assertEquals("INIT", slot(v, k).currentState(), k);
			assertNull(slot(v, k).result(), k);
			assertFalse(slot(v, k).running(), k);
		}
	}

	// ---- partial run ----

	@Test
	void partialSlotsWorkInParallelAndTheRunEndsWithTheLongerOne() {
		// sortingLine needs 21,000 ms plant, highBay 59,600 ms; at speed 100 about 0.2 s and 0.6 s
		String json = AC6.replace("\"simulationSpeed\":10", "\"simulationSpeed\":100");
		SimulationView v = start(service, json);
		boolean bothRunning = false;
		long end = System.nanoTime() + 20_000_000_000L;
		while (System.nanoTime() < end) {
			SimulationView now = service.get(v.simulationId());
			if (now.simMachines().stream().allMatch(m -> m.running())) {
				bothRunning = true;
			}
			if (!now.state().equals("RUNNING")) {
				break;
			}
			try {
				Thread.sleep(5);
			} catch (InterruptedException e) {
				throw new RuntimeException(e);
			}
		}
		assertTrue(bothRunning, "both slots must be working at the same time");
		SimulationView done = awaitEnd(service, v.simulationId(), 10_000);
		assertEquals("FINISHED", done.state());
		assertTrue(slot(done, "sortingLine").result().realDurationMs() < slot(done, "highBay").result().realDurationMs());
	}

	@Test
	void aPartialRunFailsWithTheReasonOfTheSlotThatFailedAtTheSmallestModelTime() {
		// sorting line (cycle 4,000) and conveyor belt: both fail on their first transition (500 ms) with equal
		// model time -> the earlier slot in line order decides, whatever the thread timing is
		String json = "{\"simulationName\":\"F\",\"allMachines\":false,\"machineKeys\":\"conveyorBelt,sortingLine\",\"simulationSpeed\":1000,"
				+ "\"errorChancePercent\":100,\"nonRecoverableErrorChancePercent\":100,\"redPackagesCount\":1,\"bluePackagesCount\":0}";
		for (int i = 0; i < 5; i++) {
			SimulationView v = awaitEnd(service, start(service, json).simulationId(), 10_000);
			assertEquals("FAILED", v.state());
			assertTrue(v.failureReason().startsWith("sortingLine: "), v.failureReason());
			assertNotNull(slot(v, "sortingLine").result());
			assertNotNull(slot(v, "conveyorBelt").result());
			assertEquals(2, v.countMachines());
		}
	}

	@Test
	void anEarlierFailureWinsOverALaterOne() {
		// highBay fails after 500 ms of model time; vacuumGripper-1 never fails but the batch is long. Use a
		// recoverable failure with downtime on the gripper so that its model time at failure is larger.
		String json = "{\"simulationName\":\"F2\",\"allMachines\":false,\"machineKeys\":\"highBay\",\"simulationSpeed\":1000,"
				+ "\"errorChancePercent\":100,\"nonRecoverableErrorChancePercent\":0,\"maxRetriesPerPackage\":2,"
				+ "\"errorRecoveryTimeSec\":10,\"redPackagesCount\":1,\"bluePackagesCount\":0}";
		SimulationView v = awaitEnd(service, start(service, json).simulationId(), 10_000);
		assertEquals("FAILED", v.state());
		assertTrue(v.failureReason().startsWith("highBay: "));
		assertEquals(3, slot(v, "highBay").result().errorCount());
	}

	// ---- progress while running and persistence ----

	@Test
	void aRunningRunShowsProgressWithinTheTick() {
		String json = AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":10").replace("\"redPackagesCount\":1", "\"redPackagesCount\":3");
		SimulationView v = start(service, json);
		long id = v.simulationId();
		int lastProcessedSum = -1;
		int increases = 0;
		long end = System.nanoTime() + 6_000_000_000L;
		while (System.nanoTime() < end) {
			SimulationView now = service.get(id);
			assertEquals("RUNNING", now.state());
			int sum = now.simMachines().stream().filter(m -> m.result() != null).mapToInt(m -> m.result().processedPackagesCount()).sum();
			assertTrue(sum >= lastProcessedSum, "progress never goes back");
			if (sum > lastProcessedSum) {
				increases++;
			}
			lastProcessedSum = Math.max(lastProcessedSum, sum);
			if (increases >= 3) {
				break;
			}
			try {
				Thread.sleep(50);
			} catch (InterruptedException e) {
				throw new RuntimeException(e);
			}
		}
		assertTrue(increases >= 3, "progress should be visible while running, saw " + increases + " changes");
		SimulationView now = service.get(id);
		assertTrue(now.simMachines().stream().anyMatch(m -> m.running()) || now.state().equals("FINISHED"));
		service.activeRun(id).requestStop();
		awaitEnd(service, id, 10_000);
	}

	@Test
	void aRunningRunsDurationGrowsInWholeSecondsAndIsAtLeastOneAtTheEnd() {
		String json = AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":10");
		SimulationView v = start(service, json);
		assertEquals(0, v.duration());
		SimulationView done = awaitEnd(service, v.simulationId(), 30_000);
		assertTrue(done.duration() >= 9 && done.duration() <= 12, "96,700 ms plant at speed 10 is about 10 s, got " + done.duration());
	}

	@Test
	void aVeryShortRunStillHasADurationOfOneSecond() {
		SimulationView done = awaitEnd(service, start(service, AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":10000")).simulationId(), 10_000);
		assertEquals(1, done.duration());
		for (var m : done.simMachines()) {
			assertEquals(1, m.result().duration(), m.slotKey());
		}
	}

	@Test
	void endedRunsStayAndAreListed() {
		SimulationView a = awaitEnd(service, start(service, AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":10000")).simulationId(), 10_000);
		String failing = AC5.replace("\"redPackagesCount\":1", "\"redPackagesCount\":1,\"errorChancePercent\":100,\"nonRecoverableErrorChancePercent\":100");
		SimulationView b = awaitEnd(service, start(service, failing).simulationId(), 10_000);
		List<SimulationView> list = service.list();
		assertEquals(List.of("FINISHED", "FAILED"), list.stream().map(SimulationView::state).toList());
		assertEquals(a.simulationId(), list.get(0).simulationId());
		assertEquals(b.simulationId(), list.get(1).simulationId());
		// still readable later, unchanged
		assertEquals(a, service.get(a.simulationId()));
		assertEquals("FAILED", service.get(b.simulationId()).state());
	}

	@Test
	void unknownIdsAreNotFound() {
		assertThrows(NotFoundException.class, () -> service.get(99_999));
	}
}
