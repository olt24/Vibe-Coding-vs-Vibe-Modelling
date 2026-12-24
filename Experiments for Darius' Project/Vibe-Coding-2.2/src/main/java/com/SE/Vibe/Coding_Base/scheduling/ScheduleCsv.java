package com.SE.Vibe.Coding_Base.scheduling;

import java.util.List;

/** The file schedules.csv of SCH-7: unquoted header, then every field of every schedule in double quotes. */
public final class ScheduleCsv {

	public static final String HEADER = "machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified";

	private ScheduleCsv() {
	}

	/** Lines end with {@code \n}; schedules are written in the order given (creation order). */
	public static String write(List<Schedule> schedules) {
		StringBuilder csv = new StringBuilder(HEADER).append('\n');
		for (Schedule s : schedules) {
			csv.append(quote(s.machine())).append(',')
					.append(quote(s.description())).append(',')
					.append(quote(Schedule.MINUTES.format(s.startTime()))).append(',')
					.append(quote(String.valueOf(s.duration()))).append(',')
					.append(quote(s.durationUnit())).append(',')
					.append(quote(String.valueOf(s.repeatEvery()))).append(',')
					.append(quote(s.repeatUnit())).append(',')
					.append(quote(String.valueOf(s.exactTimeSpecified()))).append('\n');
		}
		return csv.toString();
	}

	static String quote(String field) {
		return '"' + field.replace("\"", "\"\"") + '"';
	}
}
