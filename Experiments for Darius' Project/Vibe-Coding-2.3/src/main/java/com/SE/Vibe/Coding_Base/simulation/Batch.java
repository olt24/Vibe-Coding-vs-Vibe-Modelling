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
	 * Numbered from 1: the red ones first, then the blue ones; for RANDOM shuffled with the seed.
	 * The list is immutable, so every slot can share it as its own copy.
	 */
	public static List<Workpiece> create(RunParameters p) {
		List<Workpiece> list = new ArrayList<>();
		int number = 1;
		for (int i = 0; i < p.redPackagesCount(); i++) {
			list.add(new Workpiece(number++, Colour.RED));
		}
		for (int i = 0; i < p.bluePackagesCount(); i++) {
			list.add(new Workpiece(number++, Colour.BLUE));
		}
		if (p.packageOrder() == PackageOrder.RANDOM) {
			Collections.shuffle(list, new Random(p.randomSeed()));
		}
		return List.copyOf(list);
	}
}
