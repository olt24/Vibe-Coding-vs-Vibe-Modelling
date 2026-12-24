package com.SE.Vibe.Coding_Base.simulation;

public enum SlotOutcome {
	/** Not ended yet; only in progress snapshots of a running slot. */
	RUNNING,
	/** All workpieces processed. */
	FINISHED,
	/** A permanent failure ended the slot. */
	FAILED,
	/** The run was stopped while the slot was working. */
	STOPPED
}
