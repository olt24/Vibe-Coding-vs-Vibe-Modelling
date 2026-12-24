package com.SE.Vibe.Coding_Base.scheduling;

/** Input that creates nothing; the message names the problem (HTTP 400). */
public class InvalidScheduleException extends RuntimeException {

	public InvalidScheduleException(String message) {
		super(message);
	}
}
