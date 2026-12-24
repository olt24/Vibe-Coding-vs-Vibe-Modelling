package com.SE.Vibe.Coding_Base.simulation.run;

/** Run parameters that cannot be accepted. The message is meant for the user and names what is wrong. */
public class InvalidParametersException extends RuntimeException {

	private static final long serialVersionUID = 1L;

	InvalidParametersException(String message) {
		super(message);
	}
}
