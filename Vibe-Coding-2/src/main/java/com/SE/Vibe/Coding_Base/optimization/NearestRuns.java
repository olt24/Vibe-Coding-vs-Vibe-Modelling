package com.SE.Vibe.Coding_Base.optimization;

import java.util.Arrays;
import java.util.List;

/** Predicts from the stored runs nearest to a parameter vector (SRS OPT-3, steps 2 and 3). */
final class NearestRuns {

	/** The stored runs used per prediction (SRS chapter 2). */
	static final int K = 5;

	private final PastRun[] runs;

	NearestRuns(List<PastRun> runs) {
		this.runs = runs.toArray(new PastRun[0]);
	}

	/**
	 * @param vector g and the six multipliers in tenths
	 * @return the means over the {@value #K} runs with the smallest Euclidean
	 *         distance, or over all if there are fewer; all 0 without a run
	 */
	Prediction predict(int[] vector) {
		// The best runs found so far, nearest first. One pass keeps only these.
		PastRun[] nearest = new PastRun[K];
		int[] distances = new int[K];
		int found = 0;
		for (PastRun run : runs) {
			int distance = squaredDistance(vector, run.vector());
			if (found == K && !nearer(distance, run, distances[K - 1], nearest[K - 1])) {
				continue;
			}
			int place = found < K ? found++ : K - 1;
			while (place > 0 && nearer(distance, run, distances[place - 1], nearest[place - 1])) {
				nearest[place] = nearest[place - 1];
				distances[place] = distances[place - 1];
				place--;
			}
			nearest[place] = run;
			distances[place] = distance;
		}
		if (found == 0) {
			return Prediction.of(0, 0);
		}
		double[] packages = new double[found];
		double[] energy = new double[found];
		for (int i = 0; i < found; i++) {
			packages[i] = nearest[i].packagesPerHour();
			energy[i] = nearest[i].energyPerHourWh();
		}
		return Prediction.of(mean(packages), mean(energy));
	}

	/** Equal distances are ordered by the lower ID (PLAN.md I-14). */
	private static boolean nearer(int distance, PastRun run, int otherDistance, PastRun other) {
		return distance < otherDistance || distance == otherDistance && run.id() < other.id();
	}

	/** The square, which orders like the distance and is a whole number. */
	private static int squaredDistance(int[] a, int[] b) {
		int sum = 0;
		for (int i = 0; i < a.length; i++) {
			int difference = a[i] - b[i];
			sum += difference * difference;
		}
		return sum;
	}

	/**
	 * Sorted first: a sum of doubles depends on the order of adding, and equal values
	 * must give exactly equal means, so that ties between candidates are ties.
	 */
	private static double mean(double[] values) {
		Arrays.sort(values);
		double sum = 0;
		for (double value : values) {
			sum += value;
		}
		return sum / values.length;
	}
}
