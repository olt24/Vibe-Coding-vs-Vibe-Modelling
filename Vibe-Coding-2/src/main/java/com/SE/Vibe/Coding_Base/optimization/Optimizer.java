package com.SE.Vibe.Coding_Base.optimization;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;

import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * SRS OPT-3: random candidates, each predicted from the nearest stored runs, and
 * the best one for each goal. It reads and keeps nothing: the same arguments, with
 * a generator in the same state, give the same suggestions.
 */
final class Optimizer {

	/** The candidate parameter sets of one request (SRS chapter 2). */
	static final int PREDICTION_RANDOM_SAMPLES = 1000;

	/** The ranges of SRS Table 3.2 in tenths: g first, as in the vector, then every m. */
	private static final int LOWEST_G = 10;
	private static final int HIGHEST_G = 50;
	private static final int LOWEST_M = 5;
	private static final int HIGHEST_M = 20;

	/** The machines of the vector after g, which is not process order. */
	private static final List<Machine> VECTOR_ORDER = RunParameters.vectorOrder();

	private Optimizer() {
	}

	/** @return one suggestion for each goal, in the order of the goals */
	static List<Suggestion> optimize(RunParameters run, FixedValues fixed, List<PastRun> pastRuns, Random random) {
		NearestRuns nearest = new NearestRuns(pastRuns);
		int[] runVector = Tenths.of(run.vector());
		boolean[] kept = kept(fixed);
		OptimizationGoal[] goals = OptimizationGoal.values();
		int[][] best = new int[goals.length][];
		Prediction[] predictions = new Prediction[goals.length];
		for (int sample = 0; sample < PREDICTION_RANDOM_SAMPLES; sample++) {
			int[] candidate = candidate(runVector, kept, random);
			Prediction prediction = nearest.predict(candidate);
			for (OptimizationGoal goal : goals) {
				int i = goal.ordinal();
				// Only a strictly better one replaces: of equal ones the earlier stays.
				if (best[i] == null || goal.better(prediction, predictions[i])) {
					best[i] = candidate;
					predictions[i] = prediction;
				}
			}
		}
		List<Suggestion> suggestions = new ArrayList<>();
		for (OptimizationGoal goal : goals) {
			suggestions.add(new Suggestion(goal, parameters(run, best[goal.ordinal()]), predictions[goal.ordinal()]));
		}
		return List.copyOf(suggestions);
	}

	/** @return which places of the vector keep the run's value */
	static boolean[] kept(FixedValues fixed) {
		boolean[] kept = new boolean[1 + VECTOR_ORDER.size()];
		kept[0] = fixed.fixG();
		for (int i = 0; i < VECTOR_ORDER.size(); i++) {
			kept[1 + i] = fixed.fixedMachines().contains(VECTOR_ORDER.get(i));
		}
		return kept;
	}

	/**
	 * One candidate vector in tenths. Each value that is not kept is drawn, in the
	 * order of the vector: uniformly from its range and then rounded to one decimal.
	 */
	static int[] candidate(int[] runVector, boolean[] kept, Random random) {
		int[] candidate = new int[runVector.length];
		for (int i = 0; i < candidate.length; i++) {
			if (kept[i]) {
				candidate[i] = runVector[i];
			} else {
				int lowest = i == 0 ? LOWEST_G : LOWEST_M;
				int highest = i == 0 ? HIGHEST_G : HIGHEST_M;
				candidate[i] = (int) Math.round(lowest + random.nextDouble() * (highest - lowest));
			}
		}
		return candidate;
	}

	/** The run's duration and speed with the values of a candidate. */
	private static RunParameters parameters(RunParameters run, int[] vector) {
		// By name in process order, as the parameters of a run are.
		Map<String, BigDecimal> multipliers = new LinkedHashMap<>();
		for (Machine machine : Machine.values()) {
			multipliers.put(machine.machineName(), Tenths.toDecimal(vector[1 + VECTOR_ORDER.indexOf(machine)]));
		}
		return new RunParameters(run.simulationDays(), run.simulationHours(), run.simulationMinutes(),
				run.speedMultiplier(), Tenths.toDecimal(vector[0]), multipliers);
	}
}
