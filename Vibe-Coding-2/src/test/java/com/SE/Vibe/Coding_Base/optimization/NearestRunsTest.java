package com.SE.Vibe.Coding_Base.optimization;

import static org.assertj.core.api.Assertions.assertThat;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

import org.assertj.core.data.Offset;
import org.junit.jupiter.api.Test;

/** SRS OPT-3, steps 2 and 3, with numbers that can be worked out by hand. */
class NearestRunsTest {

	private static final Offset<Double> EXACT = Offset.offset(1e-9);

	/** Every value 1.0, in tenths. */
	private static int[] ones() {
		int[] vector = new int[7];
		Arrays.fill(vector, 10);
		return vector;
	}

	/** All 1.0 but for these places, given as pairs of place and tenths. */
	private static int[] vector(int... changes) {
		int[] vector = ones();
		for (int i = 0; i < changes.length; i += 2) {
			vector[changes[i]] = changes[i + 1];
		}
		return vector;
	}

	private static PastRun run(long id, int[] vector, double packagesPerHour, double energyPerHour) {
		return new PastRun(id, vector, packagesPerHour, energyPerHour);
	}

	private static Prediction predict(List<PastRun> runs, int[] candidate) {
		return new NearestRuns(runs).predict(candidate);
	}

	@Test
	void takesTheMeansOverTheFiveNearestRuns() {
		// g = 1.0, 1.1, 1.2, 1.3, 1.4, 2.0 and 3.0: the last two are farthest.
		List<PastRun> runs = List.of(run(1, vector(0, 30), 1000, 9000), run(2, vector(0, 14), 10, 500),
				run(3, vector(0, 11), 20, 400), run(4, vector(0, 20), 700, 7000), run(5, vector(0, 10), 30, 300),
				run(6, vector(0, 13), 40, 200), run(7, vector(0, 12), 50, 100));

		Prediction prediction = predict(runs, ones());

		assertThat(prediction.packagesPerHour()).isEqualTo((10 + 20 + 30 + 40 + 50) / 5.0);
		assertThat(prediction.energyPerHourWh()).isEqualTo((500 + 400 + 300 + 200 + 100) / 5.0);
		assertThat(prediction.energyPerPackageWh()).isEqualTo(300.0 / 30);
	}

	/**
	 * Two values 0.2 away (squared 8 tenths) are nearer than one 0.3 away (squared
	 * 9), although they differ by more in sum.
	 */
	@Test
	void measuresTheEuclideanDistanceOverAllSevenValues() {
		List<PastRun> runs = new ArrayList<>();
		for (int id = 1; id <= 4; id++) {
			runs.add(run(id, ones(), 10, 10));
		}
		runs.add(run(5, vector(6, 13), 1000, 10));
		runs.add(run(6, vector(1, 12, 5, 8), 60, 10));

		assertThat(predict(runs, ones()).packagesPerHour()).isEqualTo((4 * 10 + 60) / 5.0);
	}

	@Test
	void takesTheLowerIdOfEquallyFarRunsWhateverTheOrderTheyAreReadIn() {
		List<PastRun> runs = new ArrayList<>();
		for (int id = 1; id <= 4; id++) {
			runs.add(run(id, ones(), 0, 0));
		}
		// All 0.5 away, in different directions; only one of them can be the fifth.
		runs.add(run(9, vector(0, 15), 900, 0));
		runs.add(run(7, vector(3, 5), 700, 0));
		runs.add(run(8, vector(6, 15), 800, 0));
		runs.add(run(6, vector(2, 13, 4, 14), 600, 0));

		for (int shuffle = 0; shuffle < 20; shuffle++) {
			Collections.shuffle(runs, new java.util.Random(shuffle));
			assertThat(predict(runs, ones()).packagesPerHour()).as("order %d", shuffle).isEqualTo(600 / 5.0);
		}
	}

	@Test
	void usesAllRunsIfThereAreFewerThanFive() {
		assertThat(predict(List.of(run(1, vector(0, 50), 30, 60)), ones()))
				.isEqualTo(new Prediction(30, 60, 2));
		assertThat(predict(List.of(run(1, vector(0, 50), 30, 60), run(2, ones(), 10, 20)), ones()))
				.isEqualTo(new Prediction(20, 40, 2));
	}

	@Test
	void predictsNothingWithoutAStoredRun() {
		assertThat(predict(List.of(), ones())).isEqualTo(new Prediction(0, 0, 0));
	}

	/** A run of 150 min stopped after 1 package and 20 Wh, and one whose end was never stored. */
	@Test
	void countsAStoppedRunOverItsConfiguredDurationAndARunWithoutResultsAsNothing() {
		List<BigDecimal> parameters = Collections.nCopies(7, new BigDecimal("1.0"));
		PastRun stopped = PastRun.of(1, parameters, 1L, 20.0, 150);
		PastRun unfinished = PastRun.of(2, parameters, null, null, 60);
		PastRun ended = PastRun.of(3, parameters, 90L, 600.0, 120);

		assertThat(stopped.vector()).containsExactly(ones());
		assertThat(stopped.packagesPerHour()).isCloseTo(0.4, EXACT);
		assertThat(stopped.energyPerHourWh()).isCloseTo(8, EXACT);
		assertThat(unfinished.packagesPerHour()).isZero();
		assertThat(unfinished.energyPerHourWh()).isZero();
		Prediction prediction = predict(List.of(stopped, unfinished, ended), ones());
		assertThat(prediction.packagesPerHour()).isCloseTo((0.4 + 0 + 45) / 3, EXACT);
		assertThat(prediction.energyPerHourWh()).isCloseTo((8 + 0 + 300) / 3.0, EXACT);
		assertThat(prediction.energyPerPackageWh())
				.isCloseTo(prediction.energyPerHourWh() / prediction.packagesPerHour(), EXACT);
	}

	@Test
	void givesNoEnergyPerPackageWhenNoPackageIsPredicted() {
		assertThat(predict(List.of(run(1, ones(), 0, 250)), ones()))
				.isEqualTo(new Prediction(0, 250, 0));
	}

	/**
	 * The same five values, met in another order by two vectors. Added as they come,
	 * such sums differ in their last digit, which would break a tie.
	 */
	@Test
	void predictsExactlyTheSameFromEqualValuesInAnyOrder() {
		double[] values = { 0.1, 0.2, 0.3, 0.4, 0.7 };
		List<PastRun> runs = new ArrayList<>();
		for (int i = 0; i < 5; i++) {
			runs.add(run(i + 1, vector(0, 10 + i), values[i], values[i]));
			// The same values far away, nearest first in the opposite order.
			runs.add(run(i + 11, vector(0, 40 + i), values[4 - i], values[4 - i]));
		}

		Prediction here = predict(runs, vector(0, 10));
		Prediction there = predict(runs, vector(0, 40));

		assertThat(there).isEqualTo(here);
		assertThat(0.1 + 0.2 + 0.3 + 0.4 + 0.7).as("the order matters to a sum of these")
				.isNotEqualTo(0.7 + 0.4 + 0.3 + 0.2 + 0.1);
	}
}
