package com.SE.Vibe.Coding_Base.simulation.run;

/** A start or stop that cannot be done. The message is meant for the user. */
public class RunRefusedException extends RuntimeException {

	private static final long serialVersionUID = 1L;

	public enum Reason {
		/** A start while a run is active. */
		ALREADY_ACTIVE("A run is already active"),
		/** A stop while no run is active. */
		NONE_ACTIVE("No run is active"),
		/** The backend is stopping. */
		STOPPING("The backend is stopping"),
		/** A run could not be written when it started. */
		NOT_STORED("The run could not be stored, so it was not started"),
		/** A run has ended, but its results could not be written yet. */
		END_NOT_STORED("The run has ended, but its results could not be stored yet; the backend keeps trying");

		private final String message;

		Reason(String message) {
			this.message = message;
		}
	}

	private final Reason reason;

	RunRefusedException(Reason reason, Throwable cause) {
		super(reason.message, cause);
		this.reason = reason;
	}

	RunRefusedException(Reason reason) {
		this(reason, null);
	}

	public Reason reason() {
		return reason;
	}
}
