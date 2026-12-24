package com.SE.Vibe.Coding_Base.scheduling;

import java.time.DateTimeException;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;

/**
 * The occurrences of a schedule (SCH-2, I-20): start + k x interval from the original start, so month ends do not
 * drift, from the start up to and including start + {@link #HORIZON_YEARS} years. The only implementation, used by
 * the calendar and every other consumer.
 */
public final class OccurrenceCalculator {

	/** CALENDAR_HORIZON. */
	public static final int HORIZON_YEARS = 2;

	private OccurrenceCalculator() {
	}

	/** All occurrences of the schedule within the horizon. */
	public static List<LocalDateTime> all(Schedule s) {
		return between(s, LocalDateTime.MIN, LocalDateTime.MAX);
	}

	/** The occurrences within the horizon that are not before {@code from} and not after {@code to}. */
	public static List<LocalDateTime> between(Schedule s, LocalDateTime from, LocalDateTime to) {
		List<LocalDateTime> result = new ArrayList<>();
		LocalDateTime start = s.startTime();
		LocalDateTime end = start.plusYears(HORIZON_YEARS);
		if (to.isBefore(end)) {
			end = to;
		}
		for (long k = 0;; k++) {
			LocalDateTime t = occurrence(start, s.repeatUnit(), k * (long) s.repeatEvery());
			if (t == null || t.isAfter(end)) {
				break;
			}
			if (!t.isBefore(from)) {
				result.add(t);
			}
		}
		return result;
	}

	/**
	 * The first occurrence at or after {@code now}, or null if the dates leave the supported range. Not limited by the
	 * horizon (I-20). The step is estimated from the whole units between start and now, then walked forward, so an old
	 * hourly schedule costs a few steps and not hundreds of thousands.
	 */
	public static LocalDateTime next(Schedule s, LocalDateTime now) {
		LocalDateTime start = s.startTime();
		long every = s.repeatEvery();
		long k = 0;
		if (now.isAfter(start)) {
			k = Math.max(0, unit(s.repeatUnit()).between(start, now) / every - 1);
		}
		for (;; k++) {
			LocalDateTime t = occurrence(start, s.repeatUnit(), k * every);
			if (t == null) {
				return null;
			}
			if (!t.isBefore(now)) {
				return t;
			}
		}
	}

	/** The occurrences around a moment: the latest at or before it and the earliest after it; either may be null. */
	public record Around(LocalDateTime last, LocalDateTime next) {
	}

	/**
	 * The latest occurrence at or before {@code now} and the earliest occurrence after it (SCH-8). Not limited by the
	 * horizon. {@code last} is null for a schedule that starts after now, {@code next} where the dates leave the
	 * supported range.
	 */
	public static Around around(Schedule s, LocalDateTime now) {
		LocalDateTime start = s.startTime();
		long every = s.repeatEvery();
		long k = 0;
		if (now.isAfter(start)) {
			k = Math.max(0, unit(s.repeatUnit()).between(start, now) / every - 1);
		}
		LocalDateTime previous = null;
		for (;; k++) {
			LocalDateTime t = occurrence(start, s.repeatUnit(), k * every);
			if (t == null) {
				return new Around(previous, null);
			}
			if (t.isAfter(now)) {
				return new Around(previous, t);
			}
			previous = t;
		}
	}

	private static ChronoUnit unit(String repeatUnit) {
		return switch (repeatUnit) {
			case "hours" -> ChronoUnit.HOURS;
			case "days" -> ChronoUnit.DAYS;
			case "weeks" -> ChronoUnit.WEEKS;
			case "months" -> ChronoUnit.MONTHS;
			default -> ChronoUnit.YEARS;
		};
	}

	/** The k-th occurrence's time, or null when the date would leave the supported range. */
	private static LocalDateTime occurrence(LocalDateTime start, String unit, long steps) {
		try {
			return switch (unit) {
				case "hours" -> start.plusHours(steps);
				case "days" -> start.plusDays(steps);
				case "weeks" -> start.plusWeeks(steps);
				case "months" -> start.plusMonths(steps);
				case "years" -> start.plusYears(steps);
				default -> throw new IllegalArgumentException("Unknown repeat unit " + unit);
			};
		} catch (DateTimeException | ArithmeticException e) {
			return null;
		}
	}
}
