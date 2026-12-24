package com.SE.Vibe.Coding_Base.analysis;

/** What has become of a stored run (PLAN.md I-13). */
public enum RunState {

	/** Its end and results are stored. */
	ENDED,
	/** It is the active run. */
	RUNNING,
	/** It has no end and is not active: the backend ended without ending it. */
	INTERRUPTED
}
