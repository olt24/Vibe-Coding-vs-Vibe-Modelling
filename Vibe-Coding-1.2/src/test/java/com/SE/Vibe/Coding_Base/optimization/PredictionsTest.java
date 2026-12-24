package com.SE.Vibe.Coding_Base.optimization;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;

import org.junit.jupiter.api.Test;

/** OPT-3 steps 2 to 4, with expectations worked out by hand. */
class PredictionsTest {

	/** A vector with this g, in tenths, and every m = 1.0. */
	private static int[] g(int tenths) {
		return new int[] { tenths, 10, 10, 10, 10, 10, 10 };
	}

	private static PastRun run(long id, int[] vector, int minutes, long generated, double energy) {
		return new PastRun(id, vector, generated, energy, minutes);
	}

	/** A run of one hour, so that its packages and energy are also its figures per hour. */
	private static PastRun hour(long id, int tenths, long generated, double energy) {
		return run(id, g(tenths), 60, generated, energy);
	}

	private static Predictor predictor(List<int[]> candidates, List<PastRun> runs) {
		Predictor predictor = new Predictor(candidates);
		runs.forEach(predictor::add);
		return predictor;
	}

	private static Prediction predictionAt(int[] candidate, PastRun... runs) {
		return predictor(List.of(candidate), List.of(runs)).prediction(0);
	}

	private static void assertPrediction(double packages, double energy, double perPackage, Prediction actual) {
		assertEquals(new Prediction(packages, energy, perPackage), actual);
	}

	// ---- Nearest runs -----------------------------------------------------------

	@Test
	void predictsFromExactlyTheFiveNearestRunsInWhateverOrderTheyCome() {
		List<PastRun> runs = new ArrayList<>();
		for (int i = 1; i <= 7; i++) {
			runs.add(hour(i, 10 + i, 10L * i, 100.0 * i));
		}
		// The nearest to g = 1.0 are runs 1 to 5: 30 packages and 300 Wh per hour, 10 Wh per package.
		for (int turn = 0; turn < 4; turn++) {
			assertPrediction(30, 300, 10, predictor(List.of(g(10)), runs).prediction(0));
			Collections.rotate(runs, 3);
			Collections.reverse(runs);
		}
	}

	@Test
	void theDistanceIsEuclideanOverAllSevenPlaces() {
		PastRun[] same = new PastRun[4];
		for (int i = 0; i < 4; i++) {
			same[i] = hour(i + 1, 10, 0, 0);
		}
		// 0.3 apart in one place is a square of 9; 0.2 apart in two places, 8. Summing the differences
		// would give 3 and 4 and choose the other.
		PastRun inOnePlace = run(5, new int[] { 10, 10, 10, 10, 10, 10, 13 }, 60, 500, 0);
		PastRun inTwoPlaces = run(6, new int[] { 10, 12, 10, 10, 10, 12, 10 }, 60, 50, 0);

		Prediction prediction = predictionAt(g(10), same[0], same[1], same[2], same[3], inOnePlace, inTwoPlaces);

		assertEquals(10, prediction.packagesPerHour());
	}

	@Test
	void ofEquallyDistantRunsTheOneWithTheLowerIdTakesTheFifthPlace() {
		List<PastRun> runs = new ArrayList<>();
		for (long id : new long[] { 1, 2, 4, 5 }) {
			runs.add(hour(id, 20, 0, 0));
		}
		// Both 0.1 away, one on each side.
		PastRun lower = hour(3, 21, 50, 0);
		PastRun higher = hour(8, 19, 500, 0);

		for (List<PastRun> pair : List.of(List.of(lower, higher), List.of(higher, lower))) {
			List<PastRun> all = new ArrayList<>(runs);
			all.addAll(pair);
			assertEquals(10, predictor(List.of(g(20)), all).prediction(0).packagesPerHour(), pair.toString());
			// Also when the two come before the nearer ones.
			Collections.reverse(all);
			assertEquals(10, predictor(List.of(g(20)), all).prediction(0).packagesPerHour(), pair.toString());
		}
	}

	@Test
	void withFewerThanFiveRunsAllAreUsed() {
		assertPrediction(20, 200, 10, predictionAt(g(10), hour(1, 10, 10, 100), hour(2, 50, 30, 300)));
		assertPrediction(7, 14, 2, predictionAt(g(10), hour(1, 50, 7, 14)));
	}

	@Test
	void eachCandidateHasItsOwnNearestRuns() {
		List<PastRun> runs = new ArrayList<>();
		for (int i = 0; i < 5; i++) {
			runs.add(hour(i + 1, 10, 10, 10));
			runs.add(hour(i + 11, 50, 70, 140));
		}

		Predictor predictor = predictor(List.of(g(12), g(48)), runs);

		assertPrediction(10, 10, 1, predictor.prediction(0));
		assertPrediction(70, 140, 2, predictor.prediction(1));
	}

	// ---- Predictions ------------------------------------------------------------

	@Test
	void dividesEachRunByItsOwnConfiguredDuration() {
		// 30 packages in 1 h and 120 in 2 h: (30 + 60) / 2. 60 Wh in 1 h and 240 in 2 h: (60 + 120) / 2.
		assertPrediction(45, 90, 2,
				predictionAt(g(10), run(1, g(10), 60, 30, 60), run(2, g(10), 120, 120, 240)));
	}

	@Test
	void aStoppedRunCountsWithItsConfiguredDurationNotTheTimeItRan() {
		// Stopped long before its 600 min with 50 packages and 700 Wh.
		assertPrediction(5, 70, 14, predictionAt(g(10), run(1, g(10), 600, 50, 700)));
	}

	@Test
	void aRunWithoutResultsCountsAsNothing() {
		assertPrediction(30, 300, 10, predictionAt(g(10), hour(1, 10, 60, 600), run(2, g(10), 150, 0, 0)));
	}

	@Test
	void withoutAnyRunEveryPredictionIsZero() {
		Predictor predictor = new Predictor(List.of(g(10), g(30)));

		assertPrediction(0, 0, 0, predictor.prediction(0));
		assertPrediction(0, 0, 0, predictor.prediction(1));
		// Every candidate ties, so each goal gets the first.
		for (Goal goal : Goal.values()) {
			assertEquals(0, predictor.best().get(goal), goal.name());
		}
	}

	@Test
	void energyPerPackageIsZeroWhenNoPackagesArePredicted() {
		assertPrediction(0, 120, 0, predictionAt(g(10), hour(1, 10, 0, 120)));
	}

	@Test
	void candidatesWithTheSameFiguresPredictExactlyTheSameInWhateverOrderTheFiguresCome() {
		// As floating-point sums, 0.1 + 0.2 + 0.3 + 0 + 0 and 0 + 0 + 0.3 + 0.2 + 0.1 differ in their last bit.
		double[] energies = { 0.1, 0.2, 0.3, 0, 0 };
		List<PastRun> runs = new ArrayList<>();
		for (int i = 0; i < 5; i++) {
			runs.add(hour(i + 1, 10 + i, 1, energies[i]));
			runs.add(hour(i + 11, 50 - i, 1, energies[i]));
		}
		// The farthest of one cluster come first, so that the runs reach the two candidates differently.
		runs.sort((a, b) -> Long.compare(b.id(), a.id()));

		for (List<int[]> candidates : List.of(List.of(g(10), g(50)), List.of(g(50), g(10)))) {
			Predictor predictor = predictor(candidates, runs);

			assertEquals(predictor.prediction(0), predictor.prediction(1));
			assertEquals(0, predictor.best().get(Goal.MIN_ENERGY_PER_HOUR));
			assertEquals(0, predictor.best().get(Goal.MIN_ENERGY_PER_PACKAGE));
		}
	}

	// Different figures with exactly the same mean. As floating-point numbers they can come out apart,
	// which must not decide a tie (OPT-3 step 4: ties go to the earlier candidate).

	/** Two candidates, each with five runs of 150 min near it, with these packages and energies. */
	private static Predictor twoClusters(long[] firstPackages, double[] firstEnergies, long[] secondPackages,
			double[] secondEnergies) {
		List<PastRun> runs = new ArrayList<>();
		for (int i = 0; i < 5; i++) {
			runs.add(run(i + 1, g(10 + i), 150, firstPackages[i], firstEnergies[i]));
			runs.add(run(i + 11, g(50 - i), 150, secondPackages[i], secondEnergies[i]));
		}
		return predictor(List.of(g(10), g(50)), runs);
	}

	private static final double[] NO_ENERGY = new double[5];

	@Test
	void differentRunsWithTheSameMeanOfPackagesTie() {
		// Both 404 packages in 12.5 h: 32.32 per hour.
		Predictor predictor = twoClusters(new long[] { 80, 80, 80, 80, 84 }, NO_ENERGY,
				new long[] { 80, 81, 81, 81, 81 }, NO_ENERGY);

		assertEquals(predictor.prediction(0), predictor.prediction(1));
		assertEquals(32.32, predictor.prediction(0).packagesPerHour());
		assertEquals(0, predictor.best().get(Goal.MAX_PACKAGES_PER_HOUR));
	}

	@Test
	void differentRunsWithTheSameMeanOfEnergyTie() {
		long[] packages = { 1, 1, 1, 1, 1 };
		Predictor predictor = twoClusters(packages, new double[] { 80, 81, 81, 81, 81 }, packages,
				new double[] { 80, 80, 80, 80, 84 });

		assertEquals(predictor.prediction(0), predictor.prediction(1));
		assertEquals(32.32, predictor.prediction(0).energyPerHour());
		assertEquals(0, predictor.best().get(Goal.MIN_ENERGY_PER_HOUR));
	}

	@Test
	void differentRunsWithTheSameEnergyPerPackageTie() {
		// 3 Wh per package in both, from different amounts of each.
		Predictor predictor = twoClusters(new long[] { 80, 80, 80, 81, 82 },
				new double[] { 240, 240, 240, 243, 246 }, new long[] { 80, 80, 80, 80, 80 },
				new double[] { 240, 240, 240, 240, 240 });

		assertEquals(3, predictor.prediction(0).energyPerPackage());
		assertEquals(3, predictor.prediction(1).energyPerPackage());
		assertEquals(0, predictor.best().get(Goal.MIN_ENERGY_PER_PACKAGE));
	}

	@Test
	void theSmallestDifferenceStillDecides() {
		// One Wh in 525,600 min more or less, on figures a million times as large.
		Predictor predictor = twoClusters(new long[] { 500_000, 500_000, 500_000, 500_000, 500_000 },
				new double[] { 1e9, 1e9, 1e9, 1e9, 1e9 + 1 },
				new long[] { 500_000, 500_000, 500_000, 500_000, 500_001 },
				new double[] { 1e9, 1e9, 1e9, 1e9, 1e9 });

		assertEquals(Map.of(Goal.MAX_PACKAGES_PER_HOUR, 1, Goal.MIN_ENERGY_PER_HOUR, 1,
				Goal.MIN_ENERGY_PER_PACKAGE, 1), predictor.best());
	}

	// ---- Best candidate per goal ------------------------------------------------

	@Test
	void eachGoalGetsTheCandidateThatIsBestForIt() {
		List<PastRun> runs = new ArrayList<>();
		for (int i = 0; i < 5; i++) {
			runs.add(hour(i + 1, 10, 100, 1000)); // most packages; 10 Wh each
			runs.add(hour(i + 11, 30, 10, 200)); // least energy; 20 Wh each
			runs.add(hour(i + 21, 50, 50, 300)); // 6 Wh each
		}

		Map<Goal, Integer> best = predictor(List.of(g(10), g(30), g(50)), runs).best();

		assertEquals(Map.of(Goal.MAX_PACKAGES_PER_HOUR, 0, Goal.MIN_ENERGY_PER_HOUR, 1,
				Goal.MIN_ENERGY_PER_PACKAGE, 2), best);
		assertArrayEquals(new Goal[] { Goal.MAX_PACKAGES_PER_HOUR, Goal.MIN_ENERGY_PER_HOUR,
				Goal.MIN_ENERGY_PER_PACKAGE }, best.keySet().toArray(Goal[]::new));
	}

	@Test
	void ofEquallyGoodCandidatesTheEarlierWins() {
		// With one run, every candidate predicts the same, and the later ones are no better.
		Predictor predictor = predictor(List.of(g(40), g(11), g(11)), List.of(hour(1, 10, 5, 50)));

		for (Goal goal : Goal.values()) {
			assertEquals(0, predictor.best().get(goal), goal.name());
		}
	}

	@Test
	void aLaterCandidateWinsOnlyByBeingStrictlyBetter() {
		List<PastRun> runs = new ArrayList<>();
		for (int i = 0; i < 5; i++) {
			runs.add(hour(i + 1, 10, 10, 100));
			runs.add(hour(i + 11, 50, 20, 90));
		}

		Map<Goal, Integer> best = predictor(List.of(g(10), g(50), g(50), g(10)), runs).best();

		assertEquals(Map.of(Goal.MAX_PACKAGES_PER_HOUR, 1, Goal.MIN_ENERGY_PER_HOUR, 1,
				Goal.MIN_ENERGY_PER_PACKAGE, 1), best);
	}

	@Test
	void theConstantsAreThoseOfTheSpecification() {
		assertEquals(1000, OptimizationConstants.PREDICTION_RANDOM_SAMPLES);
		assertEquals(5, OptimizationConstants.K);
	}
}
