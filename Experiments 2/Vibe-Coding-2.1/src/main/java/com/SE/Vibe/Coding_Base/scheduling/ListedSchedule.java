package com.SE.Vibe.Coding_Base.scheduling;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonUnwrapped;

/**
 * A schedule as listed: its stored values and when it is next due.
 *
 * @param nextOccurrence the first occurrence at or after now, or null if no date can express it
 */
public record ListedSchedule(@JsonUnwrapped Schedule schedule,
		@JsonFormat(shape = JsonFormat.Shape.STRING, pattern = Schedule.TIME_PATTERN) LocalDateTime nextOccurrence) {
}
