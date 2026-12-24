package com.SE.Vibe.Coding_Base.optimization;

import java.math.BigDecimal;
import java.util.List;

/**
 * Parameter vectors in whole tenths, in which distances are whole numbers and so
 * equal ones are exactly equal (PLAN.md I-14).
 */
final class Tenths {

	private Tenths() {
	}

	/** @param vector values with at most one decimal */
	static int[] of(List<BigDecimal> vector) {
		return vector.stream().mapToInt(value -> value.movePointRight(1).intValueExact()).toArray();
	}

	/** @return the value with one decimal */
	static BigDecimal toDecimal(int tenths) {
		return BigDecimal.valueOf(tenths, 1);
	}
}
