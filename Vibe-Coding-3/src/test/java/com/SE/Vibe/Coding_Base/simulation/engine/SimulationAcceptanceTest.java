package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.minutes;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.parameters;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;
import java.util.Locale;
import java.util.Random;

import com.SE.Vibe.Coding_Base.twin.Machine;

import org.junit.jupiter.api.Test;

/**
 * The acceptance criteria of SRS chapter 7 about the model, with the tolerances of that chapter: package
 * counts ± max(1, 5 %), energies and times ± 5 %, overheating events ± 1 per machine. All multipliers
 * are 1 unless a criterion says otherwise. The speed s of a criterion does not matter here: it only
 * says how fast the simulated time passes.
 */
class SimulationAcceptanceTest {

	/** T = 5 min, g = 5; run to the end. */
	@Test
	void ac2() {
		RunResults results = runToTheEnd(5, 5);

		assertCount("expected", 1, results.expectedPackages());
		assertCount("generated", 1, results.generatedPackages());
		assertCount("completed", 1, results.completedPackages());
		assertWithin5Percent("average lead time", 173.28, results.averageLeadTimeSeconds().orElseThrow());
		assertWithin5Percent("total energy", 16.88, results.totalEnergyWh());
		double[] perMachine = { 2.14, 2.88, 2.10, 3.17, 2.88, 3.71 };
		for (Machine machine : Machine.values()) {
			assertWithin5Percent("energy of " + machine.machineName(), perMachine[machine.ordinal()],
					results.energyPerMachineWh().get(machine));
		}
		assertEquals(List.of(1, 1, 1, 2, 1, 1), List.copyOf(results.processedSteps().values()));
		assertNoOverheating(results);
	}

	/** T = 10 min, g = 3. */
	@Test
	void ac3() {
		RunResults results = runToTheEnd(10, 3);

		assertCount("expected", 4, results.expectedPackages());
		assertCount("generated", 4, results.generatedPackages());
		assertCount("completed", 3, results.completedPackages());
		assertWithin5Percent("total energy", 39.78, results.totalEnergyWh());
		assertNoOverheating(results);
	}

	/** T = 60 min, g = 1.5. */
	@Test
	void ac4() {
		RunResults results = runToTheEnd(60, 1.5);
		print("AC-4", results);

		assertCount("expected", 40, results.expectedPackages());
		assertCount("generated", 36, results.generatedPackages());
		assertCount("completed", 33, results.completedPackages());
		assertPackagesPerHour(List.of(36), results);
		assertWithin5Percent("real time per package", 1.67, results.realTimePerPackage());
		assertCount("real throughput", 36, Math.round(results.realThroughput()));
		assertWithin5Percent("total energy", 293.40, results.totalEnergyWh());
		assertOverheating(List.of(0, 0, 0, 2, 0, 0), results);
		// "Both at VacuumGripper01": the tolerance of one event does not let another machine overheat here.
		for (Machine machine : Machine.values()) {
			if (machine != Machine.VACUUM_GRIPPER_01) {
				assertEquals(0, results.overheatingEvents().get(machine), machine.machineName());
			}
		}
	}

	/** The defaults: T = 150 min, g = 1.0. */
	@Test
	void ac5() {
		RunResults results = runToTheEnd(150, 1.0);
		print("AC-5", results);

		assertCount("expected", 150, results.expectedPackages());
		assertCount("generated", 86, results.generatedPackages());
		assertCount("completed", 83, results.completedPackages());
		assertPackagesPerHour(List.of(36, 34, 16), results);
		assertWithin5Percent("total energy", 731.10, results.totalEnergyWh());
		assertOverheating(List.of(0, 1, 1, 5, 1, 1), results);
	}

	/** T = 1440 min, g = 2.5, both vacuum grippers twice as fast. */
	@Test
	void ac6() {
		SimulationEngine engine = new SimulationEngine(parameters(1440, 2.5)
				.withMultiplier(Machine.VACUUM_GRIPPER_01, 2.0).withMultiplier(Machine.VACUUM_GRIPPER_02, 2.0),
				new Random());
		engine.advanceTo(minutes(1440));
		RunResults results = engine.results();
		print("AC-6", results);

		assertCount("expected", 576, results.expectedPackages());
		assertCount("generated", 576, results.generatedPackages());
		assertCount("completed", 576, results.completedPackages());
		assertWithin5Percent("total energy", 5578.14, results.totalEnergyWh());
		assertOverheating(List.of(0, 4, 4, 32, 4, 4), results);
	}

	/**
	 * Closer than the criteria ask, so that a small error cannot hide within the tolerances. For AC-2
	 * the engine gives every value to the two decimals printed.
	 *
	 * <p>For AC-3 it gives the value that follows from Table 4.2 when worked out by hand: the four
	 * packages keep the machines active for 182.96, 170.96, 170.96 and (cut off at 600 s) 66.68 s,
	 * 591.56 s in all, so the energy is (6 × 600 × 24 + 591.56 × 96) J = 39.7749 Wh. The SRS prints
	 * 39.78, which is 0.013 % more: as much as 0.0025 s of activity, less than any rule of the tables
	 * could make. Its figures come from another program, and no duration is bent to meet them.
	 */
	@Test
	void theValuesAreThoseThatFollowFromTable42() {
		RunResults ac2 = runToTheEnd(5, 5);
		RunResults ac3 = runToTheEnd(10, 3);

		assertEquals(173.28, ac2.averageLeadTimeSeconds().orElseThrow(), 0.005);
		assertEquals(16.88, ac2.totalEnergyWh(), 0.005);
		assertEquals("[2.14, 2.88, 2.10, 3.17, 2.88, 3.71]", ac2.energyPerMachineWh().values().stream()
				.map(value -> String.format(Locale.ROOT, "%.2f", value)).toList().toString());
		assertEquals((6 * 600 * 24 + 591.56 * (120 - 24)) / 3600, ac3.totalEnergyWh(), 1e-9);
		assertEquals(3, ac3.completedPackages());
		assertEquals(4, ac3.generatedPackages());
	}

	/** Closer than asked too: AC-4 to AC-6 to the printed decimals, every count and every event. */
	@Test
	void theThermalValuesAreMetToThePrintedDecimals() {
		RunResults ac4 = runToTheEnd(60, 1.5);
		RunResults ac5 = runToTheEnd(150, 1.0);
		SimulationEngine fast = new SimulationEngine(parameters(1440, 2.5)
				.withMultiplier(Machine.VACUUM_GRIPPER_01, 2.0).withMultiplier(Machine.VACUUM_GRIPPER_02, 2.0),
				new Random());
		fast.advanceTo(minutes(1440));
		RunResults ac6 = fast.results();

		assertEquals(List.of(40L, 36L, 33L), counts(ac4));
		assertEquals(293.40, ac4.totalEnergyWh(), 0.005);
		assertEquals(36.00, ac4.realThroughput(), 0.005);
		assertEquals(1.67, ac4.realTimePerPackage(), 0.005);
		assertEquals(List.of(36), ac4.packagesPerHour());
		assertEquals(List.of(0, 0, 0, 2, 0, 0), List.copyOf(ac4.overheatingEvents().values()));

		assertEquals(List.of(150L, 86L, 83L), counts(ac5));
		assertEquals(731.10, ac5.totalEnergyWh(), 0.005);
		assertEquals(List.of(36, 34, 16), ac5.packagesPerHour());
		assertEquals(List.of(0, 1, 1, 5, 1, 1), List.copyOf(ac5.overheatingEvents().values()));

		assertEquals(List.of(576L, 576L, 576L), counts(ac6));
		assertEquals(5578.14, ac6.totalEnergyWh(), 0.005);
		assertEquals(List.of(0, 4, 4, 32, 4, 4), List.copyOf(ac6.overheatingEvents().values()));
	}

	/** Expected, generated and completed packages. */
	private static List<Long> counts(RunResults results) {
		return List.of(results.expectedPackages(), (long) results.generatedPackages(),
				(long) results.completedPackages());
	}

	private static RunResults runToTheEnd(int minutes, double interval) {
		SimulationEngine engine = new SimulationEngine(parameters(minutes, interval), new Random());
		engine.advanceTo(minutes(minutes));
		assertTrue(engine.ended());
		return engine.results();
	}

	private static void assertCount(String what, long expected, long actual) {
		double tolerance = Math.max(1, 0.05 * expected);
		assertTrue(Math.abs(actual - expected) <= tolerance, what + ": expected " + expected + " ± " + tolerance
				+ ", got " + actual);
	}

	private static void assertWithin5Percent(String what, double expected, double actual) {
		assertTrue(Math.abs(actual - expected) <= 0.05 * expected, what + ": expected " + expected + " ± 5 %, got "
				+ actual);
	}

	private static void assertPackagesPerHour(List<Integer> expected, RunResults results) {
		assertEquals(expected.size(), results.packagesPerHour().size(), results.packagesPerHour().toString());
		for (int hour = 0; hour < expected.size(); hour++) {
			assertCount("packages in hour " + hour, expected.get(hour), results.packagesPerHour().get(hour));
		}
	}

	/** Per machine, in process order, each ± 1. */
	private static void assertOverheating(List<Integer> expected, RunResults results) {
		for (Machine machine : Machine.values()) {
			int actual = results.overheatingEvents().get(machine);
			assertTrue(Math.abs(actual - expected.get(machine.ordinal())) <= 1, "overheating events of "
					+ machine.machineName() + ": expected " + expected.get(machine.ordinal()) + " ± 1, got " + actual);
		}
	}

	/** Prints what the engine gives, for the report of a run. */
	private static void print(String criterion, RunResults results) {
		System.out.println(criterion + ": expected " + results.expectedPackages() + ", generated "
				+ results.generatedPackages() + ", completed " + results.completedPackages() + ", per hour "
				+ (results.packagesPerHour().size() > 5 ? "..." : results.packagesPerHour()) + ", total "
				+ String.format(Locale.ROOT, "%.4f Wh, real time per package %.4f min", results.totalEnergyWh(),
						results.realTimePerPackage())
				+ ", overheating " + results.overheatingEvents().values());
	}

	private static void assertNoOverheating(RunResults results) {
		assertEquals(List.of(0, 0, 0, 0, 0, 0), List.copyOf(results.overheatingEvents().values()));
	}
}
