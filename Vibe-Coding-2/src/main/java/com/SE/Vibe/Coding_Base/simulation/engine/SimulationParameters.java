package com.SE.Vibe.Coding_Base.simulation.engine;

import java.math.BigDecimal;
import java.util.Collections;
import java.util.EnumMap;
import java.util.Map;

import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * What the model runs with. The decimals of the package interval and the speed
 * multipliers are held as whole tenths, so that the model computes exactly. The
 * speed at which a run passes in real time is not among them, as it does not
 * change what happens. The ranges of SRS Table 3.2 are checked where a user's
 * values come in; here a value only has to be one the model can use.
 *
 * @param durationMinutes         T, the simulated duration
 * @param generationIntervalTenths g, the package generation interval, in tenths of a minute
 * @param multiplierTenths        the speed multiplier of each machine in tenths
 */
public record SimulationParameters(int durationMinutes, int generationIntervalTenths,
		Map<Machine, Integer> multiplierTenths) {

	private static final long MICROS_PER_MINUTE = 60_000_000;

	public SimulationParameters {
		requirePositive("The duration", durationMinutes);
		requirePositive("The package generation interval", generationIntervalTenths);
		Map<Machine, Integer> copy = new EnumMap<>(Machine.class);
		copy.putAll(multiplierTenths);
		for (Machine machine : Machine.values()) {
			Integer tenths = copy.get(machine);
			if (tenths == null) {
				throw new IllegalArgumentException("No speed multiplier for " + machine.machineName());
			}
			requirePositive("The speed multiplier of " + machine.machineName(), tenths);
		}
		multiplierTenths = Collections.unmodifiableMap(copy);
	}

	/**
	 * @param generationInterval minutes with at most one decimal
	 * @param multipliers        one per machine, with at most one decimal
	 * @throws IllegalArgumentException naming the value that cannot be used
	 */
	public static SimulationParameters of(int durationMinutes, double generationInterval,
			Map<Machine, Double> multipliers) {
		Map<Machine, Integer> tenths = new EnumMap<>(Machine.class);
		multipliers.forEach((machine, multiplier) -> tenths.put(machine,
				tenths("The speed multiplier of " + machine.machineName(), multiplier)));
		return new SimulationParameters(durationMinutes,
				tenths("The package generation interval", generationInterval), tenths);
	}

	public long durationMicros() {
		return durationMinutes * MICROS_PER_MINUTE;
	}

	public long generationIntervalMicros() {
		return generationIntervalTenths * (MICROS_PER_MINUTE / 10);
	}

	public int multiplierTenths(Machine machine) {
		return multiplierTenths.get(machine);
	}

	/** @return T divided by g, rounded up, computed in whole numbers */
	public long expectedPackages() {
		return (durationMinutes * 10L + generationIntervalTenths - 1) / generationIntervalTenths;
	}

	private static int tenths(String name, double value) {
		try {
			// The shortest decimal form of the number, so that 1.5 is exactly 15 tenths.
			return BigDecimal.valueOf(value).movePointRight(1).intValueExact();
		} catch (NumberFormatException | ArithmeticException unusable) {
			throw new IllegalArgumentException(name + " must be a number with at most one decimal, not " + value);
		}
	}

	private static void requirePositive(String name, int value) {
		if (value <= 0) {
			throw new IllegalArgumentException(name + " must be positive");
		}
	}
}
