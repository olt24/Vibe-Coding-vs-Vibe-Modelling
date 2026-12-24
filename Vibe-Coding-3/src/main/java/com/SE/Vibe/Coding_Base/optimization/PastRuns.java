package com.SE.Vibe.Coding_Base.optimization;

import java.util.Arrays;

/**
 * What predictions use of the stored runs (SRS OPT-3 steps 2 and 3): for each run its parameter vector
 * in tenths and its packages and energy per hour of its configured duration. The runs are kept in the
 * order they were added, which is by ID, in flat arrays, because every candidate looks at all of them.
 */
final class PastRuns {

	/** g and the six multipliers. */
	static final int VECTOR_LENGTH = 7;

	private final int size;
	private final int[] vectors;
	private final double[] packagesPerHour;
	private final double[] energyPerHourWh;

	private PastRuns(int size, int[] vectors, double[] packagesPerHour, double[] energyPerHourWh) {
		this.size = size;
		this.vectors = vectors;
		this.packagesPerHour = packagesPerHour;
		this.energyPerHourWh = energyPerHourWh;
	}

	int size() {
		return size;
	}

	/**
	 * The square of the Euclidean distance in tenths between a run's vector and the given one. It orders
	 * runs as the distance does, and being a whole number, it ties exactly (PLAN.md I-14).
	 */
	int squaredDistance(int run, int[] vector) {
		int sum = 0;
		for (int i = 0; i < VECTOR_LENGTH; i++) {
			int difference = vectors[run * VECTOR_LENGTH + i] - vector[i];
			sum += difference * difference;
		}
		return sum;
	}

	double packagesPerHour(int run) {
		return packagesPerHour[run];
	}

	double energyPerHourWh(int run) {
		return energyPerHourWh[run];
	}

	static Builder builder() {
		return new Builder();
	}

	/** Takes the runs one by one, in ID order. */
	static final class Builder {

		private int size;
		private int[] vectors = new int[16 * VECTOR_LENGTH];
		private double[] packagesPerHour = new double[16];
		private double[] energyPerHourWh = new double[16];

		/**
		 * @param vector g and the multipliers in tenths, in the order of the parameter vector
		 * @param durationMinutes the configured T, also of a run that ended early
		 * @param generatedPackages 0 for a run without results
		 * @param totalEnergyWh 0 for a run without results
		 */
		Builder add(int[] vector, int durationMinutes, int generatedPackages, double totalEnergyWh) {
			if (size == packagesPerHour.length) {
				vectors = Arrays.copyOf(vectors, vectors.length * 2);
				packagesPerHour = Arrays.copyOf(packagesPerHour, size * 2);
				energyPerHourWh = Arrays.copyOf(energyPerHourWh, size * 2);
			}
			System.arraycopy(vector, 0, vectors, size * VECTOR_LENGTH, VECTOR_LENGTH);
			// Multiplied first, so that a run of whole hours gives an exact value.
			packagesPerHour[size] = generatedPackages * 60.0 / durationMinutes;
			energyPerHourWh[size] = totalEnergyWh * 60.0 / durationMinutes;
			size++;
			return this;
		}

		PastRuns build() {
			return new PastRuns(size, vectors, packagesPerHour, energyPerHourWh);
		}
	}
}
