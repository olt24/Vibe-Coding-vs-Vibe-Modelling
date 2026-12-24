package com.SE.Vibe.Coding_Base.simulation.run;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.sql.SQLException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicLong;
import java.util.function.BooleanSupplier;
import java.util.stream.IntStream;

import com.SE.Vibe.Coding_Base.ingestion.RecordingLogger;
import com.SE.Vibe.Coding_Base.simulation.engine.PackageView;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.simulation.run.RunRefusedException.Reason;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import org.assertj.core.api.ThrowableAssert.ThrowingCallable;
import org.assertj.core.data.Offset;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

/**
 * The run service with a clock that moves only when a test moves it. The
 * service's own ticks still run, and find the clock where the test left it.
 */
class SimulationServiceTest {

	private static final Instant EPOCH = Instant.parse("2026-11-28T10:00:00Z");

	/** Monotonic nanoseconds from an arbitrary start, as System.nanoTime. */
	private static final class TestClock implements RunClock {

		private static final long START = -123_456_789L;
		private final AtomicLong nanos = new AtomicLong(START);

		void pass(long millis) {
			nanos.addAndGet(millis * 1_000_000);
		}

		@Override
		public long nanoTime() {
			return nanos.get();
		}

		@Override
		public Instant now() {
			return EPOCH.plusNanos(nanos.get() - START);
		}
	}

	/** An end as the store was given it. */
	private record Completion(long runId, Instant timeEnded, long durationMillis, RunResults results,
			List<PackageView> packages) {
	}

	/** Keeps what it is given in memory; it can fail and it can block. */
	private static final class MemoryStore implements RunStore {

		final List<RunParameters> created = new CopyOnWriteArrayList<>();
		final List<Completion> attempts = new CopyOnWriteArrayList<>();
		final List<Completion> completed = new CopyOnWriteArrayList<>();
		final AtomicInteger failingCreates = new AtomicInteger();
		final AtomicInteger failingCompletions = new AtomicInteger();
		volatile CountDownLatch holdCompletion;
		final CountDownLatch completing = new CountDownLatch(1);

		@Override
		public long create(Instant timeCreated, RunParameters parameters) throws SQLException {
			if (failingCreates.getAndDecrement() > 0) {
				throw new SQLException("no database");
			}
			created.add(parameters);
			return created.size();
		}

		@Override
		public void complete(long runId, Instant timeEnded, long durationMillis, RunResults results,
				List<PackageView> packages) throws SQLException {
			Completion completion = new Completion(runId, timeEnded, durationMillis, results, packages);
			attempts.add(completion);
			completing.countDown();
			if (holdCompletion != null) {
				try {
					holdCompletion.await(10, TimeUnit.SECONDS);
				} catch (InterruptedException interrupted) {
					throw new SQLException(interrupted);
				}
			}
			if (failingCompletions.getAndDecrement() > 0) {
				throw new SQLException("disk full");
			}
			completed.add(completion);
		}
	}

	private final TestClock clock = new TestClock();
	private final MemoryStore store = new MemoryStore();
	private final SimulationService service = new SimulationService(store, new Random(1), clock);
	private final ExecutorService callers = Executors.newCachedThreadPool();

	/** AC-3: T = 10 min, s = 20, g = 3. */
	private static final RunParameters AC_3 = Runs.parameters(10, 20, "3.0");

	@BeforeEach
	void startService() {
		service.start();
	}

	@AfterEach
	void stopService() {
		callers.shutdownNow();
		service.stop();
	}

	@Test
	void hasNoValuesBeforeTheFirstRun() {
		assertThat(service.status()).isEqualTo(RunStatus.NONE);
		assertThat(service.status().running()).isFalse();
	}

	@Test
	void startsAtSimulatedTimeZeroOnceTheRunIsStored() {
		long id = service.startRun(AC_3);

		assertThat(id).isEqualTo(1);
		assertThat(store.created).containsExactly(AC_3);
		RunStatus status = service.status();
		assertThat(status.running()).isTrue();
		assertThat(status.runId()).isEqualTo(1);
		assertThat(status.parameters()).isEqualTo(AC_3);
		assertThat(status.elapsedSimulatedSeconds()).isZero();
		assertThat(status.totalSimulatedSeconds()).isEqualTo(600);
		assertThat(status.percentDone()).isZero();
		assertThat(status.expectedPackages()).isEqualTo(4);
		assertThat(status.generatedPackages()).isEqualTo(1);
		assertThat(status.completedPackages()).isZero();
		assertThat(status.overheatingEvents()).isZero();
	}

	@Test
	void advancesAtSTimesRealTimeCountedFromTheStart() {
		service.startRun(AC_3);

		clock.pass(15_000);
		service.tickNow();
		assertThat(service.status().elapsedSimulatedSeconds()).isEqualTo(300);
		assertThat(service.status().percentDone()).isEqualTo(50);

		// Late ticks do not add up: after 21.3 s of real time it is at 426 s.
		clock.pass(6_300);
		service.tickNow();

		assertThat(service.status().elapsedSimulatedSeconds()).isEqualTo(426);
		assertThat(service.status().running()).isTrue();
		assertThat(store.attempts).isEmpty();
	}

	@Test
	void endsByItselfAtTheDurationAndStoresTheRun() {
		long id = service.startRun(AC_3);

		clock.pass(29_999);
		service.tickNow();
		assertThat(service.status().running()).isTrue();
		clock.pass(5_001);
		service.tickNow();

		RunStatus status = service.status();
		assertThat(status.running()).isFalse();
		assertThat(status.runId()).isEqualTo(id);
		assertThat(status.elapsedSimulatedSeconds()).isEqualTo(600);
		assertThat(status.percentDone()).isEqualTo(100);
		assertThat(status.generatedPackages()).isEqualTo(4);
		assertThat(status.completedPackages()).isEqualTo(3);
		assertThat(store.completed).singleElement().satisfies(end -> {
			assertThat(end.runId()).isEqualTo(id);
			// The tick that found the end came 35 s after the start.
			assertThat(end.durationMillis()).isEqualTo(35_000);
			assertThat(end.timeEnded()).isEqualTo(EPOCH.plusSeconds(35));
			assertThat(end.results().generatedPackages()).isEqualTo(4);
			assertThat(end.packages()).hasSize(4);
		});
	}

	/** AC-7: stopped at exactly 5.00 minutes of simulated time, that is, 15 s after the start. */
	@Test
	void ac7StoppedAtExactlyFiveMinutes() {
		service.startRun(AC_3);
		clock.pass(15_000);

		long id = service.stopRun();

		assertThat(service.status().running()).isFalse();
		assertThat(service.status().elapsedSimulatedSeconds()).as("the stop advances to that time first")
				.isEqualTo(300);
		assertThat(service.status().generatedPackages()).isEqualTo(2);
		assertThat(service.status().completedPackages()).isEqualTo(1);
		Completion end = store.completed.get(0);
		assertThat(end.runId()).isEqualTo(id);
		assertThat(end.durationMillis()).isEqualTo(15_000);
		assertThat(end.results().generatedPackages()).isEqualTo(2);
		assertThat(end.results().completedPackages()).isEqualTo(1);
		assertThat(end.results().totalEnergyWh()).isCloseTo(20.26, Offset.offset(20.26 * 0.05));
		assertThat(end.results().expectedPackages()).as("of the configured duration").isEqualTo(4);
		System.out.println("AC-7: total energy " + end.results().totalEnergyWh() + " Wh");
	}

	/** AC-8: the parameters of AC-5 at s = 10 and at s = 500, ticked every 100 ms. */
	@Test
	void ac8ResultsHardlyDependOnTheSpeed() {
		RunResults slow = runToItsEnd(Runs.parameters(150, 10, "1.0"));
		RunResults fast = runToItsEnd(Runs.parameters(150, 500, "1.0"));

		System.out.println("AC-8: s = 10: " + slow.generatedPackages() + " packages, " + slow.totalEnergyWh()
				+ " Wh; s = 500: " + fast.generatedPackages() + " packages, " + fast.totalEnergyWh() + " Wh");
		assertThat((double) fast.generatedPackages()).isCloseTo(slow.generatedPackages(),
				Offset.offset(slow.generatedPackages() * 0.05));
		assertThat(fast.totalEnergyWh()).isCloseTo(slow.totalEnergyWh(), Offset.offset(slow.totalEnergyWh() * 0.05));
		assertThat(store.completed).extracting(Completion::durationMillis).containsExactly(900_000L, 18_000L);
	}

	private RunResults runToItsEnd(RunParameters parameters) {
		service.startRun(parameters);
		while (service.status().running()) {
			clock.pass(100);
			service.tickNow();
		}
		return store.completed.get(store.completed.size() - 1).results();
	}

	@Test
	void refusesAStartWhileARunIsActive() {
		service.startRun(AC_3);

		assertRefused(() -> service.startRun(Runs.parameters(1, 1, "1.0")), Reason.ALREADY_ACTIVE);

		assertThat(store.created).hasSize(1);
		assertThat(service.status().parameters()).isEqualTo(AC_3);
	}

	@Test
	void startsExactlyOneOfManyStartsAtOnce() throws Exception {
		CountDownLatch together = new CountDownLatch(1);
		List<Future<Object>> starts = new ArrayList<>();
		for (int i = 0; i < 20; i++) {
			starts.add(callers.submit(() -> {
				together.await();
				try {
					return service.startRun(AC_3);
				} catch (RunRefusedException refused) {
					return refused.reason();
				}
			}));
		}

		together.countDown();
		List<Object> outcomes = new ArrayList<>();
		for (Future<Object> start : starts) {
			outcomes.add(start.get(10, TimeUnit.SECONDS));
		}

		assertThat(outcomes).filteredOn(outcome -> outcome.equals(1L)).hasSize(1);
		assertThat(outcomes).filteredOn(outcome -> outcome == Reason.ALREADY_ACTIVE).hasSize(19);
		assertThat(store.created).hasSize(1);
	}

	@Test
	void refusesAStopWithoutAnActiveRun() {
		assertRefused(service::stopRun, Reason.NONE_ACTIVE);
		service.startRun(AC_3);
		service.stopRun();

		assertRefused(service::stopRun, Reason.NONE_ACTIVE);
		assertThat(store.completed).hasSize(1);
	}

	@Test
	void startsAgainAfterARunHasEnded() {
		service.startRun(AC_3);
		service.stopRun();

		assertThat(service.startRun(AC_3)).isEqualTo(2);
		assertThat(service.status().running()).isTrue();
		assertThat(service.status().elapsedSimulatedSeconds()).isZero();
	}

	@Test
	void flagsTheRunAsRunningUntilItsEndIsStored() throws Exception {
		store.holdCompletion = new CountDownLatch(1);
		service.startRun(AC_3);
		clock.pass(60_000);

		Future<?> tick = callers.submit(service::tickNow);
		assertThat(store.completing.await(5, TimeUnit.SECONDS)).isTrue();

		assertThat(service.status().running()).isTrue();
		assertThat(service.status().elapsedSimulatedSeconds()).isEqualTo(600);
		// Refused at once, without waiting for the thread that is storing.
		Future<?> start = callers.submit(() -> assertRefused(() -> service.startRun(AC_3), Reason.ALREADY_ACTIVE));
		start.get(2, TimeUnit.SECONDS);
		assertThat(tick.isDone()).isFalse();
		store.holdCompletion.countDown();
		tick.get(5, TimeUnit.SECONDS);

		assertThat(service.status().running()).isFalse();
	}

	@Test
	void storesTheSameEndAgainEverySecondAfterAFailureAndStaysRunningMeanwhile() {
		store.failingCompletions.set(2);
		service.startRun(AC_3);
		clock.pass(30_000);
		service.tickNow();

		assertThat(store.attempts).hasSize(1);
		assertThat(service.status().running()).isTrue();
		clock.pass(999);
		service.tickNow();
		assertThat(store.attempts).as("not before a second has passed").hasSize(1);
		clock.pass(1);
		service.tickNow();
		assertThat(store.attempts).hasSize(2);
		assertThat(service.status().running()).isTrue();
		clock.pass(1_000);
		service.tickNow();

		assertThat(service.status().running()).isFalse();
		assertThat(store.completed).hasSize(1);
		assertThat(store.attempts).hasSize(3).allSatisfy(attempt -> {
			assertThat(attempt.results()).isSameAs(store.attempts.get(0).results());
			assertThat(attempt.durationMillis()).isEqualTo(30_000);
			assertThat(attempt.timeEnded()).isEqualTo(EPOCH.plusSeconds(30));
		});
	}

	@Test
	void saysThatAStoppedRunIsNotStoredYetAndKeepsTryingWithoutAdvancingIt() {
		store.failingCompletions.set(1);
		service.startRun(AC_3);
		clock.pass(15_000);

		assertRefused(service::stopRun, Reason.END_NOT_STORED);

		assertThat(service.status().running()).isTrue();
		clock.pass(10_000);
		service.tickNow();
		assertThat(service.status().running()).isFalse();
		assertThat(service.status().elapsedSimulatedSeconds()).isEqualTo(300);
		assertThat(store.completed).singleElement()
				.satisfies(end -> assertThat(end.durationMillis()).isEqualTo(15_000));
	}

	@Test
	void doesNotStartARunThatCannotBeStored() {
		store.failingCreates.set(1);

		assertRefused(() -> service.startRun(AC_3), Reason.NOT_STORED);

		assertThat(service.status()).isEqualTo(RunStatus.NONE);
		assertThat(service.startRun(AC_3)).isEqualTo(1);
	}

	@Test
	void endsTheActiveRunWhenTheBackendStops() {
		service.startRun(AC_3);
		clock.pass(15_000);

		service.stop();

		assertThat(service.status().running()).isFalse();
		assertThat(store.completed).singleElement().satisfies(end -> {
			assertThat(end.results().generatedPackages()).isEqualTo(2);
			assertThat(end.durationMillis()).isEqualTo(15_000);
		});
		assertRefused(() -> service.startRun(AC_3), Reason.STOPPING);
		assertRefused(service::stopRun, Reason.STOPPING);
	}

	@Test
	void stopsAlsoWhenTheEndCannotBeStored() {
		store.failingCompletions.set(100);
		service.startRun(AC_3);

		service.stop();

		assertThat(service.isRunning()).isFalse();
		assertThat(store.completed).isEmpty();
		assertThat(store.attempts).hasSize(1);
	}

	@Test
	void givesTheSixSimulatedMachinesAsTheyAreAtTheStart() {
		service.startRun(AC_3);

		List<RunMachine> machines = service.status().machines();
		assertThat(machines).extracting(RunMachine::machineName).containsExactly("SortingLine01",
				"VacuumGripper02", "ConveyorBelt01", "VacuumGripper01", "MultiProcessing01", "HighBay01");
		assertThat(machines.get(0).state()).isEqualTo(TwinState.RUNNING);
		assertThat(machines.get(0).stateName()).isEqualTo("Running");
		assertThat(machines.get(0).heldPackage().id()).isZero();
		assertThat(machines.get(0).heldPackage().colour()).isNotNull();
		assertThat(machines.subList(1, 6)).allSatisfy(machine -> {
			assertThat(machine.state()).isEqualTo(TwinState.IDLE);
			assertThat(machine.heldPackage()).isNull();
		});
		assertThat(machines).allSatisfy(machine -> {
			assertThat(machine.heatLevel()).isZero();
			assertThat(machine.overloadPercent()).isZero();
			assertThat(machine.overheatingCounter()).isZero();
		});
	}

	@Test
	void holdsEveryPackageInTheLineAtOneMachine() {
		service.startRun(Runs.parameters(150, 10, "1.0"));

		for (int step = 0; step < 300; step++) {
			clock.pass(1_700);
			service.tickNow();
			RunStatus status = service.status();
			if (!status.running()) {
				break;
			}
			List<Integer> held = status.machines().stream()
					.filter(machine -> machine.heldPackage() != null)
					.map(machine -> machine.heldPackage().id())
					.toList();
			assertThat(held).doesNotHaveDuplicates()
					.hasSize(status.generatedPackages() - status.completedPackages());
		}
		assertThat(service.status().completedPackages()).isPositive();
	}

	@Test
	void givesHeatAsOverloadAndShowsOverheatedMachinesWithTheirCount() {
		// T = 150 and g = 1: AC-5, in which machines heat up and overheat.
		service.startRun(Runs.parameters(150, 1, "1.0"));
		List<RunMachine> heated = new ArrayList<>();
		List<RunMachine> overheated = new ArrayList<>();

		for (int second = 0; second < 9_000; second++) {
			clock.pass(1_000);
			service.tickNow();
			for (RunMachine machine : service.status().machines()) {
				if (machine.heatLevel() == 7) {
					heated.add(machine);
				}
				if (machine.state() == TwinState.OVERHEATED) {
					overheated.add(machine);
				}
			}
		}

		assertThat(heated).isNotEmpty().allSatisfy(
				machine -> assertThat(machine.overloadPercent()).isEqualTo(35.0));
		assertThat(overheated).isNotEmpty().allSatisfy(machine -> {
			assertThat(machine.overheatingCounter()).isPositive();
			assertThat(machine.stateName()).isNotBlank();
		});
		assertThat(service.status().machines().stream().mapToInt(RunMachine::overheatingCounter).sum())
				.isEqualTo(service.status().overheatingEvents());
	}

	@Test
	void tracksNothingWithoutAnActiveRun() {
		assertThat(service.tracking()).isEqualTo(RunTracking.NONE);
		assertThat(service.tracking().runId()).isNull();
		assertThat(service.tracking().packages()).isEmpty();
		assertThat(service.tracking().packagesPerColour().values()).containsExactly(0, 0, 0);

		service.startRun(AC_3);
		assertThat(service.tracking().runId()).isEqualTo(1);
		service.stopRun();

		assertThat(service.tracking()).isEqualTo(RunTracking.NONE);
	}

	/** At s = 1 and one second at a time, so that every place of a package is seen. */
	@Test
	void followsAPackageAlongThePathThroughBothPassesOfVacuumGripper01() {
		service.startRun(Runs.parameters(10, 1, "5.0"));
		List<String> places = new ArrayList<>();

		for (int second = 0; second <= 200; second++) {
			RunTracking.TrackedPackage first = service.tracking().packages().stream()
					.filter(tracked -> tracked.id() == 0)
					.findFirst()
					.orElseThrow();
			String place = first.machine() + " " + Math.round(first.progressPercent() * 7 / 100) + "/7 "
					+ Math.round(first.progressPercent()) + " %";
			if (places.isEmpty() || !places.get(places.size() - 1).equals(place)) {
				places.add(place);
			}
			if (first.machine().equals("VacuumGripper01")) {
				assertThat(first.progressPercent()).isIn(3 * 100.0 / 7, 5 * 100.0 / 7);
			}
			clock.pass(1_000);
			service.tickNow();
		}

		assertThat(places).containsExactly("SortingLine01 0/7 0 %", "VacuumGripper02 1/7 14 %",
				"ConveyorBelt01 2/7 29 %", "VacuumGripper01 3/7 43 %", "MultiProcessing01 4/7 57 %",
				"VacuumGripper01 5/7 71 %", "HighBay01 6/7 86 %", "completed 7/7 100 %");
	}

	@Test
	void listsTheLatestHundredAndCountsAllPackages() {
		// 600 minutes with g = 1.0: far more than a hundred packages.
		service.startRun(Runs.parameters(600, 500, "1.0"));
		assertThat(service.tracking().averageLeadTimeSeconds()).as("before the first completion").isNull();
		assertThat(service.tracking().packages()).hasSize(1);

		for (int step = 0; step < 600; step++) {
			clock.pass(100);
			service.tickNow();
			RunTracking tracking = service.tracking();
			int generated = service.status().generatedPackages();
			assertThat(tracking.generatedPackages()).isEqualTo(generated);
			assertThat(tracking.packages()).extracting(RunTracking.TrackedPackage::id)
					.containsExactlyElementsOf(IntStream.iterate(generated - 1, id -> id - 1)
							.limit(Math.min(generated, 100))
							.boxed()
							.toList());
			assertThat(tracking.packagesPerColour().values().stream().mapToInt(Integer::intValue).sum())
					.isEqualTo(generated);
			assertThat(tracking.averageLeadTimeSeconds() == null)
					.isEqualTo(service.status().completedPackages() == 0);
		}
		RunTracking last = service.tracking();
		assertThat(last.generatedPackages()).isGreaterThan(200);
		assertThat(last.packages()).hasSize(100);

		// Stopped at the same moment, so the store is given the same packages, all of them.
		service.stopRun();

		List<PackageView> all = store.completed.get(0).packages();
		assertThat(all).hasSize(last.generatedPackages());
		for (PackageColor colour : PackageColor.values()) {
			assertThat(last.packagesPerColour().get(colour)).as(colour.name())
					.isEqualTo((int) all.stream().filter(each -> each.colour() == colour).count());
		}
		double leadTime = all.stream()
				.filter(PackageView::completed)
				.mapToLong(each -> each.completedMicros() - each.createdMicros())
				.average()
				.orElseThrow() / 1e6;
		assertThat(last.averageLeadTimeSeconds()).isCloseTo(leadTime, Offset.offset(1e-9));
		// Over all completed packages, not only those still listed.
		assertThat(all.subList(0, all.size() - 100)).anyMatch(PackageView::completed);
		assertThat(last.realThroughputPerHour()).isEqualTo(all.size() / 10.0);
	}

	/** What a listener finds when it is told of an end. */
	private record Told(long runId, boolean running, int stored) {
	}

	private List<Told> listen() {
		List<Told> told = new CopyOnWriteArrayList<>();
		service.addEndListener(id -> told.add(new Told(id, service.status().running(), store.completed.size())));
		return told;
	}

	@Test
	void tellsTheEndOfEachRunOnceWhenItIsStored() {
		List<Told> told = listen();

		service.startRun(AC_3);
		clock.pass(15_000);
		service.tickNow();
		assertThat(told).as("not while the run is active").isEmpty();
		service.stopRun();
		service.startRun(AC_3);
		clock.pass(30_000);
		service.tickNow();
		service.tickNow();

		// Each when its end is stored and the status no longer says running.
		assertThat(told).containsExactly(new Told(1, false, 1), new Told(2, false, 2));
	}

	@Test
	void tellsNoEndThatIsNotStoredYet() {
		List<Told> told = listen();
		store.failingCompletions.set(2);
		service.startRun(AC_3);
		clock.pass(30_000);
		service.tickNow();
		clock.pass(1_000);
		service.tickNow();

		assertThat(told).isEmpty();
		clock.pass(1_000);
		service.tickNow();

		assertThat(told).containsExactly(new Told(1, false, 1));
	}

	@Test
	void goesOnWhenAListenerFails() {
		service.addEndListener(id -> {
			throw new IllegalStateException("broken listener");
		});
		List<Told> told = listen();
		service.startRun(AC_3);

		assertThat(service.stopRun()).isEqualTo(1);

		assertThat(told).hasSize(1);
		assertThat(service.startRun(AC_3)).isEqualTo(2);
	}

	/** With the real clock, so that the ticks of the service do all the work. */
	@Test
	void ticksByItselfAtTheSpeedAsked() throws InterruptedException {
		MemoryStore realStore = new MemoryStore();
		SimulationService real = new SimulationService(realStore, new Random(1), RunClock.SYSTEM);
		real.start();
		try {
			long started = System.nanoTime();
			real.startRun(Runs.parameters(60, 100, "1.0"));
			Thread.sleep(1_500);

			double elapsed = real.status().elapsedSimulatedSeconds();
			double expected = (System.nanoTime() - started) / 1e9 * 100;
			// At most 200 ms old, which is 20 s here.
			assertThat(elapsed).isBetween(expected - 20, expected);
			real.stopRun();
			real.startRun(Runs.parameters(1, 500, "1.0"));
			await(() -> !real.status().running());

			assertThat(real.status().elapsedSimulatedSeconds()).isEqualTo(60);
			assertThat(realStore.completed).hasSize(2);
			assertThat(realStore.completed.get(1).durationMillis()).isBetween(120L, 1_000L);
		} finally {
			real.stop();
		}
	}

	// ---- The log (MAI-1) ----

	/** A service of its own whose log lines are recorded. */
	private SimulationService logged(RecordingLogger recorded) {
		SimulationService logging = new SimulationService(store, new Random(1), clock, recorded.logger);
		logging.start();
		return logging;
	}

	/** AC-4: T = 60 min, s = 60, g = 1.5, with its 2 overheating events. */
	@Test
	void logsTheStartTheOverheatingEventsAndTheEndOfAc4() {
		RecordingLogger log = new RecordingLogger();
		SimulationService logging = logged(log);
		RunParameters ac4 = Runs.parameters(60, 60, "1.5");
		logging.startRun(ac4);

		clock.pass(60_000);
		logging.tickNow();
		logging.stop();

		assertThat(log.infos).hasSize(4);
		assertThat(log.infos.get(0)).isEqualTo("Run 1 started with " + ac4)
				.contains("simulationDays=0", "simulationHours=0", "simulationMinutes=60", "speedMultiplier=60",
						"packageGenerationInterval=1.5", "SortingLine01=1.0", "VacuumGripper02=1.0",
						"ConveyorBelt01=1.0", "VacuumGripper01=1.0", "MultiProcessing01=1.0", "HighBay01=1.0");
		assertThat(log.infos.subList(1, 3)).allSatisfy(line -> assertThat(line)
				.matches("Run 1: VacuumGripper01 overheated at \\d+(\\.\\d+)? s of simulated time"));
		assertThat(log.infos.get(1)).isNotEqualTo(log.infos.get(2));
		assertThat(log.infos.get(3))
				.isEqualTo("Run 1 ended (reached T) after 3600 s of simulated time and 60000 ms of real time");
		assertThat(log.warnings).isEmpty();
	}

	@Test
	void logsThatARunWasStoppedWithTheTimeItReached() {
		RecordingLogger log = new RecordingLogger();
		SimulationService logging = logged(log);
		logging.startRun(AC_3);
		clock.pass(15_001);

		logging.stopRun();
		logging.stop();

		assertThat(log.infos).filteredOn(line -> line.contains("ended")).containsExactly(
				"Run 1 ended (stopped) after 300.02 s of simulated time and 15001 ms of real time");
		assertThat(log.infos).noneMatch(line -> line.contains("stored"));
	}

	@Test
	void logsThatARunEndedWithTheShutdown() {
		RecordingLogger log = new RecordingLogger();
		SimulationService logging = logged(log);
		logging.startRun(AC_3);
		clock.pass(6_000);

		logging.stop();

		assertThat(log.infos).filteredOn(line -> line.contains("ended")).containsExactly(
				"Run 1 ended (shutdown) after 120 s of simulated time and 6000 ms of real time");
	}

	/** A stop or a shutdown that comes when T has passed finds a run that reached T. */
	@Test
	void logsAsReachedTARunThatIsStoppedOrShutDownAfterItsDuration() {
		for (boolean shutdown : new boolean[] { false, true }) {
			RecordingLogger log = new RecordingLogger();
			SimulationService logging = logged(log);
			logging.startRun(AC_3);
			clock.pass(31_000);

			if (!shutdown) {
				try {
					logging.stopRun();
				} catch (RunRefusedException endedByATickFirst) {
					assertThat(endedByATickFirst.reason()).isEqualTo(Reason.NONE_ACTIVE);
				}
			}
			logging.stop();

			assertThat(log.infos).filteredOn(line -> line.contains("ended")).singleElement().asString()
					.contains(" ended (reached T) after 600 s of simulated time and 31000 ms of real time");
		}
	}

	@Test
	void logsAnEndOnceAlsoWhileItCannotBeStoredAndSaysWhenItIsStored() {
		RecordingLogger log = new RecordingLogger();
		SimulationService logging = logged(log);
		store.failingCompletions.set(3);
		logging.startRun(AC_3);
		clock.pass(15_000);

		assertRefused(logging::stopRun, Reason.END_NOT_STORED);
		assertThat(log.infos).filteredOn(line -> line.contains("ended")).hasSize(1);
		assertThat(log.infos).noneMatch(line -> line.contains("stored now"));
		// A second stop, and retries until the store works.
		assertRefused(logging::stopRun, Reason.END_NOT_STORED);
		while (logging.status().running()) {
			clock.pass(1_000);
			logging.tickNow();
		}
		logging.stop();

		assertThat(log.infos).filteredOn(line -> line.contains("ended")).containsExactly(
				"Run 1 ended (stopped) after 300 s of simulated time and 15000 ms of real time");
		assertThat(log.infos).filteredOn(line -> line.contains("stored now"))
				.containsExactly("The end of run 1 is stored now");
		assertThat(log.warnings).containsExactly("The end of run 1 could not be stored; retrying");
	}

	private static void assertRefused(ThrowingCallable call, Reason reason) {
		assertThatThrownBy(call).isInstanceOfSatisfying(RunRefusedException.class,
				refused -> assertThat(refused.reason()).isEqualTo(reason));
	}

	private static void await(BooleanSupplier condition) throws InterruptedException {
		Instant deadline = Instant.now().plusSeconds(10);
		while (!condition.getAsBoolean()) {
			assertThat(Instant.now()).as("timed out").isBefore(deadline);
			Thread.sleep(10);
		}
	}
}
