package com.SE.Vibe.Coding_Base.scheduling;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonFormat;

/** One occurrence of a schedule, with what a calendar shows of it. */
public record Occurrence(long scheduleId, String description, ScheduleMachine machine,
		@JsonFormat(shape = JsonFormat.Shape.STRING, pattern = Schedule.TIME_PATTERN) LocalDateTime start,
		boolean exactTimeSpecified) {
}
