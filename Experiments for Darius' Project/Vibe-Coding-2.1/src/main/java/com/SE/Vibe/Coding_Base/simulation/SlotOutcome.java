package com.SE.Vibe.Coding_Base.simulation;

/**
 * How a slot ended.
 *
 * @param kind          finished all workpieces, failed permanently or was stopped
 * @param failureReason {@code <slot machine name>: <message>} after a permanent failure, otherwise null
 */
public record SlotOutcome(Kind kind, String failureReason) {

	public enum Kind {
		FINISHED,
		FAILED,
		STOPPED
	}

	static SlotOutcome finished() {
		return new SlotOutcome(Kind.FINISHED, null);
	}

	static SlotOutcome failed(SlotType slot, String message) {
		return new SlotOutcome(Kind.FAILED, slot.machineName() + ": " + message);
	}

	static SlotOutcome stopped() {
		return new SlotOutcome(Kind.STOPPED, null);
	}
}
