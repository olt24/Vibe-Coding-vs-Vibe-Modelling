package com.SE.Vibe.Coding_Base.scheduling;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

/** A schedule as stored (Table 5.1). {@code machine} is the schedule key; times are local (I-17). */
public record Schedule(long id, String description, String machine, int duration, String durationUnit, int repeatEvery,
		String repeatUnit, LocalDateTime startTime, boolean exactTimeSpecified, boolean applyToMonitoring) {

	public static final DateTimeFormatter MINUTES = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm");

	public static final List<String> MACHINES = List.of("sortingLine", "vacuumGripper1", "conveyorBelt", "vacuumGripper2",
			"multiProcessing", "highBay");
	public static final List<String> DURATION_UNITS = List.of("minutes", "hours");
	public static final List<String> REPEAT_UNITS = List.of("hours", "days", "weeks", "months", "years");

	/**
	 * The JSON of a schedule: the attribute names of Table 5.1, {@code startTime} and {@code nextOccurrence} as
	 * {@code yyyy-MM-ddTHH:mm}.
	 */
	public record View(long id, String description, String machine, int duration, String durationUnit, int repeatEvery,
			String repeatUnit, String startTime, boolean exactTimeSpecified, boolean applyToMonitoring, String nextOccurrence) {
	}

	/** The JSON view; {@code next} is the next occurrence at or after now, or null. */
	public View view(LocalDateTime next) {
		return new View(id, description, machine, duration, durationUnit, repeatEvery, repeatUnit, MINUTES.format(startTime),
				exactTimeSpecified, applyToMonitoring, next == null ? null : MINUTES.format(next));
	}
}
