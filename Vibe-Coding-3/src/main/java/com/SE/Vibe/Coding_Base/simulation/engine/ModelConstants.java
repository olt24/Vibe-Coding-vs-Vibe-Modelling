package com.SE.Vibe.Coding_Base.simulation.engine;

/** The constants of SRS Table 1.3 that the simulation uses, under their names there. */
public final class ModelConstants {

	/** Power of a simulated machine in a wait state, in W. */
	public static final int IDLE_ENERGY_USAGE = 24;

	/** Power of a simulated machine during an activity, in W. */
	public static final int ACTIVE_ENERGY_USAGE = 120;

	/** Power while restarting after overheating, in W. */
	public static final int RESTART_ENERGY_USAGE = 60;

	/** Overheating starts when a heat level exceeds this value. */
	public static final int HEAT_THRESHOLD = 20;

	/** Every heat level drops by 1 at each multiple of this period of simulated time, in ms. */
	public static final int COOLING_INTERVAL_MS = 180_000;

	/** The length of the overheated phase at multiplier 1, in ms of simulated time. */
	public static final int OVERHEAT_TIMEOUT = 30_000;

	/** The length of the restart phase at multiplier 1, in ms of simulated time. */
	public static final int RESTART_TIME = 5_000;

	/** The most recent packages shown in package tracking. */
	public static final int MAX_PACKETS = 100;

	private ModelConstants() {
	}
}
