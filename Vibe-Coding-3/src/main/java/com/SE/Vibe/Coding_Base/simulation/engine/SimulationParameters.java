package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.Collections;
import java.util.EnumMap;
import java.util.Map;

import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * What a simulated line depends on, apart from chance (SRS Table 3.2 without the speed s, which only
 * says how fast simulated time passes).
 *
 * <p>This checks only what the engine needs to compute. The narrower ranges of Table 3.2 apply to what
 * a user may start.
 *
 * @param durationMinutes T, the simulated duration
 * @param packageIntervalTenths g in tenths of a minute, so that it is exact: 15 means 1.5 min
 * @param powerMultipliers m of each of the six machines; an activity lasts its duration divided by it
 */
public record SimulationParameters(int durationMinutes, int packageIntervalTenths,
		Map<Machine, Double> powerMultipliers) {

	/** Ten years: far beyond any run, and small enough that no sum of the engine can overflow. */
	static final int LONGEST_DURATION_MINUTES = 10 * 365 * 24 * 60;
	/** Within these, every activity lasts at least a microsecond and no time overflows. */
	static final double SMALLEST_MULTIPLIER = 0.001;
	static final double LARGEST_MULTIPLIER = 1000;

	public SimulationParameters {
		if (durationMinutes < 1 || durationMinutes > LONGEST_DURATION_MINUTES) {
			throw new IllegalArgumentException("T must be 1 to " + LONGEST_DURATION_MINUTES + " minutes, not "
					+ durationMinutes);
		}
		if (packageIntervalTenths < 1) {
			throw new IllegalArgumentException("g must be at least 0.1 minutes, not "
					+ packageIntervalTenths + " tenths");
		}
		Map<Machine, Double> multipliers = new EnumMap<>(Machine.class);
		multipliers.putAll(powerMultipliers);
		for (Machine machine : Machine.values()) {
			Double multiplier = multipliers.get(machine);
			// Written so that "not a number" fails too.
			if (multiplier == null || !(multiplier >= SMALLEST_MULTIPLIER && multiplier <= LARGEST_MULTIPLIER)) {
				throw new IllegalArgumentException("The multiplier of " + machine.machineName() + " must be "
						+ SMALLEST_MULTIPLIER + " to " + LARGEST_MULTIPLIER + ", not " + multiplier);
			}
		}
		powerMultipliers = Collections.unmodifiableMap(multipliers);
	}

	/** T and g with every multiplier 1. */
	public static SimulationParameters withDefaultMultipliers(int durationMinutes, int packageIntervalTenths) {
		Map<Machine, Double> multipliers = new EnumMap<>(Machine.class);
		for (Machine machine : Machine.values()) {
			multipliers.put(machine, 1.0);
		}
		return new SimulationParameters(durationMinutes, packageIntervalTenths, multipliers);
	}

	/** A copy with another multiplier for one machine. */
	public SimulationParameters withMultiplier(Machine machine, double multiplier) {
		Map<Machine, Double> changed = new EnumMap<>(Machine.class);
		changed.putAll(powerMultipliers);
		changed.put(machine, multiplier);
		return new SimulationParameters(durationMinutes, packageIntervalTenths, changed);
	}

	public double multiplier(Machine machine) {
		return powerMultipliers.get(machine);
	}
}
