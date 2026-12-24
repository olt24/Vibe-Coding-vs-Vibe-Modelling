package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.ingestion.FakeBroker.await;
import static com.SE.Vibe.Coding_Base.simulation.run.Runs.count;
import static com.SE.Vibe.Coding_Base.simulation.run.Runs.row;
import static com.SE.Vibe.Coding_Base.simulation.run.Runs.rows;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.doAnswer;
import static org.mockito.Mockito.spy;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;
import java.util.function.LongConsumer;
import java.util.stream.IntStream;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulatedPackage;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;
import com.SE.Vibe.Coding_Base.simulation.run.RunException.Reason;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineState;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

/** The lifecycle of runs, with a clock that only the test moves. */
class RunServiceTest {

	private static final Instant NOW = Instant.parse("2026-05-06T07:08:09Z");

	/** Ticks only when a test asks, retries after 2 s of the test's clock. */
	private static final RunService.Settings SETTINGS = new RunService.Settings(Duration.ofHours(1),
			Duration.ofSeconds(2), 3, Duration.ofMillis(10));

	private final AtomicLong nanos = new AtomicLong(123_456_789_000L);
	private final Database database = Runs.memoryDatabase();
	private final RunStore store = spy(new RunStore(database));
	private final RunService runs = service(store, SETTINGS);

	private RunService service(RunStore runStore, RunService.Settings settings) {
		RunService service = new RunService(runStore, new Random(5), nanos::get, Clock.fixed(NOW, ZoneOffset.UTC),
				settings);
		service.start();
		return service;
	}

	@AfterEach
	void stopAndClose() {
		runs.stop();
		database.close();
	}

	private void pass(double seconds) {
		nanos.addAndGet(Math.round(seconds * 1e9));
	}

	private void passAndTick(double seconds) {
		pass(seconds);
		runs.tick();
	}

	/** AC-3 at speed 20: 10 simulated minutes in 30 s. */
	private long startAc3() {
		return runs.start(Runs.parameters(10, 20, "3.0"));
	}

	private static Reason reasonOf(Runnable request) {
		return assertThrows(RunException.class, request::run).reason();
	}

	/** Lets the database refuse a write, and take it again. */
	private void refuseWrites(String table, boolean refuse) {
		String statement = refuse ? "ALTER TABLE " + table + " ADD CONSTRAINT refused CHECK (1 = 0) NOCHECK"
				: "ALTER TABLE " + table + " DROP CONSTRAINT refused";
		try (Connection connection = database.getConnection();
				PreparedStatement change = connection.prepareStatement(statement)) {
			change.execute();
		}
		catch (SQLException ex) {
			throw new AssertionError(ex);
		}
	}

	private Map<String, Object> storedRun(long id) {
		return row(database, "SELECT * FROM simulation_run WHERE id = ?", id);
	}

	// ---- Pace and end ----

	@Test
	void beforeTheFirstRunNothingIsKnownButThatNoneIsRunning() {
		assertEquals(RunStatus.NO_RUN, runs.status());
	}

	@Test
	void simulatedTimeStartsAt0AndRunsAtSTimesRealTime() {
		long id = startAc3();

		RunStatus started = runs.status();
		assertTrue(started.running());
		assertEquals(id, started.runId());
		assertEquals(0.0, started.elapsedSimulatedSeconds());
		assertEquals(600, started.totalSimulatedSeconds());
		assertEquals(20, started.parameters().speedMultiplier());
		assertEquals(4, started.expectedPackages());
		assertEquals(1, started.generatedPackages());

		passAndTick(15);

		RunStatus halfWay = runs.status();
		assertEquals(300.0, halfWay.elapsedSimulatedSeconds());
		assertEquals(50.0, halfWay.percentageDone());
		assertEquals(2, halfWay.generatedPackages());
		assertEquals(1, halfWay.completedPackages());
		assertEquals(0, halfWay.overheatingEvents());
	}

	@Test
	void theStatusTellsOfEachSimulatedMachineInProcessOrder() {
		assertNull(runs.status().machines(), "no run");
		// At speed 20, 2.5 s are 50 simulated seconds: package 0 has reached the multi-processing station.
		runs.start(Runs.parameters(10, 20, "3.0"));

		List<SimulatedMachine> atStart = runs.status().machines();
		assertEquals(Arrays.stream(Machine.values()).map(Machine::machineName).toList(),
				atStart.stream().map(SimulatedMachine::machineName).toList());
		assertEquals(List.of("Running", "P1", "WaitingIncoming", "Idle", "WaitingIncoming", "NotReadyToReceive"),
				atStart.stream().map(SimulatedMachine::stateName).toList());
		assertEquals(MachineState.RUNNING, atStart.get(0).state());
		assertEquals(0, atStart.get(0).heldPackage().id());
		assertNotNull(atStart.get(0).heldPackage().colour());
		assertEquals(0, atStart.get(0).heatLevel(), "creation does not heat");
		atStart.stream().skip(1).forEach(machine -> {
			assertEquals(MachineState.IDLE, machine.state(), machine.machineName());
			assertNull(machine.heldPackage(), machine.machineName());
		});

		passAndTick(2.5);

		List<SimulatedMachine> later = runs.status().machines();
		SimulatedMachine multiProcessing = later.get(Machine.MULTI_PROCESSING_01.ordinal());
		assertEquals(atStart.get(0).heldPackage(), multiProcessing.heldPackage());
		// It waits until the gripper that brought the package has moved away, at 52.28 s.
		assertEquals(MachineState.IDLE, multiProcessing.state());
		assertEquals("WaitingGripper", multiProcessing.stateName());
		assertEquals(1, multiProcessing.heatLevel());
		assertEquals(5.0, multiProcessing.overloadPercentage(), "1 of the threshold of 20");
		assertEquals(0, multiProcessing.overheatingCounter());
		assertEquals(1, later.stream().filter(machine -> machine.heldPackage() != null).count());

		passAndTick(0.5);

		List<SimulatedMachine> atSixty = runs.status().machines();
		assertEquals(MachineState.RUNNING, atSixty.get(Machine.MULTI_PROCESSING_01.ordinal()).state());
		assertEquals("Running", atSixty.get(Machine.MULTI_PROCESSING_01.ordinal()).stateName());

		runs.stopRun();
		assertEquals(atSixty, runs.status().machines(), "at its end");
	}

	/** The tracking of each active status, collected as the broadcaster would. */
	private List<RunTracking> collectTracking() {
		List<RunTracking> heard = new ArrayList<>();
		runs.addListener(new RunListener() {

			@Override
			public void runStatus(RunStatus status) {
			}

			@Override
			public void runTracking(RunTracking tracking) {
				heard.add(tracking);
			}
		});
		return heard;
	}

	@Test
	void aPackageIsTrackedAlongTheWholePathWithBothVisitsOfVacuumGripper01() {
		List<RunTracking> heard = collectTracking();
		// One package: g = 5 and T = 5 min, as in AC-2. It is completed at 173.28 s.
		runs.start(Runs.parameters(5, 1, "5.0"));
		assertEquals(1, heard.size());
		assertNull(heard.get(0).averageLeadTimeSeconds(), "no completion yet");

		for (int tick = 0; tick < 1_800; tick++) {
			passAndTick(0.1);
		}

		List<String> places = new ArrayList<>();
		for (RunTracking tracking : heard) {
			RunTracking.TrackedPackage first = tracking.packages().get(0);
			assertEquals(0, first.id());
			String place = first.machine() + " " + Math.round(first.progressPercent() * 100) / 100.0;
			if (places.isEmpty() || !places.get(places.size() - 1).equals(place)) {
				places.add(place);
			}
		}
		assertEquals(List.of("SortingLine01 0.0", "VacuumGripper02 14.29", "ConveyorBelt01 28.57",
				"VacuumGripper01 42.86", "MultiProcessing01 57.14", "VacuumGripper01 71.43", "HighBay01 85.71",
				"completed 100.0"), places);
		RunTracking last = heard.get(heard.size() - 1);
		assertEquals(173.28, last.averageLeadTimeSeconds(), 0.01);
		assertEquals(12.0, last.realThroughput(), "one package in 5 min");
		assertEquals(1, last.packagesPerColour().values().stream().mapToInt(Integer::intValue).sum());
	}

	@Test
	void trackingListsTheLatest100PackagesAndCountsAllOfThem() {
		List<RunTracking> heard = collectTracking();
		RunParameters parameters = Runs.parameters(600, 500, "1.0");
		runs.start(parameters);
		SimulationEngine twin = new SimulationEngine(parameters.engineParameters(), new Random(5));

		// 60 s at speed 500 are 30,000 simulated seconds of the 36,000.
		for (int step = 1; step <= 60; step++) {
			passAndTick(1);
		}
		twin.advanceTo(30_000L * SimulationEngine.MICROS_PER_SECOND);

		RunTracking tracking = heard.get(heard.size() - 1);
		RunResults expected = twin.results();
		int generated = expected.generatedPackages();
		assertTrue(generated > 150, "only " + generated + " packages");
		assertEquals(100, tracking.packages().size());
		assertEquals(IntStream.range(generated - 100, generated).boxed().toList(),
				tracking.packages().stream().map(RunTracking.TrackedPackage::id).toList());
		assertEquals(generated,
				tracking.packagesPerColour().values().stream().mapToInt(Integer::intValue).sum());
		assertEquals(expected.packagesPerColour(), tracking.packagesPerColour());
		assertEquals(generated * 60.0 / 600, tracking.realThroughput());
		// The mean over every completed package, not only the listed ones.
		double mean = twin.packages().stream().filter(SimulatedPackage::completed)
				.mapToLong(one -> one.completedAtMicros() - one.createdAtMicros()).average().orElseThrow()
				/ SimulationEngine.MICROS_PER_SECOND;
		assertEquals(mean, tracking.averageLeadTimeSeconds(), 1e-6);
		assertTrue(expected.completedPackages() > 100, "the mean would not differ");
		assertEquals(twin.latestPackages(100).stream().map(RunTracking.TrackedPackage::of).toList(),
				tracking.packages());
		assertTrue(heard.stream().allMatch(one -> one.packages().size() <= 100));
	}

	@Test
	void thereIsNoTrackingOfAnEndedRun() {
		List<RunTracking> heard = collectTracking();
		runs.start(Runs.parameters(10, 20, "3.0"));
		passAndTick(1);
		int before = heard.size();

		runs.stopRun();

		// The status "ending, not yet stored" is still an active one; the end itself has no tracking.
		assertEquals(before + 1, heard.size());
		passAndTick(10);
		assertEquals(before + 1, heard.size());
	}

	@Test
	void theStatusIsThatOfTheEngineAtTheSameTime() {
		// Fast machines and many packages: the grippers overheat within a day of simulated time.
		RunParameters parameters = Runs.parameters(1440, 500, "1.0");
		runs.start(parameters);
		SimulationEngine twin = new SimulationEngine(parameters.engineParameters(), new Random(5));

		for (int step = 1; step <= 40; step++) {
			passAndTick(4);
			twin.advanceTo(step * 2000L * SimulationEngine.MICROS_PER_SECOND);

			assertEquals(twin.machines().stream().map(SimulatedMachine::of).toList(), runs.status().machines(),
					"after " + step * 4 + " s");
		}
		assertTrue(runs.status().machines().stream().anyMatch(machine -> machine.overheatingCounter() > 0));
	}

	@Test
	void aRunIsKnownAsStartedHereBeforeItsRowCanBeReadAndAlsoAfterItsEnd() throws SQLException {
		List<String> atTheCommit = new ArrayList<>();
		doAnswer(call -> {
			LongConsumer idGiven = call.getArgument(2);
			LongConsumer watched = id -> {
				idGiven.accept(id);
				// On another connection, the row is not there yet.
				atTheCommit.add(runs.startedHere(id) + " " + count(database, "simulation_run"));
			};
			return new RunStore(database).insertStarted(call.getArgument(0), call.getArgument(1), watched);
		}).when(store).insertStarted(any(), any(), any());

		long id = startAc3();

		assertEquals(List.of("true 0"), atTheCommit);
		assertTrue(runs.startedHere(id));
		runs.stopRun();
		assertTrue(runs.startedHere(id));
		assertFalse(runs.startedHere(id + 1));
	}

	@Test
	void aRunWhoseStartFailsAfterItsIdWasGivenIsNotStartedHere() throws SQLException {
		AtomicLong given = new AtomicLong();
		doAnswer(call -> {
			LongConsumer idGiven = call.getArgument(2);
			new RunStore(database).insertStarted(call.getArgument(0), call.getArgument(1), id -> {
				given.set(id);
				idGiven.accept(id);
			});
			// As when the commit got through but could not be forced to disk.
			throw new SQLException("not on disk");
		}).when(store).insertStarted(any(), any(), any());

		assertEquals(Reason.NOT_STORED, reasonOf(this::startAc3));

		assertTrue(given.get() > 0);
		assertFalse(runs.startedHere(given.get()));
	}

	@Test
	void unevenStepsDoNotAddUp() {
		startAc3();
		Random steps = new Random(9);
		double passed = 0;
		while (passed < 14.5) {
			double step = steps.nextDouble() * 0.4;
			passed += step;
			passAndTick(step);
		}

		passAndTick(15 - passed);

		assertEquals(300.0, runs.status().elapsedSimulatedSeconds(), 1e-4);
	}

	@Test
	void theRunEndsByItselfAtTAndIsThenStored() {
		long id = startAc3();

		passAndTick(29.9);
		assertTrue(runs.status().running());
		assertNull(storedRun(id).get("time_ended"));
		passAndTick(1.1);

		RunStatus ended = runs.status();
		assertFalse(ended.running());
		assertEquals(id, ended.runId());
		assertEquals(600.0, ended.elapsedSimulatedSeconds());
		assertEquals(100.0, ended.percentageDone());
		assertEquals(4, ended.generatedPackages());
		assertEquals(3, ended.completedPackages());
		assertNotNull(storedRun(id).get("time_ended"));
		// The real duration, up to the step that saw the end.
		assertEquals(31_000L, storedRun(id).get("duration_ms"));
		assertEquals(4, count(database, "run_package"));
		assertEquals(6, count(database, "machine_result"));
		// A later step changes nothing.
		passAndTick(100);
		assertEquals(ended, runs.status());
		assertEquals(31_000L, storedRun(id).get("duration_ms"));
	}

	/** A clock that jumps by years, as after a suspended host, must not overflow. */
	@Test
	void afterAVeryLongPauseTheRunIsAtTAndNoFurther() {
		runs.start(Runs.parameters(10, 500, "3.0"));

		nanos.addAndGet(Long.MAX_VALUE / 4);
		runs.tick();

		assertEquals(600.0, runs.status().elapsedSimulatedSeconds());
		assertFalse(runs.status().running());
	}

	@Test
	void theTicksAdvanceTheRunOnTheirOwn() {
		RunService ticking = new RunService(store, new Random(), System::nanoTime, Clock.systemUTC(),
				new RunService.Settings(Duration.ofMillis(20), Duration.ofSeconds(2), 3, Duration.ofMillis(10)));
		ticking.start();
		try {
			// One simulated minute at speed 500: an eighth of a second.
			ticking.start(Runs.parameters(1, 500, "1.0"));

			await("the run to end by itself", () -> !ticking.status().running());

			assertEquals(60.0, ticking.status().elapsedSimulatedSeconds());
		}
		finally {
			ticking.stop();
		}
	}

	// ---- Stopping ----

	/** SRS AC-7: the AC-3 parameters, stopped at exactly 5.00 simulated minutes. */
	@Test
	void ac7() {
		long id = startAc3();
		pass(15);

		// Without a tick before it: stopping first brings the run up to now.
		long stopped = runs.stopRun();

		assertEquals(id, stopped);
		RunStatus status = runs.status();
		assertFalse(status.running(), "no longer flagged as running");
		assertEquals(300.0, status.elapsedSimulatedSeconds());
		assertEquals(2, status.generatedPackages());
		assertEquals(1, status.completedPackages());
		double energy = (Double) storedRun(id).get("total_energy_wh");
		assertEquals(20.26, energy, 20.26 * 0.05);
		assertEquals(15_000L, storedRun(id).get("duration_ms"));
		assertEquals(2, count(database, "run_package"));
		assertEquals(1L, row(database, "SELECT COUNT(completed_at_micros) AS n FROM run_package").get("n"));
	}

	@Test
	void thereIsNothingToStopWithoutAnActiveRun() {
		assertEquals(Reason.NO_ACTIVE_RUN, reasonOf(runs::stopRun));
		startAc3();
		runs.stopRun();

		assertEquals(Reason.NO_ACTIVE_RUN, reasonOf(runs::stopRun));
	}

	@Test
	void aNewRunCanStartOnceTheLastHasEnded() {
		long first = startAc3();
		pass(3);
		runs.stopRun();

		long second = startAc3();

		assertTrue(second > first);
		assertEquals(second, runs.status().runId());
		assertEquals(0.0, runs.status().elapsedSimulatedSeconds());
	}

	// ---- One run at a time ----

	@Test
	void aSecondStartIsRefusedAndLeavesTheActiveRunAlone() {
		long id = startAc3();
		passAndTick(5);
		RunStatus before = runs.status();

		RunException refused = assertThrows(RunException.class, () -> runs.start(Runs.parameters(1, 1, "1.0")));

		assertEquals(Reason.RUN_ACTIVE, refused.reason());
		assertTrue(refused.getMessage().contains("Run " + id), refused.getMessage());
		assertEquals(before, runs.status());
		assertEquals(1, count(database, "simulation_run"));
	}

	@Test
	void ofManyStartsAtOnceExactlyOneSucceeds() throws Exception {
		int requests = 24;
		ExecutorService callers = Executors.newFixedThreadPool(requests);
		try {
			for (int round = 0; round < 10; round++) {
				CountDownLatch together = new CountDownLatch(1);
				List<Future<Boolean>> answers = new ArrayList<>();
				for (int i = 0; i < requests; i++) {
					answers.add(callers.submit(() -> {
						together.await();
						try {
							startAc3();
							return true;
						}
						catch (RunException ex) {
							assertEquals(Reason.RUN_ACTIVE, ex.reason());
							return false;
						}
					}));
				}
				together.countDown();
				int started = 0;
				for (Future<Boolean> answer : answers) {
					started += answer.get(20, TimeUnit.SECONDS) ? 1 : 0;
				}
				assertEquals(1, started, "round " + round);
				assertEquals(round + 1, count(database, "simulation_run"));
				runs.stopRun();
			}
		}
		finally {
			callers.shutdownNow();
		}
	}

	// ---- A database that fails ----

	@Test
	void aRunThatCannotBeStoredAtItsStartIsNotStartedAndLeavesNothing() {
		// The run's own row is written first, then this one is refused.
		refuseWrites("simulation_parameters", true);

		assertEquals(Reason.NOT_STORED, reasonOf(this::startAc3));

		assertEquals(RunStatus.NO_RUN, runs.status());
		assertEquals(0, count(database, "simulation_run"));
		refuseWrites("simulation_parameters", false);
		startAc3();
		assertTrue(runs.status().running());
	}

	@Test
	void aRunWhoseEndCannotBeStoredStaysRunningAndIsStoredLater() {
		long id = startAc3();
		refuseWrites("machine_result", true);

		passAndTick(31);

		assertTrue(runs.status().running(), "still flagged as running");
		assertEquals(600.0, runs.status().elapsedSimulatedSeconds());
		assertNull(storedRun(id).get("time_ended"), "nothing of the end is stored");
		assertEquals(Reason.RUN_ACTIVE, reasonOf(this::startAc3));
		RunException stop = assertThrows(RunException.class, runs::stopRun);
		assertEquals(Reason.NOT_STORED, stop.reason());
		assertTrue(stop.getMessage().contains("tried again"), stop.getMessage());

		refuseWrites("machine_result", false);
		passAndTick(1.9);
		assertTrue(runs.status().running(), "not yet time to try again");
		passAndTick(0.2);

		assertFalse(runs.status().running());
		assertNotNull(storedRun(id).get("time_ended"));
		// What is stored is the end as it was, not the time at which storing succeeded.
		assertEquals(31_000L, storedRun(id).get("duration_ms"));
		assertEquals(4, count(database, "run_package"));
		startAc3();
	}

	@Test
	void theStatusIsReadAndASecondStartRefusedWhileARunIsBeingStored() throws Exception {
		CountDownLatch writing = new CountDownLatch(1);
		CountDownLatch release = new CountDownLatch(1);
		doAnswer(call -> {
			writing.countDown();
			assertTrue(release.await(20, TimeUnit.SECONDS));
			return call.callRealMethod();
		}).when(store).complete(anyLong(), any(), anyLong(), any(), any());
		startAc3();
		pass(31);
		CompletableFuture<Void> step = CompletableFuture.runAsync(runs::tick);
		try {
			assertTrue(writing.await(20, TimeUnit.SECONDS));

			assertTimeoutPreemptively(Duration.ofSeconds(2), () -> {
				assertTrue(runs.status().running());
				assertEquals(600.0, runs.status().elapsedSimulatedSeconds());
				assertEquals(Reason.RUN_ACTIVE, reasonOf(this::startAc3));
			});
		}
		finally {
			release.countDown();
		}
		step.get(20, TimeUnit.SECONDS);
		assertFalse(runs.status().running());
	}

	// ---- Shutdown ----

	@Test
	void aShutdownEndsAndStoresTheActiveRunAndStartsNoFurtherOne() {
		long id = startAc3();
		pass(15);

		runs.stop();

		assertFalse(runs.status().running());
		assertEquals(300.0, runs.status().elapsedSimulatedSeconds());
		assertNotNull(storedRun(id).get("time_ended"));
		assertEquals(2, count(database, "run_package"));
		assertEquals(Reason.SHUTTING_DOWN, reasonOf(this::startAc3));
		assertEquals(1, count(database, "simulation_run"));
	}

	@Test
	void aShutdownTriesAFewTimesAndThenLeavesTheRunAsInterrupted() throws Exception {
		AtomicInteger attempts = new AtomicInteger();
		doAnswer(call -> {
			attempts.incrementAndGet();
			throw new SQLException("disk full");
		}).when(store).complete(anyLong(), any(), anyLong(), any(), any());
		long id = startAc3();
		pass(15);

		assertTimeoutPreemptively(Duration.ofSeconds(10), () -> runs.stop());

		assertEquals(3, attempts.get());
		assertNull(storedRun(id).get("time_ended"));
		assertEquals(1, count(database, "simulation_parameters"));
	}

	@Test
	void aShutdownSucceedsIfALaterAttemptDoes() throws Exception {
		AtomicInteger attempts = new AtomicInteger();
		doAnswer(call -> {
			if (attempts.incrementAndGet() < 3) {
				throw new SQLException("busy");
			}
			return call.callRealMethod();
		}).when(store).complete(anyLong(), any(), anyLong(), any(), any());
		long id = startAc3();

		runs.stop();

		assertNotNull(storedRun(id).get("time_ended"));
	}

	// ---- Those who watch ----

	@Test
	void aListenerHearsEveryStatusInOrderAndTheEndOnlyOnceItIsStored() {
		List<RunStatus> heard = new ArrayList<>();
		List<Boolean> storedWhenHeard = new ArrayList<>();
		runs.addListener(status -> {
			heard.add(status);
			storedWhenHeard.add(storedRun(status.runId()).get("time_ended") != null);
		});
		long id = startAc3();
		passAndTick(5);
		passAndTick(5);
		refuseWrites("machine_result", true);
		passAndTick(21);

		// Ended but not stored: still running to the listener.
		assertTrue(heard.stream().allMatch(RunStatus::running), heard.toString());
		refuseWrites("machine_result", false);
		passAndTick(3);

		assertEquals(List.of(0.0, 100.0, 200.0, 600.0, 600.0),
				heard.stream().map(RunStatus::elapsedSimulatedSeconds).toList());
		assertEquals(List.of(true, true, true, true, false), heard.stream().map(RunStatus::running).toList());
		assertEquals(List.of(false, false, false, false, true), storedWhenHeard);
		assertTrue(heard.stream().allMatch(status -> status.runId() == id));
		assertEquals(runs.status(), heard.get(heard.size() - 1));
	}

	@Test
	void aFailingListenerChangesNothingForTheRunOrForOtherListeners() {
		AtomicInteger heard = new AtomicInteger();
		runs.addListener(status -> {
			throw new IllegalStateException("cannot listen");
		});
		runs.addListener(status -> heard.incrementAndGet());
		long id = startAc3();

		passAndTick(31);

		assertFalse(runs.status().running());
		assertNotNull(storedRun(id).get("time_ended"));
		// At the start, at the end while it is being stored, and once it is stored.
		assertEquals(3, heard.get());
	}

	// ---- Speed ----

	/** SRS AC-8 and PER-3: the AC-5 parameters at speed 10 and at speed 500. */
	@Test
	void ac8() {
		double[] slow = ac5At(10);
		double[] fast = ac5At(500);

		assertEquals(slow[0], fast[0], 0.05 * slow[0], "generated packages");
		assertEquals(slow[1], fast[1], 0.05 * slow[1], "total energy");
		// In fact they are equal: only the colours depend on chance, and no step changes the model.
		assertEquals(slow[0], fast[0]);
		assertEquals(slow[1], fast[1]);
		assertEquals(86, slow[0], 86 * 0.05);
		assertEquals(731.10, slow[1], 731.10 * 0.05);
		assertEquals(2, rows(database, "SELECT id FROM simulation_run WHERE time_ended IS NOT NULL").size());
	}

	/** Generated packages and total energy of the stored run, advanced in uneven steps to its end. */
	private double[] ac5At(int speed) {
		long id = runs.start(Runs.parameters(150, speed, "1.0"));
		Random steps = new Random(speed);
		double realSeconds = 150 * 60.0 / speed;
		int ticks = 0;
		while (runs.status().running()) {
			passAndTick(steps.nextDouble() * realSeconds / 40);
			assertTrue(++ticks < 1_000);
		}
		Map<String, Object> run = storedRun(id);
		return new double[] { (Integer) run.get("generated_packages"), (Double) run.get("total_energy_wh") };
	}
}
