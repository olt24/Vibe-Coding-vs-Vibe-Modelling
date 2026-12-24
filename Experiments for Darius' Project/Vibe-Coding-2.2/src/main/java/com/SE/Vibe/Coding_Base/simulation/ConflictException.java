package com.SE.Vibe.Coding_Base.simulation;

/** The run's state does not allow the action (HTTP 409). */
final class ConflictException extends RuntimeException {
	ConflictException(String message) {
		super(message);
	}
}
