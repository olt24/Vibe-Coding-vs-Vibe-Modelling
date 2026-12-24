package com.SE.Vibe.Coding_Base.scheduling;

import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;

/** The export of all schedules (SRS SCH-7): a fixed header and one fully quoted row per schedule. */
final class ScheduleCsv {

	static final String HEADER = "machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,"
			+ "exactTimeSpecified";

	private static final DateTimeFormatter TIME = DateTimeFormatter.ofPattern(Schedule.TIME_PATTERN);

	private ScheduleCsv() {
	}

	static String of(List<Schedule> schedules) {
		return Stream.concat(Stream.of(HEADER), schedules.stream().map(ScheduleCsv::row))
				.map(line -> line + "\n")
				.collect(Collectors.joining());
	}

	private static String row(Schedule schedule) {
		return Stream.of(schedule.machine().key(), schedule.description(), TIME.format(schedule.startTime()),
				Integer.toString(schedule.duration()), schedule.durationUnit().key(),
				Integer.toString(schedule.repeatEvery()), schedule.repeatUnit().key(),
				Boolean.toString(schedule.exactTimeSpecified()))
				.map(field -> "\"" + field.replace("\"", "\"\"") + "\"")
				.collect(Collectors.joining(","));
	}
}
