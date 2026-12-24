package com.SE.Vibe.Coding_Base.simulation;

import static com.SE.Vibe.Coding_Base.simulation.Colour.BLUE;
import static com.SE.Vibe.Coding_Base.simulation.Colour.RED;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Random;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class BatchTests {

	private static SimulationParameters batch(int red, int blue, PackageOrder order, int seed) {
		return new SimulationParameters(0, 0, 2, 10_000, red, blue, order, seed);
	}

	@Test
	void numbersTheRedOnesFirst() {
		assertEquals(
				List.of(new Workpiece(1, RED), new Workpiece(2, RED), new Workpiece(3, BLUE), new Workpiece(4, BLUE),
						new Workpiece(5, BLUE)),
				Batch.of(batch(2, 3, PackageOrder.COLOR_SORTED, 7)));
	}

	@Test
	void shufflesARandomBatchWithTheSeedAndKeepsTheNumbers() {
		List<Workpiece> expected = new ArrayList<>(Batch.of(batch(5, 5, PackageOrder.COLOR_SORTED, 42)));
		Collections.shuffle(expected, new Random(42));

		List<Workpiece> shuffled = Batch.of(batch(5, 5, PackageOrder.RANDOM, 42));

		assertEquals(expected, shuffled);
		assertEquals(shuffled, Batch.of(batch(5, 5, PackageOrder.RANDOM, 42)));
		assertNotEquals(shuffled, Batch.of(batch(5, 5, PackageOrder.RANDOM, 43)));
		assertNotSame(shuffled, Batch.of(batch(5, 5, PackageOrder.RANDOM, 42)), "every slot gets its own copy");
	}

	@Test
	void computesAHundredMillionSortedWorkpiecesWithoutHoldingThem() {
		List<Workpiece> workpieces = Batch.of(batch(60_000_000, 40_000_000, PackageOrder.COLOR_SORTED, 1));

		assertEquals(100_000_000, workpieces.size());
		assertEquals(new Workpiece(60_000_000, RED), workpieces.get(59_999_999));
		assertEquals(new Workpiece(100_000_000, BLUE), workpieces.get(99_999_999));
		assertThrows(IndexOutOfBoundsException.class, () -> workpieces.get(100_000_000));
		assertThrows(UnsupportedOperationException.class, () -> workpieces.set(0, workpieces.get(1)));
	}

	@Test
	void reportsARandomOrderTooLargeToHold() {
		SimulationParameters huge = batch(1_073_741_824, 1_073_741_823, PackageOrder.RANDOM, 1);

		assertThrows(OutOfMemoryError.class, () -> Batch.of(huge));
	}

	@ParameterizedTest
	@CsvSource({ "-1,0,0,0,1,1,0", "101,0,0,0,1,1,0", "0,-1,0,0,1,1,0", "0,101,0,0,1,1,0", "0,0,-1,0,1,1,0",
			"0,0,0,-1,1,1,0", "0,0,0,0,-1,2,0", "0,0,0,0,2,-1,0", "0,0,0,0,0,0,0", "0,0,0,0,1,1,-1",
			"0,0,0,0,2147483647,1,0" })
	void rejectsValuesOutsideTheirRanges(int errors, int share, int retries, long recovery, int red, int blue,
			int seed) {
		assertThrows(IllegalArgumentException.class, () -> new SimulationParameters(errors, share, retries, recovery,
				red, blue, PackageOrder.COLOR_SORTED, seed));
	}
}
