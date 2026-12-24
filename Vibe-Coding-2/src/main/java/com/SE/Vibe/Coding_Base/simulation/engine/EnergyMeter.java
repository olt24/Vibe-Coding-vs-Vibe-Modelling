package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;

import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * The energy of the machines, in microjoules: a watt for a microsecond. In whole
 * numbers nothing is lost to rounding, however the time is cut into pieces. Time
 * is cut at every minute boundary, so that each minute and hour gets exactly what
 * was used within it (PLAN.md I-17).
 */
class EnergyMeter {

	/** How many of the latest minutes the series per minute keeps. */
	static final int MINUTES_KEPT = 300;

	private static final long MICROS_PER_MINUTE = 60_000_000;
	private static final double MICROJOULES_PER_WH = 3_600e6;

	private final long[] perMachine = new long[Machine.values().length];
	/** The total of all machines in each hour in which time has passed. */
	private final List<long[]> hours = new ArrayList<>();
	/** The total of each of the latest minutes in which time has passed. */
	private final Deque<long[]> minutes = new ArrayDeque<>();
	private long minutesBegun;

	/**
	 * Adds a stretch of time in which every machine drew the same power throughout.
	 * Stretches must follow one another, starting at time 0.
	 *
	 * @param watts the power of each machine, by its ordinal
	 */
	void add(long fromMicros, long toMicros, int[] watts) {
		for (long from = fromMicros; from < toMicros;) {
			long minute = from / MICROS_PER_MINUTE;
			long to = Math.min(toMicros, (minute + 1) * MICROS_PER_MINUTE);
			long total = 0;
			for (int i = 0; i < perMachine.length; i++) {
				long energy = watts[i] * (to - from);
				perMachine[i] += energy;
				total += energy;
			}
			if (minute == minutesBegun) {
				minutesBegun++;
				minutes.addLast(new long[1]);
				if (minutes.size() > MINUTES_KEPT) {
					minutes.removeFirst();
				}
				if (minute % 60 == 0) {
					hours.add(new long[1]);
				}
			}
			minutes.getLast()[0] += total;
			hours.get(hours.size() - 1)[0] += total;
			from = to;
		}
	}

	double machineWh(Machine machine) {
		return wh(perMachine[machine.ordinal()]);
	}

	double totalWh() {
		long total = 0;
		for (long energy : perMachine) {
			total += energy;
		}
		return wh(total);
	}

	List<Double> perHourWh() {
		return hours.stream().map(hour -> wh(hour[0])).toList();
	}

	List<Double> perMinuteWh() {
		return minutes.stream().map(minute -> wh(minute[0])).toList();
	}

	private static double wh(long microjoules) {
		return microjoules / MICROJOULES_PER_WH;
	}
}
