package com.SE.Vibe.Coding_Base.simulation.engine;

/** The constants of SRS Table 1.3 that the engine uses, under their names there. */
public final class SimulationConstants {

	/** Power in watts of a simulated machine in a wait state. */
	public static final long IDLE_ENERGY_USAGE = 24;
	/** Power in watts of a simulated machine during an activity. */
	public static final long ACTIVE_ENERGY_USAGE = 120;
	/** Power in watts while restarting after overheating. */
	public static final long RESTART_ENERGY_USAGE = 60;
	/** Overheating starts when a heat level exceeds this value. */
	public static final int HEAT_THRESHOLD = 20;
	/** Every heat level drops by 1 at each multiple of this simulated time in milliseconds. */
	public static final long COOLING_INTERVAL_MS = 180_000;
	/** Length of the overheated phase, at 0 W, in simulated milliseconds at m = 1. */
	public static final long OVERHEAT_TIMEOUT = 30_000;
	/** Length of the restart phase in simulated milliseconds at m = 1. */
	public static final long RESTART_TIME = 5_000;
	/** How many of the latest packages the package tracking lists. */
	public static final int MAX_PACKETS = 100;

	private SimulationConstants() {
	}
}
