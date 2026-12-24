package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Deque;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;

import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * Adds up energy exactly: in microjoules, which are watts times microseconds, as whole numbers. A year at
 * full power of all six machines is far below the largest {@code long}.
 */
final class EnergyMeter {

	private static final long MICROS_PER_MINUTE = 60_000_000L;
	private static final long MICROS_PER_HOUR = 60 * MICROS_PER_MINUTE;
	private static final double MICROJOULES_PER_WATT_HOUR = 3_600_000_000d;

	private final long[] perMachine = new long[Machine.values().length];
	/** One entry for each hour that time has entered, the whole run long. */
	private final List<long[]> hours = new ArrayList<>();
	/** One entry for each of the latest minutes that time has entered. */
	private final Deque<long[]> minutes = new ArrayDeque<>();
	private long minutesEntered;

	/**
	 * Adds the energy of a stretch of time during which no machine's power changed. Stretches have to
	 * follow each other without a gap, from time 0.
	 *
	 * @param watts each machine's power, in process order
	 */
	void add(long fromMicros, long toMicros, long[] watts) {
		long total = 0;
		for (int i = 0; i < perMachine.length; i++) {
			perMachine[i] += watts[i] * (toMicros - fromMicros);
			total += watts[i];
		}
		long from = fromMicros;
		while (from < toMicros) {
			long minute = from / MICROS_PER_MINUTE;
			long to = Math.min(toMicros, (minute + 1) * MICROS_PER_MINUTE);
			// An entry is made when time first enters its interval, so none is ever empty.
			if (minute == minutesEntered) {
				minutes.addLast(new long[1]);
				minutesEntered++;
				if (minutes.size() > RunResults.MINUTE_ENTRIES) {
					minutes.removeFirst();
				}
			}
			if (from / MICROS_PER_HOUR == hours.size()) {
				hours.add(new long[1]);
			}
			minutes.getLast()[0] += total * (to - from);
			hours.get(hours.size() - 1)[0] += total * (to - from);
			from = to;
		}
	}

	/** Each machine's energy in Wh, in process order. */
	Map<Machine, Double> perMachine() {
		Map<Machine, Double> result = new EnumMap<>(Machine.class);
		for (Machine machine : Machine.values()) {
			result.put(machine, wattHours(perMachine[machine.ordinal()]));
		}
		return Collections.unmodifiableMap(result);
	}

	/** The sum of the six machines, in Wh. */
	double total() {
		long total = 0;
		for (long energy : perMachine) {
			total += energy;
		}
		return wattHours(total);
	}

	List<Double> hourly() {
		return hours.stream().map(entry -> wattHours(entry[0])).toList();
	}

	List<Double> latestMinutes() {
		return minutes.stream().map(entry -> wattHours(entry[0])).toList();
	}

	private static double wattHours(long microjoules) {
		return microjoules / MICROJOULES_PER_WATT_HOUR;
	}
}
