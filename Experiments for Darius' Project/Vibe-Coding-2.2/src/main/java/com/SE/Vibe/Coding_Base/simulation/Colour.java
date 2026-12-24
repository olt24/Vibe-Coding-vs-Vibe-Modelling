package com.SE.Vibe.Coding_Base.simulation;

/** Colour of a workpiece. */
public enum Colour {
	RED, BLUE;

	/** The lower-case name used in log lines. */
	public String label() {
		return name().toLowerCase();
	}
}
