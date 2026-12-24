package com.SE.Vibe.Coding_Base.scheduling;

import java.time.LocalDateTime;

/** A validated edit of a schedule (SCH-5); {@code timePicked} says a suggested time was chosen (step 18). */
public record ScheduleUpdate(String description, String machine, LocalDateTime startTime, int duration, String durationUnit,
		int repeatEvery, String repeatUnit, boolean applyToMonitoring, boolean timePicked) {
}
