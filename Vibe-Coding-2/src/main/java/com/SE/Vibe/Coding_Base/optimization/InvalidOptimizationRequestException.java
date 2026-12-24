package com.SE.Vibe.Coding_Base.optimization;

/** A request for suggestions that cannot be used; the message is written for users. */
public class InvalidOptimizationRequestException extends RuntimeException {

	private static final long serialVersionUID = 1L;

	InvalidOptimizationRequestException(String message) {
		super(message);
	}
}
