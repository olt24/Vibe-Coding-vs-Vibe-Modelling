package com.SE.Vibe.Coding_Base.scheduling;

/** An unknown schedule (HTTP 404). */
public class ScheduleNotFoundException extends RuntimeException {

	public ScheduleNotFoundException(String message) {
		super(message);
	}
}
