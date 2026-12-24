package com.SE.Vibe.Coding_Base.simulation.engine;

/** What a machine goes through after it has overheated (MOD-6), beside its state of SRS Table 4.2. */
public enum ThermalPhase {

	/** It works as its state says. */
	NONE,

	/** It draws nothing for OVERHEAT_TIMEOUT. */
	OVERHEATED,

	/** It draws RESTART_ENERGY_USAGE for RESTART_TIME. */
	RESTARTING
}
