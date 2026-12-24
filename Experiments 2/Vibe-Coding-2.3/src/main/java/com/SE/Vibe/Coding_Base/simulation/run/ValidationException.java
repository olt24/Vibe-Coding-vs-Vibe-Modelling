package com.SE.Vibe.Coding_Base.simulation.run;

/** A request does not meet SIM-1 / I-9; the message names the problem. */
public class ValidationException extends RuntimeException {

	public ValidationException(String message) {
		super(message);
	}
}
