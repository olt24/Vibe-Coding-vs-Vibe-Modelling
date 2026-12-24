package com.SE.Vibe.Coding_Base.scheduling;

import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Random;
import java.util.stream.IntStream;

import com.fasterxml.jackson.annotation.JsonFormat;

/**
 * The simulated hourly throughput and error rate of a machine for one month, and its best hours for a
 * maintenance (SRS SCH-9, steps 5 and 6). Offset and noise come from a generator seeded by machine, year and
 * month, so the same month of a machine always has the same values.
 *
 * @param points     one per hour from 00:00 on the first day to 23:00 on the last
 * @param best       the hour with the lowest score
 * @param secondBest the hour with the next lowest score
 */
public record Timeline(ScheduleMachine machine, int year, int month, List<Point> points, Hour best,
		Hour secondBest) {

	/** One hour; the error rate is in percent. */
	public record Point(@JsonFormat(shape = JsonFormat.Shape.STRING, pattern = Schedule.TIME_PATTERN) LocalDateTime time,
			int throughput, double errorRate) {

		/** The score of the hour: lower is better for a maintenance (I-22: the error rate as a fraction). */
		double score() {
			return throughput * (1 + errorRate / 100);
		}
	}

	/** A suggested hour with its one-hour range. */
	public record Hour(@JsonFormat(shape = JsonFormat.Shape.STRING, pattern = Schedule.TIME_PATTERN) LocalDateTime start,
			@JsonFormat(shape = JsonFormat.Shape.STRING, pattern = Schedule.TIME_PATTERN) LocalDateTime end,
			int throughput, double errorRate, double score) {
	}

	/** The timeline of the machine for the month; hours are local, with no daylight-saving adjustment. */
	public static Timeline of(ScheduleMachine machine, YearMonth month) {
		Random random = new Random(machine.ordinal() * 1_000_000L + month.getYear() * 100L + month.getMonthValue());
		int offset = random.nextInt(30);
		LocalDateTime first = month.atDay(1).atStartOfDay();
		List<Point> points = new ArrayList<>();
		for (int hour = 0; hour < month.lengthOfMonth() * 24; hour++) {
			int hourOfDay = hour % 24;
			int throughput = Math.max(0, throughputBase(hourOfDay) + offset + 3 * month.getMonthValue()
					+ random.nextInt(101) - 50);
			double errorRate = Math.max(0, errorBase(hourOfDay) + 0.1 * (offset % 5) + random.nextDouble() - 0.5);
			points.add(new Point(first.plusHours(hour), throughput, errorRate));
		}
		// A stable sort, so equal scores keep the earlier hour first.
		List<Integer> ranked = IntStream.range(0, points.size()).boxed()
				.sorted(Comparator.comparingDouble(index -> points.get(index).score()))
				.toList();
		return new Timeline(machine, month.getYear(), month.getMonthValue(), List.copyOf(points),
				hourOf(points.get(ranked.get(0))), hourOf(points.get(ranked.get(1))));
	}

	private static Hour hourOf(Point point) {
		return new Hour(point.time(), point.time().plusHours(1), point.throughput(), point.errorRate(), point.score());
	}

	private static int throughputBase(int hour) {
		return hour < 6 ? 60 : hour < 12 ? 140 : hour < 18 ? 180 : 100;
	}

	private static double errorBase(int hour) {
		return hour < 6 ? 2 : hour < 18 ? 1 : 1.5;
	}
}
