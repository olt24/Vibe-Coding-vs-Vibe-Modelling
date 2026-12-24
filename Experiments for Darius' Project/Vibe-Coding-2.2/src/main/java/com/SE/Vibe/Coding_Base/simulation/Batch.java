package com.SE.Vibe.Coding_Base.simulation;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Random;

/** The workpieces of a run (MOD-1). */
public final class Batch {

	private Batch() {
	}

	/**
	 * Numbers the workpieces from 1, red ones first and then blue ones; for RANDOM the list is shuffled with
	 * {@code new Random(seed)}, the numbers staying with their workpieces.
	 */
	public static List<Workpiece> create(int red, int blue, PackageOrder order, long seed) {
		List<Workpiece> list = new ArrayList<>(red + blue);
		int number = 1;
		for (int i = 0; i < red; i++) {
			list.add(new Workpiece(number++, Colour.RED));
		}
		for (int i = 0; i < blue; i++) {
			list.add(new Workpiece(number++, Colour.BLUE));
		}
		if (order == PackageOrder.RANDOM) {
			Collections.shuffle(list, new Random(seed));
		}
		return list;
	}

	/** Every slot gets its own copy of the batch. */
	public static List<Workpiece> copy(List<Workpiece> batch) {
		return new ArrayList<>(batch);
	}
}
