package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.*;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;
import org.junit.jupiter.api.Test;

class BatchTest {

	private static RunParameters params(int red, int blue, PackageOrder order, long seed) {
		return RunParameters.defaults(red, blue).withOrder(order, seed);
	}

	@Test
	void colourSortedBatchHasRedFirstThenBlueNumberedFromOne() {
		List<Workpiece> b = Batch.create(params(2, 3, PackageOrder.COLOR_SORTED, 0));
		assertEquals(List.of(new Workpiece(1, Colour.RED), new Workpiece(2, Colour.RED), new Workpiece(3, Colour.BLUE),
				new Workpiece(4, Colour.BLUE), new Workpiece(5, Colour.BLUE)), b);
	}

	@Test
	void randomBatchIsReproducibleForTheSameSeed() {
		assertEquals(Batch.create(params(5, 5, PackageOrder.RANDOM, 42)), Batch.create(params(5, 5, PackageOrder.RANDOM, 42)));
	}

	@Test
	void randomBatchKeepsNumbersAndColours() {
		List<Workpiece> b = Batch.create(params(5, 5, PackageOrder.RANDOM, 42));
		assertEquals(10, b.size());
		Set<Workpiece> expected = Batch.create(params(5, 5, PackageOrder.COLOR_SORTED, 0)).stream().collect(Collectors.toSet());
		assertEquals(expected, Set.copyOf(b));
		assertNotEquals(Batch.create(params(5, 5, PackageOrder.COLOR_SORTED, 0)), b, "a seed-42 shuffle of ten is not the sorted order");
	}

	@Test
	void differentSeedsGiveDifferentOrders() {
		boolean different = false;
		List<Workpiece> first = Batch.create(params(10, 10, PackageOrder.RANDOM, 1));
		for (long seed = 2; seed < 20 && !different; seed++) {
			different = !first.equals(Batch.create(params(10, 10, PackageOrder.RANDOM, seed)));
		}
		assertTrue(different);
	}

	@Test
	void emptyAndSingleColourBatches() {
		assertTrue(Batch.create(params(0, 0, PackageOrder.COLOR_SORTED, 0)).isEmpty());
		assertEquals(3, Batch.create(params(3, 0, PackageOrder.COLOR_SORTED, 0)).size());
		List<Workpiece> blue = Batch.create(params(0, 2, PackageOrder.COLOR_SORTED, 0));
		assertEquals(List.of(new Workpiece(1, Colour.BLUE), new Workpiece(2, Colour.BLUE)), blue);
	}

	@Test
	void theBatchCannotBeChangedBySlots() {
		List<Workpiece> b = Batch.create(params(1, 1, PackageOrder.COLOR_SORTED, 0));
		assertThrows(UnsupportedOperationException.class, () -> b.add(new Workpiece(9, Colour.RED)));
	}
}
