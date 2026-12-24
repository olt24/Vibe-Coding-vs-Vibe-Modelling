package com.SE.Vibe.Coding_Base.scheduling;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.Arrays;
import java.util.Optional;
import java.util.function.BiFunction;

import com.fasterxml.jackson.annotation.JsonValue;

/** Unit of the interval at which a maintenance repeats. */
public enum RepeatUnit {
	HOURS("hours", ChronoUnit.HOURS, LocalDateTime::plusHours),
	DAYS("days", ChronoUnit.DAYS, LocalDateTime::plusDays),
	WEEKS("weeks", ChronoUnit.WEEKS, LocalDateTime::plusWeeks),
	MONTHS("months", ChronoUnit.MONTHS, LocalDateTime::plusMonths),
	YEARS("years", ChronoUnit.YEARS, LocalDateTime::plusYears);

	private final String key;
	private final ChronoUnit unit;
	private final BiFunction<LocalDateTime, Long, LocalDateTime> add;

	RepeatUnit(String key, ChronoUnit unit, BiFunction<LocalDateTime, Long, LocalDateTime> add) {
		this.key = key;
		this.unit = unit;
		this.add = add;
	}

	@JsonValue
	public String key() {
		return key;
	}

	/** The time the given number of units later, in local time. A day of month that does not exist moves back. */
	LocalDateTime after(LocalDateTime time, long amount) {
		return add.apply(time, amount);
	}

	/** The whole units from one time to a later one; negative if it is earlier. */
	long between(LocalDateTime from, LocalDateTime to) {
		return unit.between(from, to);
	}

	public static Optional<RepeatUnit> byKey(String key) {
		return Arrays.stream(values()).filter(unit -> unit.key.equals(key)).findFirst();
	}
}
