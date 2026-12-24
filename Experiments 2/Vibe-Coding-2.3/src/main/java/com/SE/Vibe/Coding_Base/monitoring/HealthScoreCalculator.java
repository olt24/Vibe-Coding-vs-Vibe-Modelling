package com.SE.Vibe.Coding_Base.monitoring;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.OptionalInt;

/** The health score formulas of MON-6, on exact integers (halves round up). */
public final class HealthScoreCalculator {

	private HealthScoreCalculator() {
	}

	/** Parses an ISO date; "Never", "Unknown" and anything else that is not a date give null. */
	public static LocalDate parseDate(String text) {
		if (text == null) {
			return null;
		}
		try {
			return LocalDate.parse(text);
		} catch (DateTimeParseException e) {
			return null;
		}
	}

	/**
	 * Score of one machine, or empty if it takes no part: both dates must be dates with due
	 * after last. round(100 * (1 - d / D)) clamped to 0..100, at most ERROR_STATE_SCORE_CAP in ERROR.
	 */
	public static OptionalInt machineScore(LocalDate last, LocalDate due, LocalDate today, MachineState state) {
		if (last == null || due == null || !due.isAfter(last)) {
			return OptionalInt.empty();
		}
		long total = ChronoUnit.DAYS.between(last, due);
		long elapsed = ChronoUnit.DAYS.between(last, today);
		// round half up of 100 * (total - elapsed) / total
		long score = Math.floorDiv(200 * (total - elapsed) + total, 2 * total);
		score = Math.max(0, Math.min(100, score));
		if (state == MachineState.ERROR) {
			score = Math.min(score, Constants.ERROR_STATE_SCORE_CAP);
		}
		return OptionalInt.of((int) score);
	}

	/** Rounded (half up) mean of the machine scores, or -1 (unknown) if there are none. */
	public static int healthScore(List<Integer> machineScores) {
		if (machineScores.isEmpty()) {
			return -1;
		}
		long sum = 0;
		for (int s : machineScores) {
			sum += s;
		}
		long n = machineScores.size();
		return (int) Math.floorDiv(2 * sum + n, 2 * n);
	}
}
