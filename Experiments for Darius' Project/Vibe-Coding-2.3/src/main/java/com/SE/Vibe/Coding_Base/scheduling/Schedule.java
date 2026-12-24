package com.SE.Vibe.Coding_Base.scheduling;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.time.LocalDateTime;

/**
 * A recurring maintenance interval for one machine (SRS Table 5.1). Times are local date-times without a
 * time zone (I-17). {@code exactTimeSpecified} means confirmed.
 *
 * @param machine a schedule key, for example vacuumGripper1
 * @param durationUnit minutes or hours
 * @param repeatUnit hours, days, weeks, months or years
 */
public record Schedule(long scheduleId, String description, String machine, int duration, String durationUnit,
		int repeatEvery, String repeatUnit, @JsonFormat(pattern = Schedule.TIME_PATTERN) LocalDateTime startTime,
		boolean exactTimeSpecified, boolean applyToMonitoring) {

	/** How schedule times are written in JSON and CSV. */
	public static final String TIME_PATTERN = "yyyy-MM-dd'T'HH:mm";
}
