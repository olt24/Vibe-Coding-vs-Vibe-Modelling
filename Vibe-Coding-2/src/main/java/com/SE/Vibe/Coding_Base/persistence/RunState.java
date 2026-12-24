package com.SE.Vibe.Coding_Base.persistence;

/** What a stored run is. */
public enum RunState {

	/** It is going on: its end is not stored yet. */
	ACTIVE,

	/** Its end was never stored, as after a crash (PLAN.md I-13). */
	INTERRUPTED,

	/** Its end and results are stored. */
	ENDED
}
