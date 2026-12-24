package com.SE.Vibe.Coding_Base.optimization;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.EnumSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Random;
import java.util.Set;
import java.util.function.IntToDoubleFunction;

import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunParametersParser;
import com.SE.Vibe.Coding_Base.twin.Machine;

import org.junit.jupiter.api.Test;

/** OPT-3 on runs made by hand and with scripted random numbers. */
class OptimizerTest {

	/** T = 1 day 2 h 3 min, s = 7, g = 2.0, multipliers in process order 1.1 to 1.6. */
	private static final RunParameters RUN = RunParametersParser.parse("{\"simulationDays\":1,"
			+ "\"simulationHours\":2,\"simulationMinutes\":3,\"speedMultiplier\":7,"
			+ "\"packageGenerationInterval\":2.0,\"machinePowerMultipliers\":{\"SortingLine01\":1.1,"
			+ "\"VacuumGripper02\":1.2,\"ConveyorBelt01\":1.3,\"VacuumGripper01\":1.4,"
			+ "\"MultiProcessing01\":1.5,\"HighBay01\":1.6}}");

	/** The run's vector: g, SortingLine01, ConveyorBelt01, VacuumGripper01 and 02, MultiProcessing01, HighBay01. */
	private static final int[] RUN_VECTOR = { 20, 11, 13, 14, 12, 15, 16 };

	private static final Set<Machine> NONE = EnumSet.noneOf(Machine.class);
	private static final Set<Machine> ALL = EnumSet.allOf(Machine.class);

	/** A vector of the given g with every multiplier 1.0. */
	private static int[] vector(int g) {
		return new int[] { g, 10, 10, 10, 10, 10, 10 };
	}

	/** Gives the numbers a script says, and counts how many were asked for. */
	private static final class Scripted extends Random {

		private static final long serialVersionUID = 1;

		private final transient IntToDoubleFunction script;
		private int draws;

		Scripted(IntToDoubleFunction script) {
			this.script = script;
		}

		@Override
		public double nextDouble() {
			return script.applyAsDouble(draws++);
		}
	}

	/** The number that makes a draw from the range give these tenths. */
	private static double toDraw(int tenths, int lowest, int highest) {
		return (double) (tenths - lowest) / (highest - lowest);
	}

	// ---- Nearest runs and predictions ----

	/**
	 * Seen from g = 2.0 the runs are 0.1, 0.2, 0.3, 0.4, 0.5 and 3.0 away; the sixth, with 600 packages in
	 * its hour, is left out.
	 */
	@Test
	void theMeanOfTheFiveNearestRuns() {
		PastRuns past = PastRuns.builder()
				.add(vector(50), 60, 600, 6000)
				.add(vector(21), 60, 10, 100)
				.add(vector(18), 120, 40, 400)   // 20 packages and 200 Wh per hour
				.add(vector(23), 30, 15, 150)    // 30 and 300
				.add(vector(16), 60, 40, 400)
				.add(vector(25), 90, 75, 750)    // 50 and 500
				.build();

		Predictions predicted = Optimizer.predict(vector(20), past);

		assertEquals(30.0, predicted.packagesPerHour(), 1e-9);
		assertEquals(300.0, predicted.energyPerHourWh(), 1e-9);
		assertEquals(10.0, predicted.energyPerPackageWh(), 1e-9);
	}

	/** Every part of the vector counts, as a straight distance: 3² + 4² is farther than 4² and nearer than 6². */
	@Test
	void theDistanceUsesEveryPartOfTheVector() {
		PastRuns.Builder past = PastRuns.builder();
		for (int part = 0; part < PastRuns.VECTOR_LENGTH; part++) {
			int[] other = vector(20);
			other[part] += 4;
			past.add(other, 60, 1, 1);
		}
		int[] both = vector(23);
		both[3] += 4;
		past.add(both, 60, 1, 1);

		PastRuns runs = past.build();

		for (int part = 0; part < PastRuns.VECTOR_LENGTH; part++) {
			assertEquals(16, runs.squaredDistance(part, vector(20)), "part " + part);
		}
		assertEquals(25, runs.squaredDistance(PastRuns.VECTOR_LENGTH, vector(20)));
	}

	/**
	 * Four runs are nearest; the fifth place is between two that are exactly as far, one below and one
	 * above the candidate's g. In binary decimals 2.0 − 1.7 and 2.3 − 2.0 differ; in tenths they do not.
	 */
	@Test
	void ofEquallyDistantRunsTheOneWithTheLowerIdCounts() {
		PastRuns.Builder past = PastRuns.builder();
		for (int i = 0; i < 4; i++) {
			past.add(vector(20), 60, 10, 10);
		}
		PastRuns runs = past.add(vector(23), 60, 60, 10).add(vector(17), 60, 110, 10).build();

		assertEquals((40 + 60) / 5.0, Optimizer.predict(vector(20), runs).packagesPerHour());
	}

	/**
	 * Here the two equally distant runs are held before the four nearer ones arrive: the one that has to
	 * make room is the one with the higher ID.
	 */
	@Test
	void ofEquallyDistantHeldRunsTheOneWithTheHigherIdMakesRoom() {
		PastRuns.Builder past = PastRuns.builder().add(vector(23), 60, 60, 10).add(vector(17), 60, 110, 10);
		for (int i = 0; i < 4; i++) {
			past.add(vector(20), 60, 10, 10);
		}

		assertEquals((40 + 60) / 5.0, Optimizer.predict(vector(20), past.build()).packagesPerHour());
	}

	/** A nearer run added later still replaces the farthest, also when all five are already held. */
	@Test
	void aLaterNearerRunTakesThePlaceOfTheFarthest() {
		PastRuns.Builder past = PastRuns.builder();
		for (int g : new int[] { 30, 29, 28, 27, 26 }) {
			past.add(vector(g), 60, 100, 0);
		}
		for (int i = 0; i < 5; i++) {
			past.add(vector(20), 60, i + 1, 0);
		}

		assertEquals(3.0, Optimizer.predict(vector(20), past.build()).packagesPerHour());
	}

	@Test
	void withFewerThanFiveRunsAllOfThemCount() {
		PastRuns past = PastRuns.builder()
				.add(vector(10), 60, 10, 100)
				.add(vector(50), 60, 20, 200)
				.add(vector(30), 60, 36, 330)
				.build();

		Predictions predicted = Optimizer.predict(vector(20), past);

		assertEquals(22.0, predicted.packagesPerHour(), 1e-9);
		assertEquals(210.0, predicted.energyPerHourWh(), 1e-9);
		assertEquals(210.0 / 22, predicted.energyPerPackageWh(), 1e-9);
	}

	@Test
	void withoutAnyRunEveryPredictionIsZero() {
		assertEquals(new Predictions(0, 0, 0), Optimizer.predict(vector(20), PastRuns.builder().build()));
	}

	@Test
	void withoutPackagesTheEnergyPerPackageIsZero() {
		PastRuns past = PastRuns.builder().add(vector(20), 60, 0, 120).build();

		assertEquals(new Predictions(0, 120, 0), Optimizer.predict(vector(20), past));
	}

	// ---- Candidates ----

	@Test
	void thereAreAThousandCandidatesDrawnInTheOrderOfTheVector() {
		// The i-th draw of a candidate gives the i-th of these values.
		int[] wanted = { 31, 6, 7, 8, 9, 17, 19 };
		Scripted random = new Scripted(draw -> draw % 7 == 0 ? toDraw(wanted[0], 10, 50)
				: toDraw(wanted[draw % 7], 5, 20));

		List<int[]> candidates = Optimizer.candidates(RUN_VECTOR, false, NONE, random);

		assertEquals(1_000, candidates.size());
		assertEquals(7_000, random.draws);
		candidates.forEach(candidate -> assertArrayEquals(wanted, candidate));
	}

	/** With g, ConveyorBelt01 (third) and VacuumGripper02 (fifth in the vector) fixed, four values are drawn. */
	@Test
	void fixedValuesAreTheRunsAndDrawNothing() {
		int[] wanted = { 6, 8, 17, 19 };
		Scripted random = new Scripted(draw -> toDraw(wanted[draw % 4], 5, 20));

		List<int[]> candidates = Optimizer.candidates(RUN_VECTOR, true,
				EnumSet.of(Machine.CONVEYOR_BELT_01, Machine.VACUUM_GRIPPER_02), random);

		assertEquals(4_000, random.draws);
		candidates.forEach(candidate -> assertArrayEquals(new int[] { 20, 6, 13, 8, 12, 17, 19 }, candidate));
	}

	/** Rounded to the nearest tenth, so that a range reaches both of its ends. */
	@Test
	void aDrawIsRoundedToOneDecimalAndReachesBothEnds() {
		assertDraws(0.0, 10, 5);
		assertDraws(Math.nextDown(1.0), 50, 20);
		// 1.0 + 0.012 × 4.0 = 1.048 and 0.5 + 0.012 × 1.5 = 0.518.
		assertDraws(0.012, 10, 5);
		// 1.052 and 0.5195.
		assertDraws(0.013, 11, 5);
		// 3.0 and 1.25, which rounds up.
		assertDraws(0.5, 30, 13);
	}

	private static void assertDraws(double number, int interval, int multiplier) {
		int[] candidate = Optimizer.candidates(RUN_VECTOR, false, NONE, new Scripted(draw -> number)).get(0);

		assertEquals(interval, candidate[0], "g for " + number);
		for (int i = 1; i < candidate.length; i++) {
			assertEquals(multiplier, candidate[i], "multiplier for " + number);
		}
	}

	@Test
	void randomCandidatesCoverTheRangesOfEveryFreeValue() {
		List<int[]> candidates = Optimizer.candidates(RUN_VECTOR, false, NONE, new Random(5));

		for (int part = 0; part < PastRuns.VECTOR_LENGTH; part++) {
			int index = part;
			int lowest = candidates.stream().mapToInt(candidate -> candidate[index]).min().orElseThrow();
			int highest = candidates.stream().mapToInt(candidate -> candidate[index]).max().orElseThrow();
			assertEquals(part == 0 ? 10 : 5, lowest, "part " + part);
			assertEquals(part == 0 ? 50 : 20, highest, "part " + part);
		}
	}

	// ---- The best of each goal ----

	/** Runs of one hour whose packages and energy differ from goal to goal. */
	private static PastRuns variedRuns() {
		PastRuns.Builder past = PastRuns.builder();
		Random random = new Random(11);
		for (int i = 0; i < 40; i++) {
			int[] vector = vector(10 + random.nextInt(41));
			for (int part = 1; part < vector.length; part++) {
				vector[part] = 5 + random.nextInt(16);
			}
			past.add(vector, 60, 1 + random.nextInt(60), 50 + random.nextInt(900));
		}
		return past.build();
	}

	@Test
	void everyGoalGetsTheBestOfAllCandidates() {
		PastRuns past = variedRuns();

		List<Suggestion> suggestions = Optimizer.suggest(RUN, false, NONE, past, new Random(3));

		// The same seed gives the same candidates again, to compare against.
		List<int[]> candidates = Optimizer.candidates(RUN_VECTOR, false, NONE, new Random(3));
		List<Predictions> all = candidates.stream().map(candidate -> Optimizer.predict(candidate, past)).toList();
		assertEquals(List.of(Goal.values()), suggestions.stream().map(Suggestion::goal).toList());
		for (Suggestion suggestion : suggestions) {
			Goal goal = suggestion.goal();
			assertTrue(all.stream().noneMatch(other -> goal.better(other, suggestion.predictions())), goal.name());
			// The first candidate with that prediction is the one suggested.
			int first = 0;
			while (goal.better(suggestion.predictions(), all.get(first))) {
				first++;
			}
			assertArrayEquals(candidates.get(first), Optimizer.vector(suggestion.parameters()), goal.name());
			assertEquals(all.get(first), suggestion.predictions(), goal.name());
		}
		// The runs are varied enough for the goals to disagree.
		assertNotEquals(suggestions.get(0).parameters(), suggestions.get(1).parameters());
	}

	@Test
	void theGoalsAreMostPackagesLeastEnergyAndLeastEnergyPerPackage() {
		Predictions busy = new Predictions(40, 400, 10);
		Predictions frugal = new Predictions(10, 200, 20);

		assertTrue(Goal.MAX_PACKAGES_PER_HOUR.better(busy, frugal));
		assertTrue(Goal.MIN_ENERGY_PER_HOUR.better(frugal, busy));
		assertTrue(Goal.MIN_ENERGY_PER_PACKAGE.better(busy, frugal));
		for (Goal goal : Goal.values()) {
			assertTrue(!goal.better(busy, busy), goal.name());
		}
	}

	/** Of candidates that all predict the same, every goal takes the first. */
	@Test
	void aTieGoesToTheEarlierCandidate() {
		PastRuns past = PastRuns.builder().add(vector(20), 60, 30, 300).build();
		// Each candidate draws a g of its own, so that they can be told apart.
		Scripted random = new Scripted(draw -> draw % 7 == 0 ? toDraw(10 + (draw / 7 + 13) % 41, 10, 50) : 0.0);

		List<Suggestion> suggestions = Optimizer.suggest(RUN, false, NONE, past, random);

		suggestions.forEach(suggestion -> assertEquals(23, suggestion.parameters().packageIntervalTenths()));
	}

	/**
	 * Both candidates have the same five runs nearest, in opposite order of distance. Added in that order,
	 * the rates 0.1, 0.2 and 0.3 give 0.6000000000000001 one way and 0.6 the other.
	 */
	@Test
	void theSameRunsGiveTheSamePredictionInWhateverOrderTheyAreNearest() {
		double[] rates = { 0.1, 0.2, 0.3, 0.0, 0.0 };
		assertNotEquals((rates[0] + rates[1]) + rates[2], (rates[2] + rates[1]) + rates[0]);
		PastRuns.Builder past = PastRuns.builder();
		for (int i = 0; i < rates.length; i++) {
			// Ten hours with 1, 2 and 3 packages; the energy is the same fraction.
			past.add(vector(20 + i), 600, (int) Math.round(rates[i] * 10), rates[i] * 10);
		}
		PastRuns runs = past.build();

		assertEquals(Optimizer.predict(vector(19), runs), Optimizer.predict(vector(25), runs));
		// And so the earlier of the two wins, whichever of them it is.
		for (int[] order : new int[][] { { 19, 25 }, { 25, 19 } }) {
			Scripted random = new Scripted(draw -> draw % 7 == 0 ? toDraw(order[Math.min(draw / 7, 1)], 10, 50)
					: toDraw(10, 5, 20));

			Optimizer.suggest(RUN, false, NONE, runs, random).forEach(suggestion -> assertEquals(order[0],
					suggestion.parameters().packageIntervalTenths(), suggestion.goal().name()));
		}
	}

	@Test
	void everySuggestionKeepsTheDurationAndSpeedOfTheRun() {
		List<Suggestion> suggestions = Optimizer.suggest(RUN, false, NONE, variedRuns(), new Random(3));

		for (Suggestion suggestion : suggestions) {
			RunParameters parameters = suggestion.parameters();
			assertEquals(1, parameters.simulationDays());
			assertEquals(2, parameters.simulationHours());
			assertEquals(3, parameters.simulationMinutes());
			assertEquals(7, parameters.speedMultiplier());
		}
	}

	@Test
	void withEverythingFixedEverySuggestionIsTheRunAndNothingIsDrawn() {
		Scripted random = new Scripted(draw -> {
			throw new AssertionError("nothing is free");
		});

		List<Suggestion> suggestions = Optimizer.suggest(RUN, true, ALL, variedRuns(), random);

		assertEquals(3, suggestions.size());
		suggestions.forEach(suggestion -> assertEquals(RUN, suggestion.parameters()));
	}

	@Test
	void fixedMachinesAreTheRunsInEverySuggestionAndTheOthersVary() {
		Set<Machine> fixed = EnumSet.of(Machine.HIGH_BAY_01, Machine.SORTING_LINE_01);
		List<int[]> candidates = Optimizer.candidates(RUN_VECTOR, false, fixed, new Random(9));

		for (int part = 0; part < PastRuns.VECTOR_LENGTH; part++) {
			int index = part;
			Set<Integer> values = new LinkedHashSet<>(new ArrayList<>(
					candidates.stream().map(candidate -> candidate[index]).toList()));
			if (part == 1 || part == 6) {
				assertEquals(Set.of(RUN_VECTOR[part]), values, "part " + part);
			}
			else {
				assertEquals(part == 0 ? 41 : 16, values.size(), "part " + part);
			}
		}
	}
}
