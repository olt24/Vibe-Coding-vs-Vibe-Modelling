package com.SE.Vibe.Coding_Base.ingestion;

/** The value of a message does not have the type its signal needs. */
public class InvalidValueException extends RuntimeException {

	public InvalidValueException(String message) {
		super(message);
	}
}
