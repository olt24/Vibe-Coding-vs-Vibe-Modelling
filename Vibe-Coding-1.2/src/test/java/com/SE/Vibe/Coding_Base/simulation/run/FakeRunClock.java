package com.SE.Vibe.Coding_Base.simulation.run;

import java.time.Duration;
import java.time.Instant;
import java.util.concurrent.atomic.AtomicLong;

/** A clock that moves only when a test moves it. */
public final class FakeRunClock implements RunClock {

	/** Not zero: only differences of {@code nanoTime} may mean something. It may well be negative. */
	private final AtomicLong nanos = new AtomicLong(-5_000_000_000L);
	private static final Instant START = Instant.parse("2026-11-27T10:00:00Z");
	private final AtomicLong passed = new AtomicLong();

	public void advance(Duration time) {
		nanos.addAndGet(time.toNanos());
		passed.addAndGet(time.toNanos());
	}

	@Override
	public long nanoTime() {
		return nanos.get();
	}

	@Override
	public Instant now() {
		return START.plusNanos(passed.get());
	}
}
