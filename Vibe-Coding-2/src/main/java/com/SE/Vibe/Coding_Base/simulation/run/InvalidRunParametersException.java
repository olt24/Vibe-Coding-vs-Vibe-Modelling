package com.SE.Vibe.Coding_Base.simulation.run;

/** Run parameters outside SRS Table 3.2. The message says what is wrong and is meant for the user. */
public class InvalidRunParametersException extends RuntimeException {

	private static final long serialVersionUID = 1L;

	InvalidRunParametersException(String message) {
		super(message);
	}
}
