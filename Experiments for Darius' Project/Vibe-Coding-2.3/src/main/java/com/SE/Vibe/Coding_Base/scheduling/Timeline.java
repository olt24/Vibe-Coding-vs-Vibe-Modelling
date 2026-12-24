package com.SE.Vibe.Coding_Base.scheduling;

import com.fasterxml.jackson.annotation.JsonFormat;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

/**
 * The time-planning prototype (SCH-9, SRS steps 5 and 6): generated hourly values of one machine's month and the
 * two hours where maintenance would cost least. The values are invented, but the same machine and month always
 * give the same ones.
 */
public final class Timeline {

	public record Point(@JsonFormat(pattern = Schedule.TIME_PATTERN) LocalDateTime time, int throughput, double errorRate) {

		/** Throughput x (1 + error rate as a fraction); lower is better. */
		double score() {
			return throughput * (1 + errorRate / 100);
		}
	}

	/** {@code suggestions} holds the best hour, then the second best. */
	public record Result(String machine, @JsonFormat(pattern = "yyyy-MM") YearMonth month, List<Point> points,
			List<Point> suggestions) {
	}

	private Timeline() {
	}

	static Result of(String machine, YearMonth month) {
		// List.of refuses to look for null, so a missing machine is checked first
		int line = machine == null ? -1 : ScheduleRequestParser.MACHINES.indexOf(machine);
		if (line < 0) {
			throw new InvalidScheduleException("machine must be one of " + String.join(", ", ScheduleRequestParser.MACHINES));
		}
		// the order of the draws is part of the contract: offset, then per hour throughput noise and error noise
		Random random = new Random(line * 1_000_000L + month.getYear() * 100L + month.getMonthValue());
		int offset = random.nextInt(30);
		LocalDateTime start = month.atDay(1).atStartOfDay();
		List<Point> points = new ArrayList<>();
		for (int i = 0; i < month.lengthOfMonth() * 24; i++) {
			LocalDateTime time = start.plusHours(i);
			int hour = time.getHour();
			int throughput = throughputBase(hour) + offset + 3 * month.getMonthValue() + random.nextInt(101) - 50;
			double errorRate = errorBase(hour) + 0.1 * (offset % 5) + random.nextDouble() - 0.5;
			points.add(new Point(time, Math.max(0, throughput), Math.max(0, errorRate)));
		}
		return new Result(machine, month, points, best(points));
	}

	/** The two lowest scores; an equal score does not displace an earlier hour. */
	static List<Point> best(List<Point> points) {
		Point first = null;
		Point second = null;
		for (Point p : points) {
			if (first == null || p.score() < first.score()) {
				second = first;
				first = p;
			} else if (second == null || p.score() < second.score()) {
				second = p;
			}
		}
		return second == null ? List.of(first) : List.of(first, second);
	}

	private static int throughputBase(int hour) {
		return hour < 6 ? 60 : hour < 12 ? 140 : hour < 18 ? 180 : 100;
	}

	private static double errorBase(int hour) {
		return hour < 6 ? 2 : hour < 18 ? 1 : 1.5;
	}
}
