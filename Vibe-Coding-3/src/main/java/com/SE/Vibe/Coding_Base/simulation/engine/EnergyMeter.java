package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Deque;
import java.util.List;

import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * The energy accounts: the exact integral of power over simulated time (SRS MOD-7), per machine and,
 * for all machines together, per simulated hour and minute.
 *
 * <p>Watts times microseconds are microjoules, so every sum is a whole number and nothing is lost to
 * rounding: however the time is cut into pieces, the sums are the same.
 */
final class EnergyMeter {

	static final int MINUTES_KEPT = 300;

	private static final long MICROS_PER_MINUTE = 60 * SimulationEngine.MICROS_PER_SECOND;
	private static final int MINUTES_PER_HOUR = 60;
	private static final double MICROJOULES_PER_WH = 3600.0 * 1_000_000;

	private final long[] perMachine = new long[Machine.values().length];
	private final List<Long> perHour = new ArrayList<>();
	/** The latest minutes, oldest first. */
	private final Deque<Long> perMinute = new ArrayDeque<>();
	/** How many minutes have had an entry, whether it is still kept or not. */
	private long minutes;

	/**
	 * Adds the energy used from one time to a later one at constant power. Each call must start where the
	 * one before ended, the first at time 0.
	 *
	 * @param watts the power of each machine, by its ordinal
	 */
	void add(long fromMicros, long toMicros, int[] watts) {
		long total = 0;
		for (int machine = 0; machine < watts.length; machine++) {
			perMachine[machine] += watts[machine] * (toMicros - fromMicros);
			total += watts[machine];
		}
		long from = fromMicros;
		while (from < toMicros) {
			long minute = from / MICROS_PER_MINUTE;
			long to = Math.min(toMicros, (minute + 1) * MICROS_PER_MINUTE);
			long energy = total * (to - from);
			addToMinute(minute, energy);
			addToHour((int) (minute / MINUTES_PER_HOUR), energy);
			from = to;
		}
	}

	private void addToMinute(long minute, long energy) {
		if (minute == minutes) {
			perMinute.addLast(energy);
			minutes++;
			if (perMinute.size() > MINUTES_KEPT) {
				perMinute.removeFirst();
			}
		}
		else {
			perMinute.addLast(perMinute.removeLast() + energy);
		}
	}

	private void addToHour(int hour, long energy) {
		if (hour == perHour.size()) {
			perHour.add(energy);
		}
		else {
			perHour.set(hour, perHour.get(hour) + energy);
		}
	}

	double machineWh(Machine machine) {
		return wh(perMachine[machine.ordinal()]);
	}

	double totalWh() {
		return wh(Arrays.stream(perMachine).sum());
	}

	List<Double> perHourWh() {
		return perHour.stream().map(EnergyMeter::wh).toList();
	}

	List<Double> perMinuteWh() {
		return perMinute.stream().map(EnergyMeter::wh).toList();
	}

	private static double wh(long microjoules) {
		return microjoules / MICROJOULES_PER_WH;
	}
}
