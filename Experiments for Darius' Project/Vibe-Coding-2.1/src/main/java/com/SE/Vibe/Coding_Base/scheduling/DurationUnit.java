package com.SE.Vibe.Coding_Base.scheduling;

import java.util.Arrays;
import java.util.Optional;

import com.fasterxml.jackson.annotation.JsonValue;

/** Unit of the duration of a maintenance. */
public enum DurationUnit {
	MINUTES("minutes"),
	HOURS("hours");

	private final String key;

	DurationUnit(String key) {
		this.key = key;
	}

	@JsonValue
	public String key() {
		return key;
	}

	public static Optional<DurationUnit> byKey(String key) {
		return Arrays.stream(values()).filter(unit -> unit.key.equals(key)).findFirst();
	}
}
