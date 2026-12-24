package com.SE.Vibe.Coding_Base.monitoring;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;
import java.util.OptionalInt;

/** The health score of the line (SRS MON-6). Rounding is exact integer arithmetic, halves up. */
final class HealthScore {

	/** Value of {@code healthScore} when no machine takes part. */
	static final int UNKNOWN = -1;

	/** Highest score of a machine in ERROR. */
	static final int ERROR_STATE_SCORE_CAP = 25;

	private HealthScore() {
	}

	/** The rounded mean of the scores of the participating machines, or {@link #UNKNOWN}. */
	static int of(List<MonitoringMachine> machines, LocalDate today) {
		long sum = 0;
		long count = 0;
		for (MonitoringMachine machine : machines) {
			OptionalInt score = ofMachine(machine, today);
			if (score.isPresent()) {
				sum += score.getAsInt();
				count++;
			}
		}
		return count == 0 ? UNKNOWN : (int) roundedQuotient(sum, count);
	}

	/** Empty unless both maintenance values are dates with the due date after the last one. */
	static OptionalInt ofMachine(MonitoringMachine machine, LocalDate today) {
		Optional<LocalDate> last = date(machine.getLastMaintenance());
		Optional<LocalDate> due = date(machine.getMaintenanceDue());
		if (last.isEmpty() || due.isEmpty() || !due.get().isAfter(last.get())) {
			return OptionalInt.empty();
		}
		long elapsed = ChronoUnit.DAYS.between(last.get(), today);
		long interval = ChronoUnit.DAYS.between(last.get(), due.get());
		// round(100 * (1 - elapsed / interval))
		long score = Math.max(0, Math.min(100, roundedQuotient(100 * (interval - elapsed), interval)));
		if (machine.getState() == MachineState.ERROR) {
			score = Math.min(score, ERROR_STATE_SCORE_CAP);
		}
		return OptionalInt.of((int) score);
	}

	private static long roundedQuotient(long dividend, long divisor) {
		return Math.floorDiv(2 * dividend + divisor, 2 * divisor);
	}

	private static Optional<LocalDate> date(String text) {
		try {
			return Optional.of(LocalDate.parse(text));
		} catch (DateTimeParseException noDate) {
			return Optional.empty();
		}
	}
}
