package com.SE.Vibe.Coding_Base.simulation;

import java.util.concurrent.CountDownLatch;

/** Creates the pacer of a slot; the service uses {@link RealPacer}, tests may inject another one. */
@FunctionalInterface
public interface PacerFactory {

	Pacer create(long slotStartNanos, int speedModifier, CountDownLatch stop);

	PacerFactory REAL = (start, speed, stop) -> new RealPacer(start, speed, stop);
}
