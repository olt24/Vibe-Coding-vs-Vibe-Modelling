package com.SE.Vibe.Coding_Base.simulation.engine;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;
import java.util.Locale;
import java.util.Random;

import com.SE.Vibe.Coding_Base.twin.Machine;

import org.junit.jupiter.api.Test;

/**
 * The acceptance criteria of SRS chapter 7 that concern the simulation model. Tolerances, as there:
 * package counts within 1 or 5 %, whichever is more; energies and times within 5 %; overheating events
 * within 1 for each machine. The speed multiplier s of each criterion only says how fast the run is shown,
 * so the engine does not take it.
 */
class SimulationAcceptanceTest {

	private static final long MINUTE = 60_000_000L;

	@Test
	void ac2OnePackageInFiveMinutes() {
		RunResults results = runToTheEnd(EngineParameters.of(5, 50));

		count("AC-2 expected packages", 1, results.expectedPackages());
		count("AC-2 generated", 1, results.generatedPackages());
		count("AC-2 completed", 1, results.completedPackages());
		measure("AC-2 average lead time, s", 173.28, results.averageLeadTimeSeconds().orElseThrow());
		measure("AC-2 total energy, Wh", 16.88, results.totalEnergy());
		double[] energies = { 2.14, 2.88, 2.10, 3.17, 2.88, 3.71 };
		for (Machine machine : Machine.values()) {
			measure("AC-2 energy of " + machine.machineName() + ", Wh", energies[machine.ordinal()],
					results.energyPerMachine().get(machine));
		}
		// Steps are exact values of the model, one more or less would be another path.
		assertEquals(List.of(1, 1, 1, 2, 1, 1), List.copyOf(results.processedSteps().values()), "processedSteps");
		noOverheating("AC-2", results);
	}

	@Test
	void ac3FourPackagesInTenMinutes() {
		RunResults results = runToTheEnd(EngineParameters.of(10, 30));

		count("AC-3 expected packages", 4, results.expectedPackages());
		count("AC-3 generated", 4, results.generatedPackages());
		count("AC-3 completed", 3, results.completedPackages());
		measure("AC-3 total energy, Wh", 39.78, results.totalEnergy());
		noOverheating("AC-3", results);
	}

	@Test
	void ac4AnHourWithTwoOverheatingsAtVacuumGripper01() {
		RunResults results = runToTheEnd(EngineParameters.of(60, 15));

		count("AC-4 expected packages", 40, results.expectedPackages());
		count("AC-4 generated", 36, results.generatedPackages());
		count("AC-4 completed", 33, results.completedPackages());
		perHour("AC-4", List.of(36), results);
		measure("AC-4 real throughput, packages/h", 36.00, results.realThroughput());
		measure("AC-4 real time per package, min", 1.67, results.realTimePerPackage());
		measure("AC-4 total energy, Wh", 293.40, results.totalEnergy());
		// "2 overheating events, both at VacuumGripper01": the others have none, not "none give or take one".
		overheatings("AC-4", results, 0, 0, 0, 2, 0, 0);
		for (Machine machine : Machine.values()) {
			if (machine != Machine.VACUUM_GRIPPER_01) {
				assertEquals(0, results.overheatingCounter().get(machine), machine.machineName());
			}
		}
	}

	@Test
	void ac5TheDefaultParameters() {
		RunResults results = runToTheEnd(EngineParameters.of(150, 10));

		count("AC-5 expected packages", 150, results.expectedPackages());
		count("AC-5 generated", 86, results.generatedPackages());
		count("AC-5 completed", 83, results.completedPackages());
		perHour("AC-5", List.of(36, 34, 16), results);
		measure("AC-5 total energy, Wh", 731.10, results.totalEnergy());
		overheatings("AC-5", results, 0, 1, 1, 5, 1, 1);
	}

	@Test
	void ac6ADayWithFasterVacuumGrippers() {
		RunResults results = runToTheEnd(EngineParameters.of(1_440, 25)
				.withSpeed(Machine.VACUUM_GRIPPER_01, 20).withSpeed(Machine.VACUUM_GRIPPER_02, 20));

		count("AC-6 expected packages", 576, results.expectedPackages());
		count("AC-6 generated", 576, results.generatedPackages());
		count("AC-6 completed", 576, results.completedPackages());
		measure("AC-6 total energy, Wh", 5578.14, results.totalEnergy());
		overheatings("AC-6", results, 0, 4, 4, 32, 4, 4);
	}

	private static RunResults runToTheEnd(EngineParameters parameters) {
		SimulationEngine engine = new SimulationEngine(parameters, new Random(1));
		engine.advanceTo(parameters.durationMinutes() * MINUTE);
		assertTrue(engine.isEnded());
		return engine.results();
	}

	private static void noOverheating(String criterion, RunResults results) {
		assertEquals(List.of(0, 0, 0, 0, 0, 0), List.copyOf(results.overheatingCounter().values()),
				criterion + " overheating");
	}

	private static void overheatings(String criterion, RunResults results, int... expected) {
		System.out.printf(Locale.ROOT, "ACCEPTANCE %s overheating events in process order: expected %s, got %s%n",
				criterion, java.util.Arrays.toString(expected), results.overheatingCounter().values());
		for (Machine machine : Machine.values()) {
			assertEquals(expected[machine.ordinal()], results.overheatingCounter().get(machine), 1,
					criterion + " overheating of " + machine.machineName());
		}
	}

	/** Each hour's count is a package count. */
	private static void perHour(String criterion, List<Integer> expected, RunResults results) {
		assertEquals(expected.size(), results.packagesPerHour().size(), criterion + " hours");
		for (int hour = 0; hour < expected.size(); hour++) {
			count(criterion + " packages in hour " + hour, expected.get(hour), results.packagesPerHour().get(hour));
		}
	}

	private static void count(String what, long expected, long actual) {
		System.out.printf(Locale.ROOT, "ACCEPTANCE %s: expected %d, got %d%n", what, expected, actual);
		assertEquals(expected, actual, Math.max(1, 0.05 * expected), what);
	}

	private static void measure(String what, double expected, double actual) {
		System.out.printf(Locale.ROOT, "ACCEPTANCE %s: expected %.2f, got %.4f (%+.3f %%)%n", what, expected, actual,
				100 * (actual - expected) / expected);
		assertEquals(expected, actual, 0.05 * expected, what);
	}
}
