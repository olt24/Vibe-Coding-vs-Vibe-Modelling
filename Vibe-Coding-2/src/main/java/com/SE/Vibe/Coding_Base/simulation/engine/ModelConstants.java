package com.SE.Vibe.Coding_Base.simulation.engine;

/** The constants of SRS Table 1.3 that the model uses, under their names there. */
public final class ModelConstants {

	/** The power of a simulated machine in a wait state, in W. */
	public static final int IDLE_ENERGY_USAGE = 24;

	/** The power of a simulated machine during an activity, in W. */
	public static final int ACTIVE_ENERGY_USAGE = 120;

	/** The power of a simulated machine while it restarts after overheating, in W. */
	public static final int RESTART_ENERGY_USAGE = 60;

	/** A machine overheats when its heat level exceeds this value. */
	public static final int HEAT_THRESHOLD = 20;

	/** At each multiple of this simulated time every heat level drops by 1, in ms. */
	public static final int COOLING_INTERVAL_MS = 180_000;

	/** How long a machine stays overheated, drawing nothing, at a speed multiplier of 1, in ms. */
	public static final int OVERHEAT_TIMEOUT = 30_000;

	/** How long the restart after overheating lasts at a speed multiplier of 1, in ms. */
	public static final int RESTART_TIME = 5_000;

	private ModelConstants() {
	}
}
