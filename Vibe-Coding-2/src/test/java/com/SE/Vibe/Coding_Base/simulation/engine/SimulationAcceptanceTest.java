package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Simulations.parameters;
import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.within;

import java.util.EnumMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.stream.Collectors;

import com.SE.Vibe.Coding_Base.twin.Machine;
import org.assertj.core.data.Offset;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

/**
 * The acceptance criteria of SRS chapter 7 for the simulation, with every mi at
 * 1.0 and each run to its end. The speed multiplier s of a criterion does not
 * reach the model. The expected values and tolerances are the SRS's; a mismatch
 * means the model is wrong, not that a tolerance is too tight.
 */
class SimulationAcceptanceTest {

	/** Package counts: within 1 or 5 %, whichever is more. */
	private static Offset<Integer> countTolerance(int expected) {
		return within(Math.max(1, (int) Math.floor(expected * 0.05)));
	}

	/** Energies and times: within 5 %. */
	private static Offset<Double> fivePercentOf(double expected) {
		return Offset.offset(expected * 0.05);
	}

	private static void assertCounts(RunResults results, int expected, int generated, int completed) {
		assertThat((int) results.expectedPackages()).as("expected packages").isCloseTo(expected,
				countTolerance(expected));
		assertThat(results.generatedPackages()).as("generated packages").isCloseTo(generated,
				countTolerance(generated));
		assertThat(results.completedPackages()).as("completed packages").isCloseTo(completed,
				countTolerance(completed));
	}

	private static void assertEnergy(String what, double actual, double expected) {
		assertThat(actual).as(what).isCloseTo(expected, fivePercentOf(expected));
	}

	private static void assertNoOverheating(RunResults results) {
		assertThat(results.machines()).extracting(RunResults.MachineResult::overheatingCounter).containsOnly(0);
	}

	/** Several seeds, as the values must not depend on the colours drawn. */
	@ParameterizedTest
	@ValueSource(longs = { 1, 2, 3 })
	void ac2(long seed) {
		RunResults results = Simulations.finished(parameters(5, 5, 1.0), seed).results();
		print("AC-2", results);

		assertCounts(results, 1, 1, 1);
		assertThat(results.averageLeadTimeSeconds()).isPresent();
		assertThat(results.averageLeadTimeSeconds().getAsDouble()).as("average lead time, s")
				.isCloseTo(173.28, fivePercentOf(173.28));
		assertEnergy("total energy, Wh", results.totalEnergyWh(), 16.88);
		double[] perMachine = { 2.14, 2.88, 2.10, 3.17, 2.88, 3.71 };
		for (Machine machine : Machine.values()) {
			assertEnergy(machine.machineName() + " energy, Wh", results.machines().get(machine.ordinal()).energyWh(),
					perMachine[machine.ordinal()]);
		}
		// Counts of receipts, which have no tolerance to speak of in such a run.
		assertThat(results.machines()).extracting(RunResults.MachineResult::processedSteps)
				.containsExactly(1, 1, 1, 2, 1, 1);
		assertNoOverheating(results);
	}

	@ParameterizedTest
	@ValueSource(longs = { 1, 2, 3 })
	void ac3(long seed) {
		RunResults results = Simulations.finished(parameters(10, 3, 1.0), seed).results();
		print("AC-3", results);

		assertCounts(results, 4, 4, 3);
		assertThat(results.expectedPackages()).as("expected packages are computed, not simulated").isEqualTo(4);
		assertEnergy("total energy, Wh", results.totalEnergyWh(), 39.78);
		assertNoOverheating(results);
	}

	@ParameterizedTest
	@ValueSource(longs = { 1, 2, 3 })
	void ac4(long seed) {
		RunResults results = Simulations.finished(parameters(60, 1.5, 1.0), seed).results();
		print("AC-4", results);

		assertCounts(results, 40, 36, 33);
		assertPackagesPerHour(results, 36);
		assertThat(results.realThroughput()).as("real throughput, packages/h")
				.isCloseTo(36.00, fivePercentOf(36.00));
		assertThat(results.realTimePerPackage()).as("real time per package, min")
				.isCloseTo(1.67, fivePercentOf(1.67));
		assertEnergy("total energy, Wh", results.totalEnergyWh(), 293.40);
		// Two events, both at VacuumGripper01.
		assertOverheating(results, 0, 0, 0, 2, 0, 0);
	}

	@ParameterizedTest
	@ValueSource(longs = { 1, 2, 3 })
	void ac5(long seed) {
		RunResults results = Simulations.finished(parameters(150, 1.0, 1.0), seed).results();
		print("AC-5", results);

		assertCounts(results, 150, 86, 83);
		assertPackagesPerHour(results, 36, 34, 16);
		assertEnergy("total energy, Wh", results.totalEnergyWh(), 731.10);
		assertOverheating(results, 0, 1, 1, 5, 1, 1);
	}

	@ParameterizedTest
	@ValueSource(longs = { 1, 2, 3 })
	void ac6(long seed) {
		Map<Machine, Double> multipliers = new EnumMap<>(Machine.class);
		for (Machine machine : Machine.values()) {
			multipliers.put(machine, 1.0);
		}
		multipliers.put(Machine.VACUUM_GRIPPER_01, 2.0);
		multipliers.put(Machine.VACUUM_GRIPPER_02, 2.0);
		RunResults results = Simulations.finished(SimulationParameters.of(1_440, 2.5, multipliers), seed).results();
		print("AC-6", results);

		assertCounts(results, 576, 576, 576);
		assertEnergy("total energy, Wh", results.totalEnergyWh(), 5578.14);
		assertOverheating(results, 0, 4, 4, 32, 4, 4);
	}

	private static void assertPackagesPerHour(RunResults results, int... expected) {
		assertThat(results.packagesPerHour()).as("packages per hour").hasSize(expected.length);
		for (int hour = 0; hour < expected.length; hour++) {
			assertThat(results.packagesPerHour().get(hour)).as("packages in hour %d", hour)
					.isCloseTo(expected[hour], countTolerance(expected[hour]));
		}
	}

	/** Overheating events: within 1 for each machine, in process order. */
	private static void assertOverheating(RunResults results, int... expected) {
		for (Machine machine : Machine.values()) {
			assertThat(results.machines().get(machine.ordinal()).overheatingCounter())
					.as("overheating events of " + machine.machineName())
					.isCloseTo(expected[machine.ordinal()], within(1));
		}
	}

	/** The values behind AC-2 to two decimals, as the SRS gives them. */
	@Test
	void ac2ToTheDecimalsOfTheSrs() {
		RunResults results = Simulations.finished(parameters(5, 5, 1.0), 1).results();

		assertThat(twoDecimals(results.averageLeadTimeSeconds().getAsDouble())).isEqualTo("173.28");
		assertThat(twoDecimals(results.totalEnergyWh())).isEqualTo("16.88");
		assertThat(results.machines().stream().map(machine -> twoDecimals(machine.energyWh())))
				.containsExactly("2.14", "2.88", "2.10", "3.17", "2.88", "3.71");
	}

	private static String twoDecimals(double value) {
		return String.format(Locale.ROOT, "%.2f", value);
	}

	private static void print(String criterion, RunResults results) {
		List<String> energies = results.machines().stream().map(machine -> twoDecimals(machine.energyWh())).toList();
		System.out.println(criterion + ": expected " + results.expectedPackages() + ", generated "
				+ results.generatedPackages() + ", completed " + results.completedPackages() + ", lead time "
				+ (results.averageLeadTimeSeconds().isPresent()
						? twoDecimals(results.averageLeadTimeSeconds().getAsDouble()) + " s" : "-")
				+ ", total " + twoDecimals(results.totalEnergyWh()) + " Wh, per machine " + energies
				+ ", processed " + results.machines().stream().map(m -> String.valueOf(m.processedSteps()))
						.collect(Collectors.joining(", "))
				+ ", per hour " + results.packagesPerHour().stream().limit(4).toList() + ", real throughput "
				+ twoDecimals(results.realThroughput()) + ", real time per package "
				+ twoDecimals(results.realTimePerPackage()) + " min, events "
				+ results.machines().stream().map(m -> String.valueOf(m.overheatingCounter()))
						.collect(Collectors.joining(", ")));
	}
}
