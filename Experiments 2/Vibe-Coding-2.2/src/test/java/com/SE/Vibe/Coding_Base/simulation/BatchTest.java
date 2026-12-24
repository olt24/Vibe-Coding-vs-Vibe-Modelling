package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.IntStream;
import org.junit.jupiter.api.Test;

class BatchTest {

	@Test
	void colourSortedNumbersFromOneWithRedFirstThenBlue() {
		List<Workpiece> b = Batch.create(2, 3, PackageOrder.COLOR_SORTED, 99);
		assertEquals(List.of(1, 2, 3, 4, 5), b.stream().map(Workpiece::number).toList());
		assertEquals(List.of(Colour.RED, Colour.RED, Colour.BLUE, Colour.BLUE, Colour.BLUE), b.stream().map(Workpiece::colour).toList());
	}

	@Test
	void colourSortedIgnoresTheSeed() {
		assertEquals(Batch.create(3, 3, PackageOrder.COLOR_SORTED, 1), Batch.create(3, 3, PackageOrder.COLOR_SORTED, 2));
	}

	@Test
	void randomIsReproducibleBySeedAndKeepsNumbersWithTheirWorkpieces() {
		List<Workpiece> a = Batch.create(5, 5, PackageOrder.RANDOM, 42);
		assertEquals(a, Batch.create(5, 5, PackageOrder.RANDOM, 42));
		assertEquals(IntStream.rangeClosed(1, 10).boxed().collect(Collectors.toSet()),
				a.stream().map(Workpiece::number).collect(Collectors.toSet()));
		for (Workpiece w : a) {
			assertEquals(w.number() <= 5 ? Colour.RED : Colour.BLUE, w.colour(), "workpiece " + w.number());
		}
		assertNotEquals(Batch.create(5, 5, PackageOrder.COLOR_SORTED, 42), a, "the order is shuffled");
	}

	@Test
	void randomOrderDiffersForOtherSeeds() {
		List<Workpiece> a = Batch.create(5, 5, PackageOrder.RANDOM, 42);
		boolean differs = false;
		for (long seed = 43; seed < 60; seed++) {
			differs |= !a.equals(Batch.create(5, 5, PackageOrder.RANDOM, seed));
		}
		assertTrue(differs);
	}

	@Test
	void shuffleUsesJavaUtilRandomWithTheSeed() {
		List<Workpiece> expected = Batch.create(3, 2, PackageOrder.COLOR_SORTED, 0);
		java.util.Collections.shuffle(expected, new java.util.Random(7));
		assertEquals(expected, Batch.create(3, 2, PackageOrder.RANDOM, 7));
	}

	@Test
	void emptyAndOneSidedBatchesWork() {
		assertTrue(Batch.create(0, 0, PackageOrder.RANDOM, 1).isEmpty());
		assertEquals(3, Batch.create(0, 3, PackageOrder.COLOR_SORTED, 1).size());
		assertEquals(Colour.BLUE, Batch.create(0, 3, PackageOrder.COLOR_SORTED, 1).get(0).colour());
	}

	@Test
	void everySlotGetsItsOwnCopy() {
		List<Workpiece> b = Batch.create(1, 1, PackageOrder.COLOR_SORTED, 1);
		List<Workpiece> copy = Batch.copy(b);
		assertEquals(b, copy);
		assertNotSame(b, copy);
		copy.remove(0);
		assertEquals(2, b.size());
	}
}
