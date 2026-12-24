package com.SE.Vibe.Coding_Base.optimization;

/** A request for suggestions that cannot be accepted. The message is meant for the user. */
public class InvalidRequestException extends RuntimeException {

	private static final long serialVersionUID = 1L;

	InvalidRequestException(String message) {
		super(message);
	}
}
