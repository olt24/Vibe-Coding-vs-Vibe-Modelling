package com.SE.Vibe.Coding_Base.config;

/** An unknown identifier; answered with HTTP 404 and the message. */
public class NotFoundException extends RuntimeException {

	private static final long serialVersionUID = 1L;

	public NotFoundException(String message) {
		super(message);
	}
}
