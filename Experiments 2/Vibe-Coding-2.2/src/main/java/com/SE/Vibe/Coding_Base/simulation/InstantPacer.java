package com.SE.Vibe.Coding_Base.simulation;

/** A pacer that never waits and never stops: the model runs as fast as it can. */
public final class InstantPacer implements Pacer {

	public static final InstantPacer INSTANCE = new InstantPacer();

	private InstantPacer() {
	}

	@Override
	public boolean advanceTo(long modelTimeMs) {
		return true;
	}

	@Override
	public boolean stopped() {
		return false;
	}
}
