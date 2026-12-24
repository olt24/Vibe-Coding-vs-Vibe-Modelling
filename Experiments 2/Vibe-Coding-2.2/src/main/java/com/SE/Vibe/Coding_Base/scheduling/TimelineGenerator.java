package com.SE.Vibe.Coding_Base.scheduling;

import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

/**
 * The simulated hourly throughput timeline of a machine for one month (SCH-9, steps 5 and 6 after the SCH table). The
 * values come from a generator seeded by machine, year and month, so a machine's month never changes.
 */
public final class TimelineGenerator {

	private TimelineGenerator() {
	}

	/** One hour: throughput, error rate in percent and score (throughput x (1 + error rate as a fraction), I-22). */
	public record Point(LocalDateTime time, int throughput, double errorRate, double score) {
	}

	public record Timeline(String machine, int year, int month, List<Point> points, Point best, Point secondBest) {
	}

	/** The timeline of the machine (a schedule key) for the month, from 00:00 on day 1 to the last hour of the month. */
	public static Timeline generate(String machine, YearMonth month) {
		int lineIndex = Schedule.MACHINES.indexOf(machine);
		if (lineIndex < 0) {
			throw new IllegalArgumentException("Unknown machine " + machine);
		}
		Random random = new Random(lineIndex * 1_000_000L + month.getYear() * 100L + month.getMonthValue());
		int offset = random.nextInt(30);
		List<Point> points = new ArrayList<>(month.lengthOfMonth() * 24);
		for (int day = 1; day <= month.lengthOfMonth(); day++) {
			for (int hour = 0; hour < 24; hour++) {
				int throughputNoise = random.nextInt(101) - 50;
				double errorNoise = random.nextDouble() - 0.5;
				int throughput = Math.max(0, throughputBase(hour) + offset + 3 * month.getMonthValue() + throughputNoise);
				double errorRate = Math.max(0, errorBase(hour) + 0.1 * (offset % 5) + errorNoise);
				points.add(new Point(month.atDay(day).atTime(hour, 0), throughput, errorRate, throughput * (1 + errorRate / 100)));
			}
		}
		Point best = null;
		Point second = null;
		for (Point p : points) { // strictly lower scores only, so equal scores keep the earlier hour
			if (best == null || p.score() < best.score()) {
				second = best;
				best = p;
			} else if (second == null || p.score() < second.score()) {
				second = p;
			}
		}
		return new Timeline(machine, month.getYear(), month.getMonthValue(), points, best, second);
	}

	static int throughputBase(int hour) {
		return hour < 6 ? 60 : hour < 12 ? 140 : hour < 18 ? 180 : 100;
	}

	static double errorBase(int hour) {
		return hour < 6 ? 2 : hour < 18 ? 1 : 1.5;
	}
}
