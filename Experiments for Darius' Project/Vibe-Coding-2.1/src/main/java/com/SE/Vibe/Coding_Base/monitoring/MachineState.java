package com.SE.Vibe.Coding_Base.monitoring;

/** State of a monitored machine (SRS Table 3.1). */
public enum MachineState {
	STOPPED,
	RUNNING,
	UNINITIALIZED_IDLE,
	INITIALIZED_IDLE,
	UNINITIALIZED_ACTIVE,
	INITIALIZED_ACTIVE,
	ERROR
}
