package com.SE.Vibe.Coding_Base.simulation;

import java.util.ArrayList;
import java.util.List;

/** Waits no time at all, remembers what was asked and can report a stop at a chosen wait. */
final class InstantPacer implements Pacer {

	final List<Long> times = new ArrayList<>();
	/** Called at every wait, before the outcome of the waited step takes effect. */
	Runnable onWait = () -> { };
	/** Number of the wait during which the run is stopped; 0 for never. */
	int stopAtWait;
	private boolean stopped;

	@Override
	public boolean stopRequested() {
		return stopped;
	}

	@Override
	public boolean waitUntil(long modelTimeMs) {
		times.add(modelTimeMs);
		onWait.run();
		stopped |= times.size() == stopAtWait;
		return !stopped;
	}
}
