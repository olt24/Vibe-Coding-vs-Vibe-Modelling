package com.SE.Vibe.Coding_Base.simulation;

/** Events of a slot, used for the action log in a later change. All methods do nothing by default. */
public interface SlotListener {

	SlotListener NONE = new SlotListener() {
	};

	default void workpieceStarted(Workpiece workpiece) {
	}

	default void stateEntered(String state) {
	}

	/** The sorting line changed its tool to the colour of the workpiece (+ms on that transition). */
	default void toolSwap(Colour colour, Workpiece workpiece, int ms) {
	}

	/** Reported once per workpiece at its first surcharged transition. */
	default void surcharge(Colour colour, Workpiece workpiece, int msPerTransition) {
	}

	default void errorOccurred(Workpiece workpiece, String message, boolean recoverable) {
	}

	/** A recoverable error led to a new attempt: k-th error of the workpiece out of max allowed. */
	default void retry(Workpiece workpiece, int k, int max) {
	}

	default void fatalError(String message) {
	}

	default void slotEnded(int processed, int total, SlotOutcome outcome) {
	}
}
