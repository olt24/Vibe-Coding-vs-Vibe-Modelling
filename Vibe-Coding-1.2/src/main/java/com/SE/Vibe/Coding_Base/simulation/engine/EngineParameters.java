package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.Collections;
import java.util.EnumMap;
import java.util.Map;

import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * What a run is simulated with. The speed multiplier s of a run is not part of it: it only says how fast
 * simulated time passes. g and the multipliers have at most one decimal (SRS Table 3.2), so they are held
 * in tenths, which keeps all arithmetic exact.
 *
 * <p>The ranges that a user may choose from are checked where parameters come in. Here only what the
 * engine needs is required: positive values small enough that no calculation can overflow.
 *
 * @param durationMinutes T, the simulated duration in minutes
 * @param packageIntervalTenths g, the package generation interval, in tenths of a simulated minute
 * @param speedTenths every machine's speed multiplier m in tenths, so 10 means 1.0
 */
public record EngineParameters(int durationMinutes, int packageIntervalTenths, Map<Machine, Integer> speedTenths) {

	/** 365 days. */
	public static final int MAX_DURATION_MINUTES = 525_600;
	private static final int MAX_INTERVAL_TENTHS = 100_000;
	private static final int MAX_SPEED_TENTHS = 1_000;
	private static final int NORMAL_SPEED = 10;

	public EngineParameters {
		require("durationMinutes", durationMinutes, MAX_DURATION_MINUTES);
		require("packageIntervalTenths", packageIntervalTenths, MAX_INTERVAL_TENTHS);
		EnumMap<Machine, Integer> copy = new EnumMap<>(Machine.class);
		copy.putAll(speedTenths);
		for (Machine machine : Machine.values()) {
			Integer speed = copy.get(machine);
			if (speed == null) {
				throw new IllegalArgumentException("No speed multiplier for " + machine.machineName());
			}
			require("The speed multiplier of " + machine.machineName(), speed, MAX_SPEED_TENTHS);
		}
		speedTenths = Collections.unmodifiableMap(copy);
	}

	/** Parameters with every machine at m = 1.0. */
	public static EngineParameters of(int durationMinutes, int packageIntervalTenths) {
		EnumMap<Machine, Integer> speeds = new EnumMap<>(Machine.class);
		for (Machine machine : Machine.values()) {
			speeds.put(machine, NORMAL_SPEED);
		}
		return new EngineParameters(durationMinutes, packageIntervalTenths, speeds);
	}

	/** These parameters with another speed multiplier for one machine. */
	public EngineParameters withSpeed(Machine machine, int tenths) {
		EnumMap<Machine, Integer> speeds = new EnumMap<>(speedTenths);
		speeds.put(machine, tenths);
		return new EngineParameters(durationMinutes, packageIntervalTenths, speeds);
	}

	private static void require(String name, int value, int max) {
		if (value < 1 || value > max) {
			throw new IllegalArgumentException(name + " must be from 1 to " + max + ", not " + value);
		}
	}
}
