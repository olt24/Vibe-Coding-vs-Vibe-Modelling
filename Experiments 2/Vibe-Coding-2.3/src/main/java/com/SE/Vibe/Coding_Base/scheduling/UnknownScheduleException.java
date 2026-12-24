package com.SE.Vibe.Coding_Base.scheduling;

/** There is no schedule with this identifier (HTTP 404). */
public class UnknownScheduleException extends RuntimeException {

	public UnknownScheduleException(long id) {
		super("Schedule " + id + " does not exist");
	}
}
