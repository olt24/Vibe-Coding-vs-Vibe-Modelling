package com.SE.Vibe.Coding_Base.live;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Arrays;
import java.util.List;
import java.util.concurrent.atomic.AtomicLongArray;
import java.util.concurrent.locks.LockSupport;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;

/**
 * Line messages at 500 per second whose changes can be told apart. Three attributes that take any
 * number get the running numbers 1, 2, 3 and so on. A receiver that has the number k has seen, or
 * seen replaced by something newer, every change up to k (PLAN.md I-6). The other messages are what
 * most of the line's traffic is like: a boolean that changes and a signal that is ignored.
 */
final class NumberedLoad {

	static final int RATE = 500;
	/** The kinds of message take turns, so each numbered attribute changes 100 times a second. */
	private static final int KINDS = 5;

	/** The attributes that carry a running number. */
	enum Counter {

		HIGH_BAY("HighBay01", "horizontal", "highbaySensHorizontalEncoderCounter", 1),
		// The twin holds round(c * 5 / 75) mm, so 15 k counts are k mm.
		GRIPPER_1("VacuumGripper01", "height", "vacuumSensVerticalEncoderCounter", 15),
		GRIPPER_2("VacuumGripper02", "height", "vacuumSensVerticalEncoderCounter", 15);

		final String machine;
		final String attribute;
		private final String signal;
		private final int countsPerStep;

		Counter(String machine, String attribute, String signal, int countsPerStep) {
			this.machine = machine;
			this.attribute = attribute;
			this.signal = signal;
			this.countsPerStep = countsPerStep;
		}
	}

	private final int messages;
	private final int numbers;
	/** Per counter, the {@code System.nanoTime()} at which the message with each number arrived. */
	private final AtomicLongArray[] arrivals = new AtomicLongArray[Counter.values().length];
	private final long[] processingNanos;
	private volatile long tookNanos;

	NumberedLoad(int seconds) {
		messages = RATE * seconds;
		numbers = messages / KINDS;
		for (int i = 0; i < arrivals.length; i++) {
			arrivals[i] = new AtomicLongArray(numbers + 1);
		}
		processingNanos = new long[messages];
	}

	/** The last number each counter gets. */
	int lastNumber() {
		return numbers;
	}

	long arrival(Counter counter, int number) {
		return arrivals[counter.ordinal()].get(number);
	}

	/** From the first message to the last, which at the full rate is just under the seconds asked for. */
	double tookSeconds() {
		return tookNanos / 1e9;
	}

	/** The processing time that this share of the messages did not exceed. */
	double processingMillis(double share) {
		long[] sorted = processingNanos.clone();
		Arrays.sort(sorted);
		return sorted[(int) Math.ceil(share * sorted.length) - 1] / 1e6;
	}

	/** Feeds the processor on an absolute timetable, so that delays do not lower the rate. */
	void feed(MessageProcessor processor) {
		long start = System.nanoTime();
		for (int i = 0; i < messages; i++) {
			long due = start + i * 1_000_000_000L / RATE;
			for (long left = due - System.nanoTime(); left > 0; left = due - System.nanoTime()) {
				LockSupport.parkNanos(left);
			}
			int kind = i % KINDS;
			int number = i / KINDS + 1;
			String machine;
			String signal;
			String value;
			if (kind < Counter.values().length) {
				Counter counter = Counter.values()[kind];
				machine = counter.machine;
				signal = counter.signal;
				value = Integer.toString(number * counter.countsPerStep);
			}
			else if (kind == 3) {
				machine = "ConveyorBelt01";
				signal = "conveyorActForward";
				value = Boolean.toString(number % 2 == 0);
			}
			else {
				machine = "PunchingMachine01";
				signal = "punchingMachineActPunch";
				value = "true";
			}
			String topic = "PLC/Island 1/Station/" + machine + "/measurements/internal/" + signal;
			byte[] payload = ("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8);
			long arrived = System.nanoTime();
			if (kind < Counter.values().length) {
				arrivals[kind].set(number, arrived);
			}
			processor.process(topic, payload, Instant.now());
			processingNanos[i] = System.nanoTime() - arrived;
		}
		tookNanos = System.nanoTime() - start;
	}

	/** The share of these delays that are at most one second. A change that never arrived is a delay too. */
	static double shareWithinASecond(List<Long> delays) {
		return delays.stream().filter(delay -> delay <= 1_000_000_000L).count() / (double) delays.size();
	}
}
