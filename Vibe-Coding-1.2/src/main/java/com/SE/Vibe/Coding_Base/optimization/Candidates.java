package com.SE.Vibe.Coding_Base.optimization;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * OPT-3 step 1. A candidate is held as its parameter vector: g and the six m in tenths, in the order of
 * step 2. T and s are the same for all, the run's, and are not repeated here.
 */
public final class Candidates {

	// The ranges that free values are drawn from, in tenths.
	private static final int MIN_G = 10;
	private static final int MAX_G = 50;
	private static final int MIN_M = 5;
	private static final int MAX_M = 20;

	private Candidates() {
	}

	/**
	 * Draws the free values one candidate after another, each candidate's in the order of the vector.
	 *
	 * @param basis the vector of the run, which fixed values are copied from
	 */
	public static List<int[]> draw(int[] basis, FixedParameters fixed, int count, Random random) {
		boolean[] keep = new boolean[basis.length];
		keep[0] = fixed.fixG();
		for (int i = 0; i < RunParameters.VECTOR_ORDER.size(); i++) {
			Machine machine = RunParameters.VECTOR_ORDER.get(i);
			keep[i + 1] = fixed.machines().contains(machine);
		}
		List<int[]> candidates = new ArrayList<>(count);
		for (int candidate = 0; candidate < count; candidate++) {
			int[] vector = basis.clone();
			for (int place = 0; place < vector.length; place++) {
				if (!keep[place]) {
					vector[place] = place == 0 ? uniform(MIN_G, MAX_G, random) : uniform(MIN_M, MAX_M, random);
				}
			}
			candidates.add(vector);
		}
		return candidates;
	}

	/** A number drawn uniformly from the range and rounded to a tenth, so the ends come half as often. */
	private static int uniform(int lowTenths, int highTenths, Random random) {
		return (int) Math.round(lowTenths + random.nextDouble() * (highTenths - lowTenths));
	}
}
