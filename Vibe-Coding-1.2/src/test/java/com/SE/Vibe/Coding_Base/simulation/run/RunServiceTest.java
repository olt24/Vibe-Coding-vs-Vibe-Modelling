package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.simulation.run.StoredRuns.count;
import static com.SE.Vibe.Coding_Base.simulation.run.StoredRuns.parameters;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.sql.SQLException;
import java.time.Duration;
import java.time.Instant;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.Random;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.CyclicBarrier;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicReference;
import java.util.function.LongConsumer;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.engine.PackageView;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.twin.TwinState;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.slf4j.LoggerFactory;

/** The life of a run, paced by a clock the test moves, with a real store behind it. */
@Timeout(60)
class RunServiceTest {

	/** A tick period that never passes: the test makes every tick itself. */
	private static final Duration NEVER = Duration.ofDays(1);

	private final FakeRunClock clock = new FakeRunClock();
	private final Database database = StoredRuns.memory();
	private final ControlledRepository repository = new ControlledRepository(new RunStore(database));
	private final RunService service = service(NEVER, clock);
	private final ExecutorService others = Executors.newCachedThreadPool();

	@AfterEach
	void close() {
		repository.holdFinish.countDown();
		service.close();
		others.shutdownNow();
		database.close();
	}

	private RunService service(Duration tick, RunClock runClock) {
		return new RunService(repository, runClock, new Random(1), tick, LoggerFactory.getLogger(RunService.class));
	}

	// ---- Acceptance criteria --------------------------------------------------

	@Test
	void ac7ARunStoppedAtExactlyFiveSimulatedMinutes() throws Exception {
		long id = service.start(parameters(10, 20, "3.0"));
		// 15 s of real time at s = 20, in the ticks of a real run.
		for (int i = 0; i < 150; i++) {
			clock.advance(Duration.ofMillis(100));
			service.tickNow();
		}
		assertEquals(300.0, service.status().elapsedSimulatedSeconds());
		assertTrue(service.status().running());

		assertEquals(id, service.stop());

		assertEquals(RunStatus.idle(), service.status());
		Map<String, Object> run = StoredRuns.run(database, id);
		long generated = (Integer) run.get("generated_packages");
		long completed = count(database,
				"SELECT COUNT(*) FROM run_package WHERE run_id = ? AND completed_at_micros IS NOT NULL", id);
		double energy = (Double) run.get("total_energy");
		System.out.printf(Locale.ROOT, "AC-7 generated %d, completed %d, energy %.4f Wh%n", generated, completed,
				energy);
		assertEquals(2, generated);
		assertEquals(1, completed);
		assertEquals(20.26, energy, 0.05 * 20.26);
		assertEquals(15_000L, run.get("duration_ms"), "real time, not simulated");
		assertEquals(Instant.parse("2026-11-27T10:00:15Z"), ((OffsetDateTime) run.get("time_ended")).toInstant());
	}

	@Test
	void ac8TheSameRunAtSpeeds10And500() throws Exception {
		long slow = runInTicks(parameters(150, 10, "1.0"));
		long fast = runInTicks(parameters(150, 500, "1.0"));

		Map<String, Object> at10 = StoredRuns.run(database, slow);
		Map<String, Object> at500 = StoredRuns.run(database, fast);
		int generated10 = (Integer) at10.get("generated_packages");
		int generated500 = (Integer) at500.get("generated_packages");
		double energy10 = (Double) at10.get("total_energy");
		double energy500 = (Double) at500.get("total_energy");
		System.out.printf(Locale.ROOT, "AC-8 s=10: %d packages, %.4f Wh in %d ms; s=500: %d packages, %.4f Wh in"
				+ " %d ms%n", generated10, energy10, at10.get("duration_ms"), generated500, energy500,
				at500.get("duration_ms"));
		assertEquals(generated10, generated500, 0.05 * generated10);
		assertEquals(energy10, energy500, 0.05 * energy10);
		// Really paced differently: fifteen real minutes against eighteen seconds.
		assertEquals(900_000L, at10.get("duration_ms"));
		assertEquals(18_000L, at500.get("duration_ms"));
	}

	/** Makes a whole run, tick by tick of 100 ms, and returns its ID. */
	private long runInTicks(RunParameters runParameters) {
		long id = service.start(runParameters);
		int ticks = 0;
		while (service.status().running()) {
			clock.advance(Duration.ofMillis(100));
			service.tickNow();
			assertTrue(++ticks <= 10_000, "the run does not end");
		}
		assertEquals(runParameters.durationMinutes() * 60 * 10 / runParameters.speedMultiplier(), ticks);
		return id;
	}

	// ---- Pace and end -----------------------------------------------------------

	@Test
	void simulatedTimeIsSTimesTheRealTimeAlsoAfterLateTicks() {
		service.start(parameters(600, 20, "1.0"));
		assertEquals(0.0, service.status().elapsedSimulatedSeconds());

		clock.advance(Duration.ofMillis(7_300));
		service.tickNow();
		assertEquals(146.0, service.status().elapsedSimulatedSeconds());
		clock.advance(Duration.ofNanos(51));
		service.tickNow();
		assertEquals(146.000001, service.status().elapsedSimulatedSeconds(), "20 x 51 ns, to the microsecond");

		RunStatus status = service.status();
		assertEquals(36_000, status.totalSimulatedSeconds());
		assertEquals(100 * 146.000001 / 36_000, status.percentage(), 1e-9);
		assertEquals(600, status.expectedPackages());
		assertTrue(status.generatedPackages() >= 2);
		assertEquals(parameters(600, 20, "1.0"), status.parameters());
	}

	@Test
	void aRunEndsByItselfWhenSimulatedTimeReachesT() throws Exception {
		long id = service.start(parameters(5, 100, "5.0"));
		clock.advance(Duration.ofMillis(2_999));
		service.tickNow();
		assertTrue(service.status().running());

		// Long after the end: simulated time stops at T.
		clock.advance(Duration.ofDays(400));
		service.tickNow();

		assertEquals(RunStatus.idle(), service.status());
		Map<String, Object> run = StoredRuns.run(database, id);
		assertEquals(1, run.get("generated_packages"));
		assertEquals(5, ((String) run.get("minute_energy")).split(",").length, "one entry for each of the 5 minutes");
		assertEquals(16.878933333333332, (Double) run.get("total_energy"), 0.05 * 16.88);
		assertRefused(RunRefusedException.Reason.NOT_RUNNING, service::stop);
	}

	@Test
	void withARealClockARunAtSpeed500EndsByItself() throws Exception {
		try (RunService real = service(Duration.ofMillis(100), RunClock.system())) {
			long begin = System.nanoTime();
			long id = real.start(parameters(5, 500, "5.0"));
			while (real.status().running()) {
				assertTrue(System.nanoTime() - begin < Duration.ofSeconds(10).toNanos(), "never ends");
				Thread.sleep(10);
			}
			double seconds = (System.nanoTime() - begin) / 1e9;

			// 300 simulated seconds at s = 500 are 0.6 s.
			assertTrue(seconds >= 0.6 && seconds < 2, seconds + " s");
			long duration = (Long) StoredRuns.run(database, id).get("duration_ms");
			assertTrue(duration >= 600 && duration < 900, duration + " ms");
		}
	}

	@Test
	void aStopDoesNotLetHappenWhatIsDueExactlyThen() throws Exception {
		long id = service.start(parameters(10, 1, "5.0"));
		// The first package is completed at exactly 173.28 s.
		clock.advance(Duration.ofMillis(173_280));

		service.stop();

		assertEquals(0, count(database,
				"SELECT COUNT(*) FROM run_package WHERE run_id = ? AND completed_at_micros IS NOT NULL", id));
	}

	// ---- One run at a time --------------------------------------------------------

	@Test
	void anotherStartIsRefusedWhileARunIsActiveAndTheRunGoesOn() throws Exception {
		long id = service.start(parameters(10, 1, "3.0"));

		assertRefused(RunRefusedException.Reason.ALREADY_RUNNING, () -> service.start(parameters(5, 1, "1.0")));

		assertEquals(id, service.status().runId());
		assertEquals(1, count(database, "SELECT COUNT(*) FROM simulation_run"));
	}

	@Test
	void ofManySimultaneousStartsExactlyOneSucceeds() throws Exception {
		for (int round = 0; round < 20; round++) {
			CyclicBarrier together = new CyclicBarrier(8);
			AtomicInteger started = new AtomicInteger();
			AtomicInteger refused = new AtomicInteger();
			List<Future<?>> starts = new ArrayList<>();
			for (int i = 0; i < 8; i++) {
				starts.add(others.submit(() -> {
					together.await();
					try {
						service.start(parameters(10, 1, "3.0"));
						started.incrementAndGet();
					}
					catch (RunRefusedException e) {
						assertEquals(RunRefusedException.Reason.ALREADY_RUNNING, e.reason());
						refused.incrementAndGet();
					}
					return null;
				}));
			}
			for (Future<?> start : starts) {
				start.get(10, TimeUnit.SECONDS);
			}

			assertEquals(List.of(1, 7), List.of(started.get(), refused.get()), "round " + round);
			assertEquals(round + 1, count(database, "SELECT COUNT(*) FROM simulation_run"));
			service.stop();
		}
	}

	@Test
	void whileTheEndIsBeingStoredTheRunIsStillRunningAndAStartIsRefusedAtOnce() throws Exception {
		long id = service.start(parameters(10, 1, "3.0"));
		repository.holdNextFinish();
		Future<Long> stop = others.submit(service::stop);
		assertTrue(repository.finishing.await(10, TimeUnit.SECONDS));

		long begin = System.nanoTime();
		assertRefused(RunRefusedException.Reason.ALREADY_RUNNING, () -> service.start(parameters(5, 1, "1.0")));
		RunStatus status = service.status();

		assertTrue(System.nanoTime() - begin < Duration.ofSeconds(1).toNanos(), "neither waited for the storing");
		assertTrue(status.running(), "running until the results are stored");
		assertEquals(id, status.runId());
		assertFalse(stop.isDone());

		repository.holdFinish.countDown();
		assertEquals(id, stop.get(10, TimeUnit.SECONDS));
		assertEquals(RunStatus.idle(), service.status());
		assertTrue(service.start(parameters(5, 1, "1.0")) > id);
	}

	@Test
	void aStopWithoutARunIsRefused() {
		assertRefused(RunRefusedException.Reason.NOT_RUNNING, service::stop);
	}

	// ---- Failures -------------------------------------------------------------------

	@Test
	void aRunThatCannotBeStoredIsNotStarted() throws Exception {
		repository.failCreate.set(true);

		assertRefused(RunRefusedException.Reason.NOT_STORED, () -> service.start(parameters(10, 1, "3.0")));

		assertEquals(RunStatus.idle(), service.status());
		repository.failCreate.set(false);
		service.start(parameters(10, 1, "3.0"));
		assertTrue(service.status().running());
	}

	@Test
	void ifTheResultsCannotBeStoredAStopSaysSoAndTheNextRunCanStart() throws Exception {
		long id = service.start(parameters(10, 1, "3.0"));
		repository.failFinish.set(true);

		assertRefused(RunRefusedException.Reason.NOT_STORED, service::stop);

		assertEquals(RunStatus.idle(), service.status());
		assertNull(StoredRuns.run(database, id).get("time_ended"));
		repository.failFinish.set(false);
		assertTrue(service.start(parameters(10, 1, "3.0")) > id);
	}

	@Test
	void ifStoringFailsAtTheEndOfARunThatEndsByItselfItIsGivenUpToo() throws Exception {
		service.start(parameters(1, 1, "1.0"));
		repository.failFinish.set(true);
		clock.advance(Duration.ofMinutes(2));

		service.tickNow();

		assertEquals(RunStatus.idle(), service.status());
		repository.failFinish.set(false);
		service.start(parameters(1, 1, "1.0"));
	}

	// ---- The simulated machines ---------------------------------------------------

	@Test
	void theReportShowsTheMachinesAtTheInstantOfItsStatus() {
		assertEquals(RunReport.idle(), service.report());

		service.start(parameters(10, 1, "5.0"));

		RunReport start = service.report();
		assertEquals(service.status(), start.status());
		assertEquals(List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01",
				"MultiProcessing01", "HighBay01"), start.machines().stream().map(SimulatedMachine::machineName).toList());
		SimulatedMachine sorting = start.machines().get(0);
		assertEquals(TwinState.RUNNING, sorting.state());
		assertEquals("Running", sorting.stateName());
		assertEquals(0, sorting.heldPackage().id());
		assertEquals(new SimulatedMachine("VacuumGripper02", TwinState.IDLE, "P1", null, 0, 0, 0),
				start.machines().get(1));

		// The only package of the first five minutes is completed at 173.28 s.
		clock.advance(Duration.ofMillis(173_279));
		service.tickNow();
		assertEquals(1, held(service.report()).size());
		clock.advance(Duration.ofMillis(2));
		service.tickNow();
		assertEquals(1, service.report().status().completedPackages());
		assertEquals(List.of(), held(service.report()), "a completed package is at no machine");

		service.stop();
		assertEquals(RunReport.idle(), service.report());
	}

	@Test
	void theReportShowsHeatLevelsOverloadAndOverheating() {
		service.start(parameters(60, 1, "1.0"));
		boolean heated = false;
		SimulatedMachine overheated = null;
		// In steps of a simulated second until some machine overheats.
		for (int second = 0; second < 3_600 && overheated == null; second++) {
			clock.advance(Duration.ofSeconds(1));
			service.tickNow();
			for (SimulatedMachine machine : service.report().machines()) {
				assertEquals(machine.heatLevel() * 5.0, machine.overloadPercent(), "of HEAT_THRESHOLD 20");
				heated |= machine.heatLevel() == 7 && machine.overloadPercent() == 35.0;
				if (machine.state() == TwinState.OVERHEATED) {
					overheated = machine;
				}
			}
		}

		assertTrue(heated, "no machine was seen at heat level 7");
		assertNotNull(overheated, "no machine overheated within the hour");
		assertEquals(1, overheated.overheatingCounter());
		assertEquals(0, overheated.heatLevel());
		assertEquals(1, service.status().overheatingEvents());
	}

	private static List<SimulatedMachine.HeldPackage> held(RunReport report) {
		return report.machines().stream().map(SimulatedMachine::heldPackage).filter(Objects::nonNull).toList();
	}

	// ---- The state of a stored run ------------------------------------------------

	@Test
	void aRunIsActiveFromBeforeItIsPublishedUntilItsResultsAreStoredAndEndedThen() throws Exception {
		AtomicReference<String> whenCommitted = new AtomicReference<>();
		repository.afterCreate = id -> whenCommitted.set(service.stateOf(id, false) + " " + service.status().running());

		long id = service.start(parameters(10, 20, "3.0"));

		// Its row was already there, and the status did not show it yet.
		assertEquals("ACTIVE false", whenCommitted.get());
		assertEquals(RunState.ACTIVE, service.stateOf(id, false));
		repository.holdNextFinish();
		Future<Long> stop = others.submit(service::stop);
		assertTrue(repository.finishing.await(10, TimeUnit.SECONDS));
		assertEquals(RunState.ACTIVE, service.stateOf(id, false), "while its results are being stored");
		repository.holdFinish.countDown();
		stop.get(10, TimeUnit.SECONDS);

		assertEquals(RunState.ENDED, service.stateOf(id, true));
		// A reader that read the row just before the results were stored must not call it interrupted.
		assertEquals(RunState.ACTIVE, service.stateOf(id, false));
	}

	@Test
	void aRunLeftByAnEarlierStartIsInterruptedAlsoWhileAnotherRunIsActive() throws Exception {
		long left = repository.create(parameters(10, 1, "3.0"), clock.now());

		try (RunService later = service(NEVER, clock)) {
			assertEquals(RunState.INTERRUPTED, later.stateOf(left, false));
			long now = later.start(parameters(10, 1, "3.0"));
			assertEquals(RunState.INTERRUPTED, later.stateOf(left, false));
			assertEquals(RunState.ACTIVE, later.stateOf(now, false));
		}
	}

	@Test
	void aRunWhoseResultsWereNotStoredIsInterrupted() {
		long stopped = service.start(parameters(10, 1, "3.0"));
		repository.failFinish.set(true);
		assertRefused(RunRefusedException.Reason.NOT_STORED, service::stop);
		long byItself = service.start(parameters(1, 1, "1.0"));
		clock.advance(Duration.ofMinutes(2));
		service.tickNow();
		repository.failFinish.set(false);
		long next = service.start(parameters(10, 1, "3.0"));

		assertEquals(RunState.INTERRUPTED, service.stateOf(stopped, false));
		assertEquals(RunState.INTERRUPTED, service.stateOf(byItself, false));
		assertEquals(RunState.ACTIVE, service.stateOf(next, false));
	}

	// ---- Package tracking ---------------------------------------------------------

	@Test
	void theTrackingShowsTheLatest100PackagesAndFiguresOverAllOfThem() throws Exception {
		assertNull(service.tracking());
		long id = service.start(parameters(600, 500, "1.0"));
		assertEquals(id, service.tracking().runId());
		assertEquals(1, service.tracking().packages().size());
		assertNull(service.tracking().averageLeadTimeSeconds());

		// 36 s of real time at s = 500 are 300 simulated minutes.
		clock.advance(Duration.ofSeconds(36));
		service.tickNow();

		TrackingReport tracking = service.tracking();
		int generated = service.status().generatedPackages();
		assertTrue(generated > 150, "only " + generated);
		assertEquals(100, tracking.packages().size());
		assertEquals(generated - 1, tracking.packages().get(0).id());
		assertEquals(generated - 100, tracking.packages().get(99).id());
		assertEquals(generated, tracking.packagesPerColour().values().stream().mapToInt(Integer::intValue).sum());
		assertEquals(generated * 60.0 / 600, tracking.realThroughput(), 1e-12);

		// Stopped at the same instant, the stored packages give the same figures over all of them.
		service.stop();
		assertNull(service.tracking());
		List<Map<String, Object>> stored = StoredRuns.select(database,
				"SELECT * FROM run_package WHERE run_id = ? ORDER BY package_id", id);
		assertEquals(generated, stored.size());
		double leadTimes = 0;
		int completed = 0;
		int completedBeyondTheList = 0;
		for (Map<String, Object> each : stored) {
			Long completedAt = (Long) each.get("completed_at_micros");
			if (completedAt != null) {
				completed++;
				leadTimes += (completedAt - (Long) each.get("created_at_micros")) / 1e6;
				completedBeyondTheList += (Integer) each.get("package_id") < generated - 100 ? 1 : 0;
			}
		}
		assertTrue(completedBeyondTheList > 0);
		assertEquals(leadTimes / completed, tracking.averageLeadTimeSeconds(), 1e-6);
		for (var colour : tracking.packagesPerColour().entrySet()) {
			assertEquals(stored.stream().filter(each -> each.get("colour").equals(colour.getKey().name())).count(),
					(long) colour.getValue(), colour.getKey().name());
		}
	}

	@Test
	void theTrackingNamesTheMachineAndProgressAtBothVisitsToVacuumGripper01() {
		service.start(parameters(5, 1, "5.0"));
		assertTracked("SortingLine01", 0.0);

		// The only package arrives at VacuumGripper01 at 42.28 s and again at 135.28 s.
		clock.advance(Duration.ofSeconds(43));
		service.tickNow();
		assertTracked("VacuumGripper01", 300.0 / 7);
		clock.advance(Duration.ofSeconds(93));
		service.tickNow();
		assertTracked("VacuumGripper01", 500.0 / 7);
		clock.advance(Duration.ofSeconds(38));
		service.tickNow();
		assertTracked("completed", 100.0);
		assertEquals(173.28, service.tracking().averageLeadTimeSeconds(), 1e-9);
	}

	private void assertTracked(String machine, double percent) {
		TrackingReport.Tracked only = service.tracking().packages().get(0);
		assertEquals(0, only.id());
		assertEquals(machine, only.machine());
		assertEquals(percent, only.progressPercent(), 1e-9);
	}

	// ---- Listeners ------------------------------------------------------------------

	@Test
	void listenersHearOnceOfEveryRunThatIsOverAfterItHasStoppedBeingActive() throws Exception {
		List<String> heard = new ArrayList<>();
		service.addListener((id, stored) -> {
			try {
				heard.add(id + " stored=" + stored + " running=" + service.status().running() + " inDatabase="
						+ count(database, "SELECT COUNT(*) FROM simulation_run WHERE id = ? AND time_ended IS NOT NULL",
								id));
			}
			catch (SQLException e) {
				throw new IllegalStateException(e);
			}
		});

		long byItself = service.start(parameters(1, 1, "1.0"));
		service.tickNow();
		assertEquals(List.of(), heard, "not while the run goes on");
		clock.advance(Duration.ofMinutes(2));
		service.tickNow();
		service.tickNow();
		assertEquals(List.of(byItself + " stored=true running=false inDatabase=1"), heard);

		long stopped = service.start(parameters(10, 1, "3.0"));
		service.stop();
		assertEquals(stopped + " stored=true running=false inDatabase=1", heard.get(1));

		long atShutdown = service.start(parameters(10, 1, "3.0"));
		service.close();
		assertEquals(atShutdown + " stored=true running=false inDatabase=1", heard.get(2));
		assertEquals(3, heard.size());
	}

	@Test
	void listenersHearOfARunWhoseResultsCouldNotBeStored() {
		List<String> heard = new ArrayList<>();
		service.addListener((id, stored) -> heard.add(id + " " + stored));
		repository.failFinish.set(true);

		long stopped = service.start(parameters(10, 1, "3.0"));
		assertRefused(RunRefusedException.Reason.NOT_STORED, service::stop);
		long byItself = service.start(parameters(1, 1, "1.0"));
		clock.advance(Duration.ofMinutes(2));
		service.tickNow();

		assertEquals(List.of(stopped + " false", byItself + " false"), heard);
		repository.failFinish.set(false);
	}

	@Test
	void listenersHearOfARunThatFailedAndOfNoneThatNeverStarted() throws Exception {
		AtomicBoolean broken = new AtomicBoolean();
		RunClock failing = new RunClock() {
			@Override
			public long nanoTime() {
				if (broken.get()) {
					throw new IllegalStateException("no time");
				}
				return clock.nanoTime();
			}

			@Override
			public Instant now() {
				return clock.now();
			}
		};
		List<String> heard = new ArrayList<>();
		try (RunService other = service(NEVER, failing)) {
			other.addListener((id, stored) -> heard.add(id + " " + stored));
			repository.failCreate.set(true);
			assertRefused(RunRefusedException.Reason.NOT_STORED, () -> other.start(parameters(10, 1, "3.0")));
			repository.failCreate.set(false);
			long id = other.start(parameters(10, 1, "3.0"));
			broken.set(true);

			other.tickNow();

			assertEquals(List.of(id + " false"), heard);
			assertEquals(RunStatus.idle(), other.status());
			broken.set(false);
		}
	}

	@Test
	void aListenerThatThrowsKeepsNeitherTheOthersNorTheNextRunFromAnything() {
		List<Long> heard = new ArrayList<>();
		service.addListener((id, stored) -> {
			throw new IllegalStateException("a broken listener");
		});
		service.addListener((id, stored) -> heard.add(id));

		long first = service.start(parameters(10, 1, "3.0"));
		assertEquals(first, service.stop());
		long second = service.start(parameters(1, 1, "1.0"));
		clock.advance(Duration.ofMinutes(2));
		service.tickNow();

		assertEquals(List.of(first, second), heard);
		assertEquals(RunStatus.idle(), service.status());
	}

	// ---- Shutdown -----------------------------------------------------------------

	@Test
	void shuttingDownStopsAndStoresTheActiveRunAndRefusesNewOnes() throws Exception {
		long id = service.start(parameters(10, 20, "3.0"));
		clock.advance(Duration.ofSeconds(15));

		service.close();

		Map<String, Object> run = StoredRuns.run(database, id);
		assertEquals(2, run.get("generated_packages"));
		assertEquals(15_000L, run.get("duration_ms"));
		assertEquals(RunStatus.idle(), service.status());
		assertRefused(RunRefusedException.Reason.SHUTTING_DOWN, () -> service.start(parameters(1, 1, "1.0")));
		assertRefused(RunRefusedException.Reason.SHUTTING_DOWN, service::stop);
		service.close(); // a second time is harmless
		assertEquals(1, count(database, "SELECT COUNT(*) FROM simulation_run"));
	}

	@Test
	void shuttingDownWaitsForALongStoreRatherThanLosingTheResults() throws Exception {
		long id = service.start(parameters(10, 20, "3.0"));
		repository.holdNextFinish();
		Future<?> closing = others.submit(service::close);
		assertTrue(repository.finishing.await(10, TimeUnit.SECONDS));
		Thread.sleep(1_500);
		assertFalse(closing.isDone());

		repository.holdFinish.countDown();
		closing.get(10, TimeUnit.SECONDS);

		assertEquals(1, count(database, "SELECT COUNT(*) FROM simulation_run WHERE id = ? AND time_ended IS NOT NULL",
				id));
	}

	private static void assertRefused(RunRefusedException.Reason reason, org.junit.jupiter.api.function.Executable call) {
		assertEquals(reason, assertThrows(RunRefusedException.class, call).reason());
	}

	/** The real store, which a test can make fail or wait. */
	private static final class ControlledRepository implements RunRepository {

		private final RunRepository store;
		final AtomicBoolean failCreate = new AtomicBoolean();
		final AtomicBoolean failFinish = new AtomicBoolean();
		volatile CountDownLatch holdFinish = new CountDownLatch(0);
		volatile CountDownLatch finishing = new CountDownLatch(1);
		volatile LongConsumer afterCreate = id -> {
		};

		ControlledRepository(RunRepository store) {
			this.store = store;
		}

		void holdNextFinish() {
			holdFinish = new CountDownLatch(1);
			finishing = new CountDownLatch(1);
		}

		@Override
		public long create(RunParameters runParameters, Instant timeCreated) throws SQLException {
			if (failCreate.get()) {
				throw new SQLException("no database");
			}
			long id = store.create(runParameters, timeCreated);
			afterCreate.accept(id);
			return id;
		}

		@Override
		public long newestRunId() throws SQLException {
			return store.newestRunId();
		}

		@Override
		public void finish(long runId, Instant timeEnded, long durationMillis, RunResults results,
				List<PackageView> packages) throws SQLException {
			finishing.countDown();
			try {
				if (!holdFinish.await(30, TimeUnit.SECONDS)) {
					throw new SQLException("held too long");
				}
			}
			catch (InterruptedException e) {
				throw new SQLException(e);
			}
			if (failFinish.get()) {
				throw new SQLException("no database");
			}
			store.finish(runId, timeEnded, durationMillis, results, packages);
		}
	}
}
