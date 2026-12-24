package com.SE.Vibe.Coding_Base.scheduling;

import java.nio.charset.StandardCharsets;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;

/** schedules.csv (SCH-7): an unquoted header, then every field quoted; UTF-8 without BOM, LF line ends. */
final class ScheduleCsv {

	static final String HEADER = "machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified";

	private static final DateTimeFormatter TIME = DateTimeFormatter.ofPattern(Schedule.TIME_PATTERN);

	private ScheduleCsv() {
	}

	static byte[] write(List<Schedule> schedules) {
		StringBuilder csv = new StringBuilder(HEADER).append('\n');
		for (Schedule s : schedules) {
			csv.append(row(s)).append('\n');
		}
		return csv.toString().getBytes(StandardCharsets.UTF_8);
	}

	static String row(Schedule s) {
		return Stream.of(s.machine(), s.description(), TIME.format(s.startTime()), String.valueOf(s.duration()),
				s.durationUnit(), String.valueOf(s.repeatEvery()), s.repeatUnit(), String.valueOf(s.exactTimeSpecified()))
				.map(field -> '"' + field.replace("\"", "\"\"") + '"')
				.collect(Collectors.joining(","));
	}
}
