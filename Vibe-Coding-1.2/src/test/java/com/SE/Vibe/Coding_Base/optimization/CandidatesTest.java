package com.SE.Vibe.Coding_Base.optimization;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayDeque;
import java.util.Deque;
import java.util.EnumSet;
import java.util.List;
import java.util.Random;
import java.util.Set;

import com.SE.Vibe.Coding_Base.twin.Machine;

import org.junit.jupiter.api.Test;

/** OPT-3 step 1: the candidates, as vectors in tenths in the order of step 2. */
class CandidatesTest {

	// g, SortingLine01, ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01
	private static final int[] BASIS = { 15, 10, 11, 12, 13, 14, 16 };

	private static FixedParameters fixed(boolean g, Machine... machines) {
		Set<Machine> set = EnumSet.noneOf(Machine.class);
		set.addAll(List.of(machines));
		return new FixedParameters(g, set);
	}

	/** Gives these numbers, and fails when asked for one more. */
	private static final class Scripted extends Random {

		private static final long serialVersionUID = 1L;

		private final transient Deque<Double> numbers = new ArrayDeque<>();

		Scripted(double... values) {
			for (double value : values) {
				numbers.add(value);
			}
		}

		@Override
		public double nextDouble() {
			return numbers.remove();
		}

		int left() {
			return numbers.size();
		}
	}

	@Test
	void drawsEveryFreeValueInTheVectorOrderOneCandidateAfterAnother() {
		Scripted random = new Scripted(0.0, 0.25, 0.5, 0.75, 0.999999, 0.11, 0.2,
				0.5, 0.0, 0.0, 0.0, 0.0, 0.0, 0.999999);

		List<int[]> candidates = Candidates.draw(BASIS, fixed(false), 2, random);

		// g from 10 to 50 tenths, m from 5 to 20: 0.25 of the way from 5 to 20 is 8.75, which rounds to 9.
		assertArrayEquals(new int[] { 10, 9, 13, 16, 20, 7, 8 }, candidates.get(0));
		assertArrayEquals(new int[] { 30, 5, 5, 5, 5, 5, 20 }, candidates.get(1));
		assertEquals(0, random.left());
	}

	@Test
	void aFixedValueIsTheRunsAndTakesNoDraw() {
		// Free: SortingLine01, VacuumGripper01, MultiProcessing01, HighBay01.
		Scripted random = new Scripted(0.0, 0.999999, 0.5, 0.2);

		List<int[]> candidates = Candidates.draw(BASIS,
				fixed(true, Machine.CONVEYOR_BELT_01, Machine.VACUUM_GRIPPER_02), 1, random);

		assertArrayEquals(new int[] { 15, 5, 11, 20, 13, 13, 8 }, candidates.get(0));
		assertEquals(0, random.left());
	}

	@Test
	void eachMachineFixesItsOwnPlaceInTheVector() {
		Machine[] vectorOrder = { Machine.SORTING_LINE_01, Machine.CONVEYOR_BELT_01, Machine.VACUUM_GRIPPER_01,
				Machine.VACUUM_GRIPPER_02, Machine.MULTI_PROCESSING_01, Machine.HIGH_BAY_01 };
		for (int i = 0; i < vectorOrder.length; i++) {
			// Every draw gives the lowest value, which the basis has in no place but the second.
			List<int[]> candidates = Candidates.draw(BASIS, fixed(false, vectorOrder[i]), 1,
					new Scripted(0, 0, 0, 0, 0, 0));
			int[] expected = { 10, 5, 5, 5, 5, 5, 5 };
			expected[i + 1] = BASIS[i + 1];
			assertArrayEquals(expected, candidates.get(0), vectorOrder[i].machineName());
		}
	}

	@Test
	void withEverythingFixedEveryCandidateIsTheRunAndNothingIsDrawn() {
		List<int[]> candidates = Candidates.draw(BASIS, fixed(true, Machine.values()), 3, new Scripted());

		assertEquals(3, candidates.size());
		candidates.forEach(candidate -> assertArrayEquals(BASIS, candidate));
	}

	@Test
	void freeValuesCoverTheirWholeRangesAndNoMoreWithBothEndsHalfAsOften() {
		List<int[]> candidates = Candidates.draw(BASIS, fixed(false), 100_000, new Random(1));

		for (int place = 0; place < 7; place++) {
			int at = place;
			int low = place == 0 ? 10 : 5;
			int high = place == 0 ? 50 : 20;
			int[] counts = new int[high + 1];
			candidates.forEach(candidate -> {
				assertTrue(candidate[at] >= low && candidate[at] <= high, "place " + at + ": " + candidate[at]);
				counts[candidate[at]]++;
			});
			double usual = 100_000.0 / (high - low);
			for (int value = low; value <= high; value++) {
				double expected = value == low || value == high ? usual / 2 : usual;
				assertEquals(expected, counts[value], expected * 0.15, "place " + at + ", value " + value);
			}
		}
	}

	@Test
	void theSameGeneratorStateGivesTheSameCandidates() {
		List<int[]> one = Candidates.draw(BASIS, fixed(false), 50, new Random(7));
		List<int[]> other = Candidates.draw(BASIS, fixed(false), 50, new Random(7));

		for (int i = 0; i < one.size(); i++) {
			assertArrayEquals(one.get(i), other.get(i));
		}
	}
}
