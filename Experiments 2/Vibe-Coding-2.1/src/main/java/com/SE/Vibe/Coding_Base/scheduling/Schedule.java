package com.SE.Vibe.Coding_Base.scheduling;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonFormat;

/**
 * A recurring maintenance of one machine (SRS Table 5.1).
 *
 * @param startTime          local date and time of the first occurrence
 * @param exactTimeSpecified whether the time is confirmed
 * @param applyToMonitoring  whether its dates are transferred to the monitored machine
 */
public record Schedule(Long id, String description, ScheduleMachine machine, int duration,
		DurationUnit durationUnit, int repeatEvery, RepeatUnit repeatUnit,
		@JsonFormat(shape = JsonFormat.Shape.STRING, pattern = Schedule.TIME_PATTERN) LocalDateTime startTime,
		boolean exactTimeSpecified, boolean applyToMonitoring) {

	/** How schedule times are written: local, to the minute. */
	public static final String TIME_PATTERN = "yyyy-MM-dd'T'HH:mm";

	Schedule withConfirmation(boolean confirmed) {
		return new Schedule(id, description, machine, duration, durationUnit, repeatEvery, repeatUnit, startTime,
				confirmed, applyToMonitoring);
	}

	Schedule withId(long newId) {
		return new Schedule(newId, description, machine, duration, durationUnit, repeatEvery, repeatUnit, startTime,
				exactTimeSpecified, applyToMonitoring);
	}
}
