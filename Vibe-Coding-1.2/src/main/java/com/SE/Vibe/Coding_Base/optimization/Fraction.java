package com.SE.Vibe.Coding_Base.optimization;

import java.math.BigDecimal;
import java.math.MathContext;

/**
 * A quotient that is never worked out before it is shown, so that it compares exactly.
 *
 * @param denominator greater than 0
 */
record Fraction(BigDecimal numerator, BigDecimal denominator) implements Comparable<Fraction> {

	static final Fraction ZERO = new Fraction(BigDecimal.ZERO, BigDecimal.ONE);

	@Override
	public int compareTo(Fraction other) {
		return numerator.multiply(other.denominator).compareTo(other.numerator.multiply(denominator));
	}

	/** The nearest number to show; equal quotients give equal numbers. */
	double toDouble() {
		return numerator.divide(denominator, MathContext.DECIMAL128).doubleValue();
	}
}
