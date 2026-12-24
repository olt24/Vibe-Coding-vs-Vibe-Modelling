package com.SE.Vibe.Coding_Base.scheduling;

import java.time.LocalDate;

/** A validated request to create a schedule (SCH-1). */
public record ScheduleRequest(String description, String machine, LocalDate startDate, int duration, String durationUnit,
		int repeatEvery, String repeatUnit) {
}
