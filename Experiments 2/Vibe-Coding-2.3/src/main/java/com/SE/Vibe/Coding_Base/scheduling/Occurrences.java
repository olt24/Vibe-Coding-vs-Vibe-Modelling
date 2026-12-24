package com.SE.Vibe.Coding_Base.scheduling;

import java.time.DateTimeException;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Optional;

/**
 * The one place that calculates occurrences: start + k x interval, always counted from the original start,
 * so a month end that was clamped (31 January to 28 February) does not drift.
 */
public final class Occurrences {

	/** CALENDAR_HORIZON: the calendar shows occurrences up to and including start + 2 years (I-20). */
	static final int CALENDAR_HORIZON_YEARS = 2;

	private Occurrences() {
	}

	/** The k-th occurrence, k from 0; empty when it lies beyond what a date can hold. */
	public static Optional<LocalDateTime> nth(Schedule schedule, long k) {
		try {
			return Optional.of(schedule.startTime().plus(Math.multiplyExact(k, (long) schedule.repeatEvery()), unit(schedule)));
		} catch (ArithmeticException | DateTimeException e) {
			return Optional.empty();
		}
	}

	/**
	 * The first occurrence at or after {@code now}, not limited by the calendar horizon (I-20). The search starts
	 * one step before the interval count that has elapsed, so an old schedule needs only a few steps.
	 */
	public static Optional<LocalDateTime> next(Schedule schedule, LocalDateTime now) {
		long k = 0;
		if (now.isAfter(schedule.startTime())) {
			long elapsed = unit(schedule).between(schedule.startTime(), now);
			k = Math.max(0, elapsed / schedule.repeatEvery() - 1);
		}
		for (;; k++) {
			Optional<LocalDateTime> candidate = nth(schedule, k);
			if (candidate.isEmpty() || !candidate.get().isBefore(now)) {
				return candidate;
			}
		}
	}

	/** The latest occurrence at or before {@code now}; empty if the schedule has not started. */
	public static Optional<LocalDateTime> previous(Schedule schedule, LocalDateTime now) {
		if (schedule.startTime().isAfter(now)) {
			return Optional.empty();
		}
		// one step below the elapsed interval count, because clamped month ends can make that count one too large
		long k = Math.max(0, unit(schedule).between(schedule.startTime(), now) / schedule.repeatEvery() - 1);
		LocalDateTime latest = nth(schedule, k).orElseThrow();
		for (Optional<LocalDateTime> next = nth(schedule, ++k); next.isPresent() && !next.get().isAfter(now);
				next = nth(schedule, ++k)) {
			latest = next.get();
		}
		return Optional.of(latest);
	}

	private static ChronoUnit unit(Schedule schedule) {
		return ChronoUnit.valueOf(schedule.repeatUnit().toUpperCase(Locale.ROOT));
	}

	/** The occurrences shown in a calendar between {@code from} and {@code to}, both included. */
	public static List<LocalDateTime> inCalendar(Schedule schedule, LocalDateTime from, LocalDateTime to) {
		LocalDateTime horizon = schedule.startTime().plusYears(CALENDAR_HORIZON_YEARS);
		LocalDateTime last = to.isBefore(horizon) ? to : horizon;
		List<LocalDateTime> found = new ArrayList<>();
		for (long k = 0;; k++) {
			Optional<LocalDateTime> next = nth(schedule, k);
			if (next.isEmpty() || next.get().isAfter(last)) {
				return found;
			}
			if (!next.get().isBefore(from)) {
				found.add(next.get());
			}
		}
	}
}
