package com.SE.Vibe.Coding_Base.optimization;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.Set;

import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * The parameter suggestions of SRS OPT-3: random candidates, each predicted from the stored runs whose
 * parameters are nearest to it, and of these the best for every goal. It knows nothing of the database
 * or of requests. Parameter vectors are in tenths, in the order of the parameter vector.
 */
final class Optimizer {

	/** SRS Table 1.3: how many candidates a request has. */
	static final int PREDICTION_RANDOM_SAMPLES = 1_000;

	/** SRS Table 1.3: how many stored runs a prediction uses. */
	static final int K = 5;

	/** The ranges of g and of a multiplier (SRS Table 3.2), in tenths. */
	private static final int LOWEST_INTERVAL = 10;
	private static final int HIGHEST_INTERVAL = 50;
	private static final int LOWEST_MULTIPLIER = 5;
	private static final int HIGHEST_MULTIPLIER = 20;

	private Optimizer() {
	}

	/**
	 * One suggestion for each goal, in the order of the goals.
	 *
	 * @param base the parameters of the run: T, the speed and the fixed values are taken from it
	 */
	static List<Suggestion> suggest(RunParameters base, boolean fixG, Set<Machine> fixedMachines, PastRuns past,
			Random random) {
		List<int[]> candidates = candidates(vector(base), fixG, fixedMachines, random);
		Goal[] goals = Goal.values();
		int[][] best = new int[goals.length][];
		Predictions[] predicted = new Predictions[goals.length];
		for (int[] candidate : candidates) {
			Predictions predictions = predict(candidate, past);
			for (Goal goal : goals) {
				int i = goal.ordinal();
				// Only a strictly better one takes over, so of equal ones the earliest stays.
				if (best[i] == null || goal.better(predictions, predicted[i])) {
					best[i] = candidate;
					predicted[i] = predictions;
				}
			}
		}
		return Arrays.stream(goals)
				.map(goal -> new Suggestion(goal, parameters(base, best[goal.ordinal()]), predicted[goal.ordinal()]))
				.toList();
	}

	/**
	 * Step 1: each candidate has the run's fixed values, and every other value drawn. The draws are made
	 * candidate by candidate, in the order of the vector; a fixed value draws nothing.
	 */
	static List<int[]> candidates(int[] run, boolean fixG, Set<Machine> fixedMachines, Random random) {
		List<int[]> candidates = new ArrayList<>(PREDICTION_RANDOM_SAMPLES);
		for (int sample = 0; sample < PREDICTION_RANDOM_SAMPLES; sample++) {
			int[] candidate = run.clone();
			if (!fixG) {
				candidate[0] = draw(LOWEST_INTERVAL, HIGHEST_INTERVAL, random);
			}
			for (int i = 1; i < PastRuns.VECTOR_LENGTH; i++) {
				if (!fixedMachines.contains(RunParameters.VECTOR_ORDER.get(i - 1))) {
					candidate[i] = draw(LOWEST_MULTIPLIER, HIGHEST_MULTIPLIER, random);
				}
			}
			candidates.add(candidate);
		}
		return candidates;
	}

	/** Drawn uniformly from the range and rounded to one decimal; all in tenths. */
	private static int draw(int lowest, int highest, Random random) {
		return (int) Math.round(lowest + random.nextDouble() * (highest - lowest));
	}

	/** Steps 2 and 3: the means over the nearest runs, or all zeros without any run. */
	static Predictions predict(int[] candidate, PastRuns past) {
		// The nearest runs found so far, nearest first.
		int[] runs = new int[K];
		int[] distances = new int[K];
		int held = 0;
		for (int run = 0; run < past.size(); run++) {
			int distance = past.squaredDistance(run, candidate);
			// The runs come in ID order, so one that is no nearer than the last held does not replace it.
			if (held == K && distance >= distances[K - 1]) {
				continue;
			}
			int at = held == K ? K - 1 : held++;
			while (at > 0 && distances[at - 1] > distance) {
				runs[at] = runs[at - 1];
				distances[at] = distances[at - 1];
				at--;
			}
			runs[at] = run;
			distances[at] = distance;
		}
		if (held == 0) {
			return Predictions.of(0, 0);
		}
		double[] packages = new double[held];
		double[] energies = new double[held];
		for (int i = 0; i < held; i++) {
			packages[i] = past.packagesPerHour(runs[i]);
			energies[i] = past.energyPerHourWh(runs[i]);
		}
		return Predictions.of(mean(packages), mean(energies));
	}

	/**
	 * The values are added from the smallest, so that the same values always give the same mean. Added in
	 * the order of their distances, two candidates with the same nearest runs could differ in the last
	 * digit, and the later one could win what is a tie.
	 */
	private static double mean(double[] values) {
		Arrays.sort(values);
		double sum = 0;
		for (double value : values) {
			sum += value;
		}
		return sum / values.length;
	}

	/** g and the multipliers of a run as a vector. */
	static int[] vector(RunParameters parameters) {
		int[] vector = new int[PastRuns.VECTOR_LENGTH];
		vector[0] = parameters.packageIntervalTenths();
		for (int i = 1; i < vector.length; i++) {
			vector[i] = parameters.multiplierTenths().get(RunParameters.VECTOR_ORDER.get(i - 1));
		}
		return vector;
	}

	/** The run's parameters with g and the multipliers of a vector. */
	private static RunParameters parameters(RunParameters base, int[] vector) {
		Map<Machine, Integer> multipliers = new EnumMap<>(Machine.class);
		for (int i = 1; i < vector.length; i++) {
			multipliers.put(RunParameters.VECTOR_ORDER.get(i - 1), vector[i]);
		}
		return new RunParameters(base.simulationDays(), base.simulationHours(), base.simulationMinutes(),
				base.speedMultiplier(), vector[0], multipliers);
	}
}
