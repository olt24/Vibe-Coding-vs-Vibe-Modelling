package com.SE.Vibe.Coding_Base.simulation.run;

/** A request about runs that cannot be carried out. The message is meant for the user. */
public class RunRefusedException extends RuntimeException {

	private static final long serialVersionUID = 1L;

	/** Why the request cannot be carried out. */
	public enum Reason {
		/** A start while a run is active. */
		ALREADY_RUNNING,
		/** A stop without an active run. */
		NOT_RUNNING,
		/** The database did not take the run. */
		NOT_STORED,
		/** The backend is shutting down. */
		SHUTTING_DOWN
	}

	private final Reason reason;

	RunRefusedException(Reason reason, String message, Throwable cause) {
		super(message, cause);
		this.reason = reason;
	}

	RunRefusedException(Reason reason, String message) {
		this(reason, message, null);
	}

	public Reason reason() {
		return reason;
	}
}
