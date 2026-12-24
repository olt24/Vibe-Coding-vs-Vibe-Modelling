package com.SE.Vibe.Coding_Base.scheduling;

import java.time.DateTimeException;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * When a schedule occurs. Occurrence k is always the original start plus k intervals in local time, so a
 * schedule that starts on the 31st returns to the 31st after a shorter month (SRS SCH-2, I-17, I-20).
 */
public final class Occurrences {

	/** How far past its start a schedule is shown (CALENDAR_HORIZON). */
	static final int HORIZON_YEARS = 2;

	private Occurrences() {
	}

	/** The occurrences on the days from {@code from} to {@code to}, both included, within the horizon. */
	public static List<LocalDateTime> between(Schedule schedule, LocalDate from, LocalDate to) {
		LocalDateTime start = schedule.startTime();
		LocalDateTime horizon = start.plusYears(HORIZON_YEARS);
		List<LocalDateTime> found = new ArrayList<>();
		for (long k = 0;; k++) {
			LocalDateTime time = occurrence(schedule, k);
			if (time == null || time.isAfter(horizon) || time.toLocalDate().isAfter(to)) {
				return found;
			}
			if (!time.toLocalDate().isBefore(from)) {
				found.add(time);
			}
		}
	}

	/**
	 * The first occurrence at or after the given time, however far that is from the start (SRS SCH-3, I-20), or
	 * null if it lies beyond what a date can express.
	 */
	public static LocalDateTime next(Schedule schedule, LocalDateTime now) {
		// Jumps close to the time instead of stepping from the start, which may be millions of intervals ago.
		// One interval earlier, because a month end that moved back can make the whole units one too many.
		long whole = schedule.repeatUnit().between(schedule.startTime(), now) / schedule.repeatEvery();
		for (long k = Math.max(0, whole - 1);; k++) {
			LocalDateTime time = occurrence(schedule, k);
			if (time == null || !time.isBefore(now)) {
				return time;
			}
		}
	}

	/**
	 * The last occurrence at or before the given time, however far that is from the start (SRS SCH-8), or null if
	 * the schedule has not started by then.
	 */
	public static LocalDateTime latest(Schedule schedule, LocalDateTime now) {
		if (schedule.startTime().isAfter(now)) {
			return null;
		}
		// Starts as next does; that occurrence is never after the time.
		long whole = schedule.repeatUnit().between(schedule.startTime(), now) / schedule.repeatEvery();
		LocalDateTime latest = schedule.startTime();
		for (long k = Math.max(0, whole - 1);; k++) {
			LocalDateTime time = occurrence(schedule, k);
			if (time == null || time.isAfter(now)) {
				return latest;
			}
			latest = time;
		}
	}

	/** Occurrence k, counted from 0, or null if it lies beyond what a date can express. */
	static LocalDateTime occurrence(Schedule schedule, long k) {
		try {
			return schedule.repeatUnit().after(schedule.startTime(), Math.multiplyExact(k, schedule.repeatEvery()));
		} catch (DateTimeException | ArithmeticException beyond) {
			return null;
		}
	}
}
