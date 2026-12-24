package com.SE.Vibe.Coding_Base.simulation;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * The simulated machine of one slot of one run (SRS Table 5.1). The subtypes run the processes of Table 4.1
 * and hold the internal attributes that their transitions change.
 */
public abstract class SimMachine {

	private final SlotType type;
	private SlotState currentState = SlotState.INIT;
	private boolean running;
	/** Number of the workpiece whose surcharge was last logged; workpieces are numbered from 1. */
	private int surchargeLogged;

	SimMachine(SlotType type) {
		this.type = type;
	}

	public SlotType type() {
		return type;
	}

	public SlotState currentState() {
		return currentState;
	}

	void enter(SlotState state) {
		currentState = state;
	}

	public boolean running() {
		return running;
	}

	void setRunning(boolean running) {
		this.running = running;
	}

	/** The internal attributes of the subtype under their names of Table 5.1, as they are now. */
	public Map<String, Object> internalAttributes() {
		return new LinkedHashMap<>();
	}

	/** The transitions for one workpiece, in order. */
	public abstract List<Transition> process();

	/** Additional plant time that the given step takes for this workpiece if it succeeds. */
	int extraTimeMs(int step, Workpiece workpiece) {
		return 0;
	}

	/**
	 * Called after a step succeeded, with its extra time already counted.
	 *
	 * @return the log line about extra time that is now due, or null
	 */
	String succeeded(int step, Workpiece workpiece) {
		return null;
	}

	/** The line about a surcharge on every transition of a workpiece: once per workpiece (I-1). */
	String surchargeLine(Workpiece workpiece, int surchargeMs) {
		if (surchargeMs == 0 || surchargeLogged == workpiece.number()) {
			return null;
		}
		surchargeLogged = workpiece.number();
		return "Colour surcharge for " + SlotProcessor.colour(workpiece) + " workpiece " + workpiece.number() + " (+"
				+ surchargeMs + " ms per transition)";
	}
}
