package com.SE.Vibe.Coding_Base.monitoring;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.time.temporal.ChronoUnit;
import java.util.Collection;

/** The health score of MON-6, as a pure calculation. */
public final class HealthScore {

	/** Highest score of a machine in ERROR (ERROR_STATE_SCORE_CAP). */
	public static final int ERROR_STATE_SCORE_CAP = 25;
	public static final int UNKNOWN = -1;

	private HealthScore() {
	}

	/** The rounded mean of the machine scores, or {@link #UNKNOWN} if no machine takes part. */
	public static int compute(Collection<? extends MonitoringMachine> machines, LocalDate today) {
		int sum = 0;
		int count = 0;
		for (MonitoringMachine m : machines) {
			Integer score = machineScore(m, today);
			if (score != null) {
				sum += score;
				count++;
			}
		}
		return count == 0 ? UNKNOWN : (int) Math.round((double) sum / count);
	}

	/** The machine's score, or null if its maintenance dates are not both dates with due after last. */
	public static Integer machineScore(MonitoringMachine m, LocalDate today) {
		LocalDate last = date(m.getLastMaintenance());
		LocalDate due = date(m.getMaintenanceDue());
		if (last == null || due == null) {
			return null;
		}
		long total = ChronoUnit.DAYS.between(last, due);
		if (total <= 0) {
			return null;
		}
		long elapsed = ChronoUnit.DAYS.between(last, today);
		int score = (int) Math.round(100 * (1 - (double) elapsed / total));
		score = Math.max(0, Math.min(100, score));
		if (m.getState() == MachineState.ERROR) {
			score = Math.min(score, ERROR_STATE_SCORE_CAP);
		}
		return score;
	}

	/** Parses an ISO date; "Never", "Unknown" and anything else give null. */
	static LocalDate date(String text) {
		if (text == null) {
			return null;
		}
		try {
			return LocalDate.parse(text);
		} catch (DateTimeParseException e) {
			return null;
		}
	}
}
