package com.SE.Vibe.Coding_Base.optimization;

import static com.SE.Vibe.Coding_Base.optimization.OptimizationConstants.K;

import java.math.BigDecimal;
import java.math.BigInteger;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;

/**
 * OPT-3 steps 2 to 4 for a list of candidates. The stored runs are given one at a time, and for each
 * candidate only the {@code K} nearest so far are kept, so the memory does not grow with their number.
 * They may come in any order.
 */
public final class Predictor {

	private final int[][] candidates;
	/** How many places of each candidate's neighbours are taken. */
	private final int[] count;
	// The neighbours of candidate c are at c * K to c * K + K - 1, in no particular order.
	private final long[] distance;
	private final long[] id;
	private final long[] generatedPackages;
	private final double[] totalEnergy;
	private final int[] durationMinutes;
	/** Of each candidate with K neighbours, where the farthest of them is. */
	private final int[] farthest;

	public Predictor(List<int[]> candidates) {
		this.candidates = candidates.toArray(int[][]::new);
		int places = this.candidates.length * K;
		count = new int[this.candidates.length];
		farthest = new int[this.candidates.length];
		distance = new long[places];
		id = new long[places];
		generatedPackages = new long[places];
		totalEnergy = new double[places];
		durationMinutes = new int[places];
	}

	/** Considers a stored run as a neighbour of every candidate (step 2). */
	public void add(PastRun run) {
		for (int candidate = 0; candidate < candidates.length; candidate++) {
			long apart = squaredDistance(candidates[candidate], run.vector());
			int place;
			if (count[candidate] < K) {
				place = candidate * K + count[candidate]++;
			}
			else {
				place = farthest[candidate];
				if (!isNearer(apart, run.id(), distance[place], id[place])) {
					continue;
				}
			}
			distance[place] = apart;
			id[place] = run.id();
			generatedPackages[place] = run.generatedPackages();
			totalEnergy[place] = run.totalEnergy();
			durationMinutes[place] = run.durationMinutes();
			if (count[candidate] == K) {
				farthest[candidate] = farthestOf(candidate);
			}
		}
	}

	/** The prediction for the candidate at this index; all zeros before any run was added (step 3). */
	public Prediction prediction(int candidate) {
		Exact exact = exact(candidate);
		return new Prediction(exact.packagesPerHour().toDouble(), exact.energyPerHour().toDouble(),
				exact.energyPerPackage().toDouble());
	}

	/** For each goal the index of the best candidate; of equally good ones the earliest (step 4). */
	public Map<Goal, Integer> best() {
		Map<Goal, Integer> best = new EnumMap<>(Goal.class);
		Map<Goal, Exact> leading = new EnumMap<>(Goal.class);
		for (int candidate = 0; candidate < candidates.length; candidate++) {
			Exact prediction = exact(candidate);
			for (Goal goal : Goal.values()) {
				Exact toBeat = leading.get(goal);
				if (toBeat == null || isBetter(goal, prediction, toBeat)) {
					best.put(goal, candidate);
					leading.put(goal, prediction);
				}
			}
		}
		return best;
	}

	/** Strictly better: an equal prediction is not. */
	private static boolean isBetter(Goal goal, Exact one, Exact other) {
		return switch (goal) {
			case MAX_PACKAGES_PER_HOUR -> one.packagesPerHour().compareTo(other.packagesPerHour()) > 0;
			case MIN_ENERGY_PER_HOUR -> one.energyPerHour().compareTo(other.energyPerHour()) < 0;
			case MIN_ENERGY_PER_PACKAGE -> one.energyPerPackage().compareTo(other.energyPerPackage()) < 0;
		};
	}

	/** A prediction before any rounding. */
	private record Exact(Fraction packagesPerHour, Fraction energyPerHour, Fraction energyPerPackage) {
	}

	/**
	 * The means over the neighbours, each run divided by its own configured T in hours (step 3). They are
	 * kept exact: as floating-point numbers, runs with different figures but the same mean, such as 80, 80,
	 * 80, 80, 84 and 80, 81, 81, 81, 81 packages, can come out a last bit apart, and that bit would then
	 * decide a tie. All values are put over one denominator, the product of the durations.
	 */
	private Exact exact(int candidate) {
		int neighbours = count[candidate];
		if (neighbours == 0) {
			return new Exact(Fraction.ZERO, Fraction.ZERO, Fraction.ZERO);
		}
		int first = candidate * K;
		BigInteger durations = BigInteger.ONE;
		for (int place = first; place < first + neighbours; place++) {
			durations = durations.multiply(BigInteger.valueOf(durationMinutes[place]));
		}
		BigInteger packages = BigInteger.ZERO;
		BigDecimal energy = BigDecimal.ZERO;
		for (int place = first; place < first + neighbours; place++) {
			BigInteger others = durations.divide(BigInteger.valueOf(durationMinutes[place]));
			packages = packages.add(BigInteger.valueOf(generatedPackages[place]).multiply(others));
			// The stored number, exactly as it is.
			energy = energy.add(new BigDecimal(totalEnergy[place]).multiply(new BigDecimal(others)));
		}
		// Per hour, with T in minutes.
		BigDecimal hour = BigDecimal.valueOf(60);
		BigDecimal packagesTimesHour = new BigDecimal(packages).multiply(hour);
		BigDecimal energyTimesHour = energy.multiply(hour);
		BigDecimal denominator = new BigDecimal(durations).multiply(BigDecimal.valueOf(neighbours));
		return new Exact(new Fraction(packagesTimesHour, denominator), new Fraction(energyTimesHour, denominator),
				// The denominators of the two cancel.
				packages.signum() == 0 ? Fraction.ZERO : new Fraction(energyTimesHour, packagesTimesHour));
	}

	/**
	 * The square of the Euclidean distance, in hundredths. It orders the runs as the distance does, and
	 * on whole tenths it is exact, so that equal distances are equal (PLAN.md I-14).
	 */
	private static long squaredDistance(int[] one, int[] other) {
		long sum = 0;
		for (int i = 0; i < one.length; i++) {
			long difference = one[i] - other[i];
			sum += difference * difference;
		}
		return sum;
	}

	/** Of equally distant runs the one with the lower ID is the nearer one. */
	private static boolean isNearer(long distance, long id, long otherDistance, long otherId) {
		return distance < otherDistance || distance == otherDistance && id < otherId;
	}

	private int farthestOf(int candidate) {
		int result = candidate * K;
		for (int place = result + 1; place < candidate * K + K; place++) {
			if (isNearer(distance[result], id[result], distance[place], id[place])) {
				result = place;
			}
		}
		return result;
	}
}
