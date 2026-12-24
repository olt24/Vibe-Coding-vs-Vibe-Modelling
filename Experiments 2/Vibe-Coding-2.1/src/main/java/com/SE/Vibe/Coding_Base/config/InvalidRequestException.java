package com.SE.Vibe.Coding_Base.config;

/** A request that the API refuses; answered with HTTP 400 and the message. */
public class InvalidRequestException extends RuntimeException {

	private static final long serialVersionUID = 1L;

	public InvalidRequestException(String message) {
		super(message);
	}
}
