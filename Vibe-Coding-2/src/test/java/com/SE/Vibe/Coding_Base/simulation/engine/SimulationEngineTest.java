package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Simulations.MINUTE;
import static com.SE.Vibe.Coding_Base.simulation.engine.Simulations.SECOND;
import static com.SE.Vibe.Coding_Base.simulation.engine.Simulations.parameters;
import static com.SE.Vibe.Coding_Base.simulation.engine.Simulations.picture;
import static com.SE.Vibe.Coding_Base.simulation.engine.Simulations.simulation;
import static org.assertj.core.api.Assertions.assertThat;

import java.util.List;
import java.util.Optional;
import java.util.Random;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import org.assertj.core.data.Offset;
import org.junit.jupiter.api.Test;

class SimulationEngineTest {

	@Test
	void startsWithTheFirstPackageInTheSortingLineAndEveryOtherMachineWaiting() {
		SimulationEngine engine = simulation(5, 5);

		assertThat(engine.nowMicros()).isZero();
		assertThat(engine.machines()).extracting(MachineStatus::stateName).containsExactly("Running", "P1",
				"WaitingIncoming", "Idle", "WaitingIncoming", "NotReadyToReceive");
		assertThat(engine.machines()).extracting(MachineStatus::state).containsExactly(TwinState.RUNNING,
				TwinState.IDLE, TwinState.IDLE, TwinState.IDLE, TwinState.IDLE, TwinState.IDLE);
		assertThat(engine.packages()).singleElement().satisfies(first -> {
			assertThat(first.id()).isZero();
			assertThat(first.createdMicros()).isZero();
			assertThat(first.position()).isZero();
			assertThat(first.completed()).isFalse();
			assertThat(engine.status(Machine.SORTING_LINE_01).held()).contains(first);
		});
		assertThat(engine.status(Machine.HIGH_BAY_01).held()).isEmpty();
	}

	/** The step's check: T = 5, g = 5. Each move happens exactly at its time, not before. */
	@Test
	void movesTheFirstPackageAlongThePathAtTheseTimes() {
		SimulationEngine engine = simulation(5, 5);
		long[] times = { 17_280_000, 33_280_000, 42_280_000, 47_280_000, 135_280_000, 141_280_000 };

		for (int move = 0; move < times.length; move++) {
			engine.advanceTo(times[move]);
			assertThat(engine.packages().get(0).position()).as("just before %d", times[move]).isEqualTo(move);
			engine.advanceTo(times[move] + 1);
			PackageView moved = engine.packages().get(0);
			assertThat(moved.position()).as("just after %d", times[move]).isEqualTo(move + 1);
			assertThat(moved.machine()).contains(PackageView.PATH.get(move + 1));
			assertThat(engine.machines()).filteredOn(m -> m.held().isPresent()).extracting(MachineStatus::machine)
					.containsExactly(PackageView.PATH.get(move + 1));
		}
		engine.advanceTo(173_280_000);
		assertThat(engine.packages().get(0).completed()).isFalse();
		engine.advanceTo(173_280_001);

		PackageView done = engine.packages().get(0);
		assertThat(done.completedMicros()).isEqualTo(173_280_000);
		assertThat(done.position()).isEqualTo(6);
		assertThat(done.machine()).isEmpty();
		assertThat(engine.machines()).allMatch(machine -> machine.held().isEmpty());
	}

	/**
	 * VacuumGripper02 arrives in P4, which lets the belt run, which lets
	 * VacuumGripper01 set off: all at 35.28 s.
	 */
	@Test
	void followsAWholeChainOfExitsWithinOneInstant() {
		SimulationEngine engine = simulation(5, 5);

		engine.advanceTo(35_280_000);
		assertThat(engine.machines()).extracting(MachineStatus::stateName).containsSubsequence("P3toP4",
				"WaitingGripper", "Idle");
		engine.advanceTo(35_280_001);

		assertThat(engine.machines()).extracting(MachineStatus::stateName).containsSubsequence("P4", "Running",
				"IdleToConveyor");
	}

	@Test
	void passesVacuumGripper01FirstAtPosition3AndAgainAtPosition5() {
		SimulationEngine engine = simulation(5, 5);

		engine.advanceTo(43 * SECOND);
		assertThat(engine.status(Machine.VACUUM_GRIPPER_01).held()).map(PackageView::position).contains(3);
		assertThat(engine.status(Machine.VACUUM_GRIPPER_01).stateName()).isEqualTo("ConveyorToMultiIncoming");
		engine.advanceTo(136 * SECOND);
		assertThat(engine.status(Machine.VACUUM_GRIPPER_01).held()).map(PackageView::position).contains(5);
		assertThat(engine.status(Machine.VACUUM_GRIPPER_01).stateName()).isEqualTo("MultiOutgoingToHighbay");
	}

	@Test
	void keepsTheSortingLineInItsOutgoingStateAfterItHasEjected() {
		SimulationEngine engine = simulation(5, 5);
		String colour = engine.packages().get(0).colour().name();

		engine.advanceTo(18 * SECOND);

		MachineStatus sortingLine = engine.status(Machine.SORTING_LINE_01);
		assertThat(sortingLine.held()).isEmpty();
		assertThat(sortingLine.stateName())
				.isEqualTo("WaitingOutgoing" + colour.charAt(0) + colour.substring(1).toLowerCase());
		assertThat(sortingLine.state()).isEqualTo(TwinState.IDLE);
	}

	/**
	 * Once the belt is empty again, VacuumGripper02 goes back for the next package
	 * although the sorting line, still in its outgoing state, holds none.
	 */
	@Test
	void sendsVacuumGripper02BackToAnEmptySortingLine() {
		SimulationEngine engine = simulation(5, 5);

		engine.advanceTo(43 * SECOND);

		assertThat(engine.status(Machine.SORTING_LINE_01).held()).isEmpty();
		assertThat(engine.status(Machine.VACUUM_GRIPPER_02).stateName()).isEqualTo("P4toP2");
		engine.advanceTo(46 * SECOND);
		assertThat(engine.status(Machine.VACUUM_GRIPPER_02).stateName()).isEqualTo("P2");
	}

	@Test
	void letsADuePackageWaitForAnEmptySortingLineAndCountsTheNextIntervalFromItsCreation() {
		// A package is due every 6 s, far more often than the line takes one.
		SimulationEngine engine = simulation(5, 0.1);

		engine.advanceTo(17_280_000);
		assertThat(engine.packages()).hasSize(1);
		engine.advanceTo(17_280_001);
		assertThat(engine.packages()).hasSize(2);
		assertThat(engine.packages().get(1).createdMicros()).isEqualTo(17_280_000);

		// The next was due at 23.28 s; the line is emptied again at 45.28 s.
		engine.advanceTo(60 * SECOND);
		assertThat(engine.packages()).extracting(PackageView::createdMicros)
				.containsExactly(0L, 17_280_000L, 45_280_000L);
		assertThat(engine.packages()).extracting(PackageView::id).containsExactly(0, 1, 2);
	}

	@Test
	void createsAPackageExactlyOneIntervalAfterTheLastWhenTheSortingLineIsEmpty() {
		SimulationEngine engine = simulation(20, 4.5);

		engine.advanceTo(270 * SECOND);
		assertThat(engine.packages()).hasSize(1);
		engine.advanceTo(270 * SECOND + 1);

		assertThat(engine.packages()).extracting(PackageView::createdMicros).containsExactly(0L, 270 * SECOND);
		assertThat(engine.status(Machine.SORTING_LINE_01).stateName()).isEqualTo("Running");
	}

	@Test
	void runsFasterMachinesInProportionallyShorterActivities() {
		SimulationEngine engine = new SimulationEngine(parameters(5, 5, 2.0), new Random(1));

		// Half of 5.28 s and then half of the 12 s that VacuumGripper02 needs to get there.
		engine.advanceTo(8_640_000);
		assertThat(engine.packages().get(0).position()).isZero();
		engine.advanceTo(8_640_001);
		assertThat(engine.packages().get(0).position()).isEqualTo(1);
	}

	@Test
	void doesNothingThatIsDueAtTheDuration() {
		SimulationEngine engine = simulation(5, 5);

		engine.advanceTo(10 * MINUTE);

		assertThat(engine.ended()).isTrue();
		assertThat(engine.nowMicros()).isEqualTo(5 * MINUTE);
		assertThat(engine.packages()).as("the package due at 5 minutes").hasSize(1);
	}

	@Test
	void doesNothingThatIsDueAtAStopTime() {
		SimulationEngine atCompletion = simulation(5, 5);
		atCompletion.endAt(173_280_000);
		SimulationEngine justAfter = simulation(5, 5);
		justAfter.endAt(173_280_001);

		assertThat(atCompletion.ended()).isTrue();
		assertThat(atCompletion.results().completedPackages()).isZero();
		assertThat(justAfter.results().completedPackages()).isEqualTo(1);
	}

	@Test
	void doesNothingDueAtAStopTimeThatWasAlreadyReached() {
		SimulationEngine engine = simulation(5, 5);
		engine.advanceTo(173_280_000);

		engine.endAt(173_280_000);

		assertThat(engine.results().completedPackages()).isZero();
	}

	@Test
	void changesNothingAfterTheEnd() {
		SimulationEngine engine = simulation(60, 1);
		engine.endAt(100 * SECOND);
		String before = picture(engine);

		engine.advanceTo(30 * MINUTE);
		engine.endAt(60 * MINUTE);

		assertThat(picture(engine)).isEqualTo(before);
		assertThat(engine.nowMicros()).isEqualTo(100 * SECOND);
		assertThat(engine.results().completedPackages()).isZero();
		assertThat(engine.packages()).hasSize(2);
	}

	@Test
	void changesNothingWhenTimeWouldGoBack() {
		SimulationEngine engine = simulation(60, 1);
		engine.advanceTo(200 * SECOND);
		String before = picture(engine);

		engine.advanceTo(100 * SECOND);
		engine.advanceTo(-1);

		assertThat(picture(engine)).isEqualTo(before);
		assertThat(engine.ended()).isFalse();
		engine.endAt(0);
		assertThat(engine.nowMicros()).isEqualTo(200 * SECOND);
		assertThat(engine.ended()).isTrue();
	}

	// ---- energy ----

	/** The energy of a stretch in which some machines were active for these seconds in all. */
	private static double wattHours(double seconds, double activeSeconds) {
		return (6 * seconds * 24 + activeSeconds * (120 - 24)) / 3600;
	}

	@Test
	void integratesTheEnergyOfEachMachine() {
		SimulationEngine engine = simulation(5, 5);

		engine.advanceTo(5 * MINUTE);

		// The seconds each machine spends in activities with the one package, of 300.
		double[] active = { 5.28, 12 + 16 + 2 + 3, 3.68, 7 + 5 + 5 + 3 + 15 + 6 + 3, 33, 32 + 32 };
		for (Machine machine : Machine.values()) {
			assertThat(engine.results().machines().get(machine.ordinal()).energyWh()).as(machine.machineName())
					.isEqualTo((300 * 24 + active[machine.ordinal()] * 96) / 3600, within(1e-9));
		}
		assertThat(engine.results().totalEnergyWh()).isEqualTo(wattHours(300, 182.96), within(1e-9));
	}

	@Test
	void splitsEnergyExactlyAtMinuteBoundaries() {
		SimulationEngine engine = simulation(5, 5);

		engine.advanceTo(5 * MINUTE);

		// Worked out by hand: MultiProcessing01 runs from 52.28 to 85.28 s, and HighBay01
		// gets ready from 88.28 to 120.28 s, so both are cut by a minute boundary.
		double[] active = { 5.28 + 33 + 3.68 + 17 + 7.72, 25.28 + 3 + 31.72, 0.28 + 32 + 15 + 6 + 3, 0, 0 };
		List<Double> perMinute = engine.results().energyPerMinuteWh();
		assertThat(perMinute).hasSize(5);
		for (int minute = 0; minute < 5; minute++) {
			assertThat(perMinute.get(minute)).as("minute %d", minute)
					.isEqualTo(wattHours(60, active[minute]), within(1e-9));
		}
		assertThat(engine.results().energyPerHourWh()).singleElement()
				.satisfies(hour -> assertThat(hour).isEqualTo(engine.results().totalEnergyWh(), within(1e-9)));
	}

	@Test
	void countsAFinalPartialMinuteAndHourAsOneEntryEach() {
		SimulationEngine engine = simulation(90, 5);

		engine.endAt(62 * MINUTE + 30 * SECOND);

		RunResults results = engine.results();
		assertThat(results.energyPerMinuteWh()).hasSize(63);
		assertThat(results.energyPerHourWh()).hasSize(2);
		// The last entry holds what was used in the half minute after minute 62.
		SimulationEngine upToTheMinute = simulation(90, 5);
		upToTheMinute.advanceTo(62 * MINUTE);
		assertThat(results.energyPerMinuteWh().get(62))
				.isEqualTo(results.totalEnergyWh() - upToTheMinute.results().totalEnergyWh(), within(1e-9))
				.isBetween(wattHours(30, 0), wattHours(30, 6 * 30));
		assertThat(upToTheMinute.results().energyPerMinuteWh()).isEqualTo(results.energyPerMinuteWh().subList(0, 62));
		assertThat(results.energyPerHourWh().get(0))
				.isEqualTo(sum(results.energyPerMinuteWh().subList(0, 60)), within(1e-9));
		assertThat(results.energyPerHourWh().get(1))
				.isEqualTo(sum(results.energyPerMinuteWh().subList(60, 63)), within(1e-9));
		assertThat(sum(results.energyPerHourWh())).isEqualTo(results.totalEnergyWh(), within(1e-9));
	}

	@Test
	void hasNoEmptyEntryWhenTheEndIsOnABoundary() {
		SimulationEngine engine = simulation(60, 5);

		assertThat(engine.results().energyPerMinuteWh()).isEmpty();
		assertThat(engine.results().energyPerHourWh()).isEmpty();
		engine.advanceTo(60 * MINUTE);

		assertThat(engine.results().energyPerMinuteWh()).hasSize(60);
		assertThat(engine.results().energyPerHourWh()).hasSize(1);
	}

	@Test
	void keepsTheLatest300MinutesAndEveryHour() {
		SimulationEngine whole = simulation(400, 5);
		whole.advanceTo(400 * MINUTE);
		SimulationEngine firstPart = simulation(400, 5);
		firstPart.advanceTo(100 * MINUTE);

		RunResults results = whole.results();

		assertThat(results.energyPerMinuteWh()).hasSize(300);
		assertThat(results.energyPerHourWh()).hasSize(7);
		// The kept minutes are the last ones: with the first 100 they make up the total.
		assertThat(sum(firstPart.results().energyPerMinuteWh()) + sum(results.energyPerMinuteWh()))
				.isEqualTo(results.totalEnergyWh(), within(1e-6));
		assertThat(sum(results.energyPerHourWh())).isEqualTo(results.totalEnergyWh(), within(1e-6));
	}

	// ---- results ----

	@Test
	void computesTheExpectedPackagesAndEstimatesInWholeNumbers() {
		assertThat(parameters(60, 1.5, 1).expectedPackages()).isEqualTo(40);
		assertThat(parameters(10, 3, 1).expectedPackages()).isEqualTo(4);
		assertThat(parameters(150, 1, 1).expectedPackages()).isEqualTo(150);
		assertThat(parameters(1, 5, 1).expectedPackages()).isEqualTo(1);
		// 21 / 0.3 is exactly 70, although in floating point it comes out above 70.
		assertThat(parameters(21, 0.3, 1).expectedPackages()).isEqualTo(70);
		assertThat(parameters(525_600, 1, 1).expectedPackages()).isEqualTo(525_600);

		RunResults results = simulation(7, 3).results();
		assertThat(results.expectedPackages()).isEqualTo(3);
		assertThat(results.estimatedThroughput()).as("180 / 7 rounded down").isEqualTo(25);
		assertThat(results.estimatedTimePerPackage()).as("7 / 3 rounded down").isEqualTo(2);
	}

	@Test
	void usesTheConfiguredDurationAlsoWhenStoppedEarly() {
		SimulationEngine engine = simulation(60, 1.5);

		engine.endAt(5 * MINUTE);
		RunResults results = engine.results();

		int generated = results.generatedPackages();
		assertThat(generated).isEqualTo(engine.packages().size()).isPositive();
		assertThat(results.expectedPackages()).isEqualTo(40);
		assertThat(results.estimatedThroughput()).isEqualTo(40);
		assertThat(results.realThroughput()).isEqualTo(generated);
		assertThat(results.estimatedTimePerPackage()).isEqualTo(1);
		assertThat(results.realTimePerPackage()).isEqualTo(60.0 / generated);
	}

	@Test
	void countsTheCreatedPackagesOfEachHourUpToTheLatest() {
		// Due at 0, 50, 100 and 150 minutes; the last is at the end and so is not created.
		SimulationEngine engine = new SimulationEngine(new SimulationParameters(150, 500,
				parameters(1, 1, 1).multiplierTenths()), new Random(1));

		assertThat(engine.results().packagesPerHour()).containsExactly(1);
		engine.advanceTo(150 * MINUTE);

		assertThat(engine.results().packagesPerHour()).containsExactly(2, 1);
		assertThat(engine.results().generatedPackages()).isEqualTo(3);
	}

	@Test
	void hasACountForEachOfTheThreeHoursOfTwoAndAHalfHoursOfPackages() {
		RunResults results = Simulations.finished(parameters(150, 1.0, 1.0), 1).results();

		assertThat(results.packagesPerHour()).hasSize(3).allMatch(count -> count > 0);
		assertThat(results.packagesPerHour().stream().mapToInt(Integer::intValue).sum())
				.isEqualTo(results.generatedPackages());
	}

	@Test
	void countsThePackagesOfEachColour() {
		// Draws red, blue, white, red, blue, ...
		Random cycling = new Random() {
			private int next;

			@Override
			public int nextInt(int bound) {
				return next++ % bound;
			}
		};
		SimulationEngine engine = new SimulationEngine(parameters(20, 4, 1), cycling);

		engine.advanceTo(20 * MINUTE);

		assertThat(engine.packages()).extracting(PackageView::colour).containsExactly(PackageColor.RED,
				PackageColor.BLUE, PackageColor.WHITE, PackageColor.RED, PackageColor.BLUE);
		assertThat(engine.results().packagesPerColour()).containsEntry(PackageColor.RED, 2)
				.containsEntry(PackageColor.BLUE, 2).containsEntry(PackageColor.WHITE, 1);
	}

	@Test
	void drawsTheColoursEvenly() {
		RunResults results = Simulations.finished(parameters(6_000, 2, 1), 42).results();

		assertThat(results.generatedPackages()).isEqualTo(3_000);
		assertThat(results.packagesPerColour().values()).allSatisfy(count -> assertThat(count).isBetween(900, 1_100));
	}

	@Test
	void averagesTheLeadTimeOverTheCompletedPackagesOnly() {
		SimulationEngine engine = simulation(10, 5);

		engine.advanceTo(100 * SECOND);
		assertThat(engine.results().averageLeadTimeSeconds()).isEmpty();
		engine.advanceTo(305 * SECOND);

		assertThat(engine.results().generatedPackages()).isEqualTo(2);
		assertThat(engine.results().completedPackages()).isEqualTo(1);
		assertThat(engine.results().averageLeadTimeSeconds()).hasValueCloseTo(173.28, within(1e-9));
	}

	@Test
	void givesEachMachineItsProcessedPackagesAndTheEnergyPerPackage() {
		SimulationEngine engine = simulation(10, 5);

		engine.advanceTo(305 * SECOND);
		RunResults results = engine.results();

		// The second package is still in the sorting line.
		assertThat(results.machines()).extracting(RunResults.MachineResult::machine).containsExactly(Machine.values());
		assertThat(results.machines()).extracting(RunResults.MachineResult::processedSteps)
				.containsExactly(2, 1, 1, 2, 1, 1);
		assertThat(results.machines()).extracting(RunResults.MachineResult::overheatingCounter).containsOnly(0);
		assertThat(results.energyPerPackageWh()).isEqualTo(results.totalEnergyWh() / 2, within(1e-9));
	}

	@Test
	void countsProgressAsTheResultsDo() {
		// Long enough for packages to complete and for machines to overheat.
		SimulationEngine engine = simulation(150, 1);

		while (!engine.ended()) {
			engine.advanceTo(engine.nowMicros() + 97 * SECOND);
			RunResults results = engine.results();

			assertThat(engine.generatedPackages()).isEqualTo(results.generatedPackages());
			assertThat(engine.completedPackages()).isEqualTo(results.completedPackages());
			assertThat(engine.overheatingEvents()).isEqualTo(
					results.machines().stream().mapToInt(RunResults.MachineResult::overheatingCounter).sum());
		}
		assertThat(engine.completedPackages()).isPositive();
		assertThat(engine.overheatingEvents()).isPositive();
	}

	@Test
	void givesAPictureThatLaterTimeDoesNotChange() {
		SimulationEngine engine = simulation(60, 1);
		engine.advanceTo(100 * SECOND);
		List<PackageView> packages = engine.packages();
		RunResults results = engine.results();
		MachineStatus sortingLine = engine.status(Machine.SORTING_LINE_01);
		String before = packages + " " + results + " " + sortingLine;

		engine.advanceTo(30 * MINUTE);

		assertThat(packages + " " + results + " " + sortingLine).isEqualTo(before);
		assertThat(Optional.of(engine.results())).get().isNotEqualTo(results);
	}

	private static double sum(List<Double> values) {
		return values.stream().mapToDouble(Double::doubleValue).sum();
	}

	private static Offset<Double> within(double tolerance) {
		return Offset.offset(tolerance);
	}

	/** The running totals are kept apart from the results, which look at every package. */
	@Test
	void keepsTotalsThatAgreeWithThoseOfAllPackages() {
		SimulationEngine engine = simulation(600, 1);
		assertThat(engine.averageLeadTimeSeconds()).isEmpty();
		boolean sawCompletion = false;

		for (long time = 0; time <= 600 * MINUTE; time += 97 * SECOND) {
			engine.advanceTo(time);
			RunResults results = engine.results();
			assertThat(engine.packagesPerColour()).isEqualTo(results.packagesPerColour());
			assertThat(engine.averageLeadTimeSeconds()).isEqualTo(results.averageLeadTimeSeconds());
			assertThat(engine.realThroughputPerHour()).isEqualTo(results.realThroughput());
			List<PackageView> all = engine.packages();
			assertThat(engine.latestPackages(100))
					.isEqualTo(all.subList(Math.max(0, all.size() - 100), all.size()));
			sawCompletion |= results.completedPackages() > 0;
		}

		assertThat(sawCompletion).isTrue();
		assertThat(engine.generatedPackages()).isGreaterThan(100);
		assertThat(engine.latestPackages(100)).hasSize(100);
		assertThat(engine.latestPackages(0)).isEmpty();
	}
}
