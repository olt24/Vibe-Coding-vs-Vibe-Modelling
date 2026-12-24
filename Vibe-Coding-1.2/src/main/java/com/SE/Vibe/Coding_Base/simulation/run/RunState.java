package com.SE.Vibe.Coding_Base.simulation.run;

/** What has become of a stored run. */
public enum RunState {

	/** Its results are stored. */
	ENDED,
	/** It is going on; its results are not stored yet. */
	ACTIVE,
	/** It has no results and will get none, because FT-DT was killed or could not store them (PLAN.md I-13). */
	INTERRUPTED
}
