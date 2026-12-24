package com.SE.Vibe.Coding_Base.scheduling;

/** A schedule request that breaks SCH-1; the message names the problem. */
public class InvalidScheduleException extends RuntimeException {

	public InvalidScheduleException(String message) {
		super(message);
	}
}
