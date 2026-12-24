package com.SE.Vibe.Coding_Base.simulation.run;

/** A request about a run that cannot be carried out; the message says why and may be shown to the user. */
public final class RunException extends RuntimeException {

	private static final long serialVersionUID = 1;

	public enum Reason {
		/** A run is active, so no other can start. */
		RUN_ACTIVE,
		/** There is no active run. */
		NO_ACTIVE_RUN,
		/** The database did not take the run. */
		NOT_STORED,
		/** The backend is shutting down. */
		SHUTTING_DOWN
	}

	private final Reason reason;

	RunException(Reason reason, String message) {
		super(message);
		this.reason = reason;
	}

	RunException(Reason reason, String message, Throwable cause) {
		super(message, cause);
		this.reason = reason;
	}

	public Reason reason() {
		return reason;
	}
}
