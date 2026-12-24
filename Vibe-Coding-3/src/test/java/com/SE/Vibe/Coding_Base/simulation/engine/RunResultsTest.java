package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.engine;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.minutes;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.mixedParameters;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.seconds;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import com.SE.Vibe.Coding_Base.twin.Machine;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

/** The results of SRS Table 4.3. */
class RunResultsTest {

	private static final double EXACT = 1e-9;

	/** Watt seconds to watt hours. */
	private static double wh(double joules) {
		return joules / 3600;
	}

	@Test
	void theMachinesUseExactly24WaitingAnd120Active() {
		SimulationEngine engine = engine(5, 5);

		engine.advanceTo(minutes(5));

		// The seconds each machine is active, from Table 4.2; the rest of 300 s it waits.
		double[] active = { 5.28, 33, 3.68, 44, 33, 64 };
		RunResults results = engine.results();
		double total = 0;
		for (Machine machine : Machine.values()) {
			double expected = wh(300 * 24 + active[machine.ordinal()] * (120 - 24));
			assertEquals(expected, results.energyPerMachineWh().get(machine), EXACT, machine.machineName());
			total += expected;
		}
		assertEquals(total, results.totalEnergyWh(), EXACT);
		assertEquals(results.totalEnergyWh(),
				results.energyPerMachineWh().values().stream().mapToDouble(Double::doubleValue).sum(), EXACT);
		assertEquals(total, results.energyPerPackageWh(), EXACT);
	}

	@Test
	void theEnergyOfAnActivityIsSplitAtTheMinuteBoundaries() {
		SimulationEngine engine = engine(5, 5);

		engine.advanceTo(minutes(5));

		List<Double> byMinute = engine.results().energyPerMinuteWh();
		assertEquals(5, byMinute.size());
		// In the first minute the machines are active for 66.68 s in all: MultiProcessing01 runs from
		// 52.28 s on, 7.72 s of it here.
		assertEquals(wh(6 * 60 * 24 + 66.68 * 96), byMinute.get(0), EXACT);
		// In the second, the rest of its run (25.28 s), 3 s of VacuumGripper01 and 31.72 s of HighBay01.
		assertEquals(wh(6 * 60 * 24 + 60 * 96), byMinute.get(1), EXACT);
		assertEquals(engine.results().totalEnergyWh(), sum(byMinute), EXACT);
		assertEquals(List.of(engine.results().totalEnergyWh()), engine.results().energyPerHourWh());
	}

	@Test
	void aPartialIntervalIsOneEntryAndAnEndedRunHasNoneAfterItsEnd() {
		SimulationEngine engine = engine(5, 5);
		assertEquals(List.of(), engine.results().energyPerMinuteWh());
		assertEquals(List.of(), engine.results().energyPerHourWh());

		engine.advanceTo(minutes(2));
		assertEquals(2, engine.results().energyPerMinuteWh().size(), "a boundary starts no entry yet");

		engine = engine(5, 5);
		engine.endAt(seconds(90));
		engine.advanceTo(minutes(5));

		List<Double> byMinute = engine.results().energyPerMinuteWh();
		assertEquals(2, byMinute.size());
		// From 60 to 90 s: 25.28 s of MultiProcessing01, 3 s of VacuumGripper01, 1.72 s of HighBay01.
		assertEquals(wh(6 * 30 * 24 + 30 * 96), byMinute.get(1), EXACT);
		assertEquals(1, engine.results().energyPerHourWh().size());
		assertEquals(sum(byMinute), engine.results().totalEnergyWh(), EXACT);
	}

	@Test
	void theSeriesHoldTheEnergyOfEachHourAndOfTheLatest300Minutes() {
		SimulationParameters parameters = mixedParameters(600, 1.0, 5);
		SimulationEngine engine = new SimulationEngine(parameters, new Random(5));
		// The energy of each minute, found in another way: from the total at its two ends.
		SimulationEngine other = new SimulationEngine(parameters, new Random(5));
		List<Double> byMinute = new ArrayList<>();
		double before = 0;
		for (int minute = 1; minute <= 300; minute++) {
			other.advanceTo(minutes(minute));
			byMinute.add(other.results().totalEnergyWh() - before);
			before = other.results().totalEnergyWh();
		}
		other.advanceTo(minutes(300.5));
		byMinute.add(other.results().totalEnergyWh() - before);

		engine.advanceTo(minutes(300));
		assertEquals(300, engine.results().energyPerMinuteWh().size());
		assertSeries(byMinute.subList(0, 300), engine.results().energyPerMinuteWh());

		engine.advanceTo(minutes(300.5));
		RunResults results = engine.results();
		assertSeries(byMinute.subList(1, 301), results.energyPerMinuteWh());
		assertEquals(6, results.energyPerHourWh().size());
		for (int hour = 0; hour < 5; hour++) {
			assertEquals(sum(byMinute.subList(60 * hour, 60 * hour + 60)), results.energyPerHourWh().get(hour), 1e-6);
		}
		assertEquals(byMinute.get(300), results.energyPerHourWh().get(5), 1e-6);
		assertEquals(results.totalEnergyWh(), sum(results.energyPerHourWh()), 1e-6);
	}

	private static void assertSeries(List<Double> expected, List<Double> actual) {
		assertEquals(expected.size(), actual.size());
		for (int i = 0; i < expected.size(); i++) {
			assertEquals(expected.get(i), actual.get(i), 1e-6, "entry " + i);
		}
	}

	@ParameterizedTest(name = "T = {0}, g = {1}")
	@CsvSource({
			// T, g, expected packages, estimated throughput, estimated minutes per package
			"3, 0.1, 30, 600, 0", "10, 3, 4, 24, 2", "60, 1.5, 40, 40, 1", "150, 1.0, 150, 60, 1",
			"5, 5, 1, 12, 5", "6, 5, 2, 20, 3", "1, 5, 1, 60, 1", "525600, 0.3, 1752000, 200, 0",
			"7, 0.7, 10, 85, 0", "21, 2.1, 10, 28, 2" })
	void theEstimatesFollowFromTAndGAlone(int minutes, double interval, long expected, long throughput,
			long timePerPackage) {
		RunResults results = engine(minutes, interval).results();

		assertEquals(expected, results.expectedPackages());
		assertEquals(throughput, results.estimatedThroughput());
		assertEquals(timePerPackage, results.estimatedTimePerPackage());
	}

	@Test
	void aRunStoppedEarlyIsStillMeasuredAgainstTheConfiguredDuration() {
		SimulationEngine engine = engine(60, 3);

		engine.endAt(minutes(5));

		RunResults results = engine.results();
		assertEquals(2, results.generatedPackages());
		assertEquals(20, results.expectedPackages());
		assertEquals(2.0, results.realThroughput(), EXACT);
		assertEquals(30.0, results.realTimePerPackage(), EXACT);
		assertEquals(results.totalEnergyWh() / 2, results.energyPerPackageWh(), EXACT);
	}

	@Test
	void packagesAreCountedByTheHourOfTheirCreationIncludingHoursWithout() {
		SimulationEngine engine = engine(300, 90);

		engine.advanceTo(minutes(300));

		// Created at 0, 90, 180 and 270 minutes.
		assertEquals(List.of(1, 1, 0, 1, 1), engine.results().packagesPerHour());

		SimulationEngine early = engine(300, 90);
		early.advanceTo(minutes(179));
		assertEquals(List.of(1, 1), early.results().packagesPerHour(), "up to the hour of the latest package");
	}

	@Test
	void aPackageCreatedOnTheHourBelongsToTheNewHour() {
		SimulationEngine engine = engine(120, 60);

		engine.advanceTo(minutes(120));

		assertEquals(List.of(1, 1), engine.results().packagesPerHour());
	}

	@Test
	void thePackagesByHourAndColourAddUpToThoseGenerated() {
		SimulationEngine engine = new SimulationEngine(mixedParameters(500, 1.1, 3), new Random(3));

		engine.advanceTo(minutes(500));

		RunResults results = engine.results();
		assertEquals(results.generatedPackages(),
				results.packagesPerHour().stream().mapToInt(Integer::intValue).sum());
		assertEquals(results.generatedPackages(),
				results.packagesPerColour().values().stream().mapToInt(Integer::intValue).sum());
		assertEquals(List.of(PackageColor.values()), List.copyOf(results.packagesPerColour().keySet()));
		assertEquals(results.generatedPackages(), engine.packages().size());
		assertEquals(results.completedPackages(),
				engine.packages().stream().filter(SimulatedPackage::completed).count());
	}

	@Test
	void theLeadTimeIsTheMeanOverCompletedPackagesAndAbsentWithoutOne() {
		SimulationEngine engine = engine(60, 4);
		engine.advanceTo(seconds(173));
		assertFalse(engine.results().averageLeadTimeSeconds().isPresent());

		engine.advanceTo(seconds(174));
		assertEquals(173.28, engine.results().averageLeadTimeSeconds().orElseThrow(), EXACT);

		engine.advanceTo(minutes(60));
		double mean = engine.packages().stream().filter(SimulatedPackage::completed)
				.mapToLong(parcel -> parcel.completedAtMicros() - parcel.createdAtMicros()).average()
				.orElseThrow() / 1e6;
		assertEquals(mean, engine.results().averageLeadTimeSeconds().orElseThrow(), EXACT);
		assertTrue(engine.results().completedPackages() > 5);
	}

	@Test
	void theProcessedStepsCountReceiptsAndVacuumGripper01CountsEachPackageTwice() {
		SimulationEngine engine = engine(5, 5);

		engine.advanceTo(minutes(5));

		assertEquals(List.of(1, 1, 1, 2, 1, 1), List.copyOf(engine.results().processedSteps().values()));
		assertEquals(List.of(Machine.values()), List.copyOf(engine.results().processedSteps().keySet()));
		assertEquals(List.of(0, 0, 0, 0, 0, 0), List.copyOf(engine.results().overheatingEvents().values()));
	}

	@Test
	void theResultsReadEarlierDoNotChange() {
		SimulationEngine engine = engine(120, 1);
		engine.advanceTo(minutes(30));
		RunResults early = engine.results();
		int generated = early.generatedPackages();
		List<Integer> perHour = List.copyOf(early.packagesPerHour());
		List<Double> perMinute = List.copyOf(early.energyPerMinuteWh());

		engine.advanceTo(minutes(120));

		assertEquals(generated, early.generatedPackages());
		assertEquals(perHour, early.packagesPerHour());
		assertEquals(perMinute, early.energyPerMinuteWh());
	}

	/** The longest run a user may start, with a package due every minute. */
	@Test
	void aRunOfAYearIsComputedQuickly() {
		SimulationEngine engine = engine(525_600, 1);

		long start = System.nanoTime();
		assertTimeoutPreemptively(Duration.ofSeconds(60), () -> engine.advanceTo(minutes(525_600)));
		long took = Duration.ofNanos(System.nanoTime() - start).toMillis();
		RunResults results = engine.results();

		System.out.println("a run of one year: " + results.generatedPackages() + " packages, computed in " + took
				+ " ms");
		assertTrue(engine.ended());
		assertEquals(8_760, results.energyPerHourWh().size());
		assertEquals(300, results.energyPerMinuteWh().size());
		assertEquals(results.totalEnergyWh(), sum(results.energyPerHourWh()), 0.01);
	}

	private static double sum(List<Double> values) {
		return values.stream().mapToDouble(Double::doubleValue).sum();
	}
}
