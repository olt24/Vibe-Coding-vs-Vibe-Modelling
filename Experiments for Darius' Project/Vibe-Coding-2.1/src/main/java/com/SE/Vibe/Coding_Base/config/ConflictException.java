package com.SE.Vibe.Coding_Base.config;

/** An action that the current state does not allow; answered with HTTP 409. */
public class ConflictException extends RuntimeException {

	private static final long serialVersionUID = 1L;

	public ConflictException(String message) {
		super(message);
	}
}
