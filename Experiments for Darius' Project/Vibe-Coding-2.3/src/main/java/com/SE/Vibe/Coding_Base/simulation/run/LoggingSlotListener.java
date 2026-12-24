package com.SE.Vibe.Coding_Base.simulation.run;

import com.SE.Vibe.Coding_Base.simulation.Colour;
import com.SE.Vibe.Coding_Base.simulation.SlotListener;
import com.SE.Vibe.Coding_Base.simulation.SlotOutcome;
import com.SE.Vibe.Coding_Base.simulation.Workpiece;

/** Writes the events of a slot into its action log with the fixed texts of SIM-7. */
public final class LoggingSlotListener implements SlotListener {

	private final SlotLog log;
	private final boolean verbose;

	public LoggingSlotListener(SlotLog log, boolean verbose) {
		this.log = log;
		this.verbose = verbose;
	}

	private static String colour(Colour c) {
		return c == Colour.RED ? "red" : "blue";
	}

	@Override
	public void workpieceStarted(Workpiece w) {
		if (verbose) {
			log.add("Workpiece " + w.number() + " (" + colour(w.colour()) + ") started");
		}
	}

	@Override
	public void stateEntered(String state) {
		if (verbose) {
			log.add("State " + state);
		}
	}

	@Override
	public void toolSwap(Colour colour, Workpiece w, int ms) {
		log.add("Tool swap to " + colour(colour) + " for workpiece " + w.number() + " (+" + ms + " ms)");
	}

	@Override
	public void surcharge(Colour colour, Workpiece w, int msPerTransition) {
		log.add("Colour surcharge for " + colour(colour) + " workpiece " + w.number() + " (+" + msPerTransition
				+ " ms per transition)");
	}

	@Override
	public void errorOccurred(Workpiece w, String message, boolean recoverable) {
		log.add("Error on workpiece " + w.number() + ": " + message);
	}

	@Override
	public void retry(Workpiece w, int k, int max) {
		log.add("Retry " + k + " of " + max + " for workpiece " + w.number());
	}

	@Override
	public void fatalError(String message) {
		log.add("Fatal error: " + message);
	}

	@Override
	public void slotEnded(int processed, int total, SlotOutcome outcome) {
		log.add((outcome == SlotOutcome.FINISHED ? "Slot finished: " : "Slot ended: ") + processed + "/" + total + " workpieces");
	}
}
