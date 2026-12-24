package com.SE.Vibe.Coding_Base.simulation.run;

/** The action is not allowed in the run's current state (409). */
public class ConflictException extends RuntimeException {

	public ConflictException(String message) {
		super(message);
	}
}
