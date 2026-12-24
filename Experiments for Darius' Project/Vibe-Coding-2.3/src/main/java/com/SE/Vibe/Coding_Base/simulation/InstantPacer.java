package com.SE.Vibe.Coding_Base.simulation;

/** Never waits; used in tests and wherever only the results matter. */
public final class InstantPacer implements Pacer {

	public static final InstantPacer INSTANCE = new InstantPacer();

	@Override
	public boolean awaitModelTime(long modelMillis) {
		return true;
	}
}
