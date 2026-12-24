package com.SE.Vibe.Coding_Base.simulation;

import java.util.AbstractList;
import java.util.Collections;
import java.util.List;
import java.util.Objects;
import java.util.Random;
import java.util.RandomAccess;
import java.util.function.IntUnaryOperator;

/** The workpieces of a run (SRS MOD-1). */
public final class Batch {

	private Batch() {
	}

	/**
	 * The batch: numbered from 1, the red ones first, then the blue ones, and shuffled with the seed for
	 * {@link PackageOrder#RANDOM}. Equal parameters give equal batches. The list is read-only and computes
	 * each workpiece when asked; only a random order takes memory, four bytes per workpiece.
	 *
	 * @throws OutOfMemoryError if a random order is too large to hold
	 */
	public static List<Workpiece> of(SimulationParameters parameters) {
		int red = parameters.redPackagesCount();
		int total = red + parameters.bluePackagesCount();
		IntUnaryOperator numberAt = parameters.packageOrder() == PackageOrder.RANDOM
				? shuffledNumbers(total, parameters.randomSeed())
				: index -> index + 1;
		return new Workpieces(total, red, numberAt);
	}

	private static IntUnaryOperator shuffledNumbers(int total, int seed) {
		int[] numbers = new int[total];
		for (int index = 0; index < total; index++) {
			numbers[index] = index + 1;
		}
		Collections.shuffle(new Numbers(numbers), new Random(seed));
		return index -> numbers[index];
	}

	private static final class Workpieces extends AbstractList<Workpiece> implements RandomAccess {

		private final int size;
		private final int red;
		private final IntUnaryOperator numberAt;

		Workpieces(int size, int red, IntUnaryOperator numberAt) {
			this.size = size;
			this.red = red;
			this.numberAt = numberAt;
		}

		@Override
		public Workpiece get(int index) {
			Objects.checkIndex(index, size);
			int number = numberAt.applyAsInt(index);
			return new Workpiece(number, number <= red ? Colour.RED : Colour.BLUE);
		}

		@Override
		public int size() {
			return size;
		}
	}

	/** An array seen as a list, so that {@link Collections#shuffle} can order it in place. */
	private static final class Numbers extends AbstractList<Integer> implements RandomAccess {

		private final int[] numbers;

		Numbers(int[] numbers) {
			this.numbers = numbers;
		}

		@Override
		public Integer get(int index) {
			return numbers[index];
		}

		@Override
		public Integer set(int index, Integer number) {
			int previous = numbers[index];
			numbers[index] = number;
			return previous;
		}

		@Override
		public int size() {
			return numbers.length;
		}
	}
}
