package com.SE.Vibe.Coding_Base.live;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.concurrent.locks.LockSupport;
import java.util.function.BooleanSupplier;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.fasterxml.jackson.databind.JsonNode;

/**
 * Messages at the rate of SRS PER-1 whose changes can be recognised on arrival
 * at a client. Each message moves one of six counters up by one, so a value names
 * the message that brought it, and a client that gets a value has got every
 * change up to it (PLAN.md I-6).
 */
class LineLoad {

	static final int RATE = 500;

	/** An attribute that counts upward, and the signal that moves it. */
	private record Counter(String machine, String attribute, String signal, int countsPerStep) {
	}

	// A gripper turns 75 counts into 5 mm, so 15 counts are 1 mm.
	private static final List<Counter> COUNTERS = List.of(
			new Counter("VacuumGripper02", "height", "vacuumSensVerticalEncoderCounter", 15),
			new Counter("VacuumGripper02", "forward", "vacuumSensArmEncoderCounter", 15),
			new Counter("VacuumGripper01", "height", "vacuumSensVerticalEncoderCounter", 15),
			new Counter("VacuumGripper01", "forward", "vacuumSensArmEncoderCounter", 15),
			new Counter("HighBay01", "horizontal", "highbaySensHorizontalEncoderCounter", 1),
			new Counter("HighBay01", "height", "highbaySensVerticalEncoderCounter", 1));

	/** When a client received a message. */
	record Receipt(long nanos, JsonNode message) {
	}

	/**
	 * The delays from the arrival of each change to its receipt by one client. A
	 * change that never reached the client has an endless delay.
	 */
	record Delays(long[] sortedNanos) {

		int changes() {
			return sortedNanos.length;
		}

		double shareWithin(long millis) {
			return Arrays.stream(sortedNanos).filter(delay -> delay <= millis * 1_000_000).count()
					/ (double) sortedNanos.length;
		}

		long millisAt(double share) {
			return sortedNanos[(int) Math.min(sortedNanos.length - 1, Math.floor(share * sortedNanos.length))]
					/ 1_000_000;
		}

		@Override
		public String toString() {
			return String.format("%d changes, %.2f %% within 1 s, median %d ms, 95th percentile %d ms, longest %d ms",
					changes(), 100 * shareWithin(1000), millisAt(0.5), millisAt(0.95), millisAt(1));
		}
	}

	private final MessageProcessor processor;
	/** For each counter, when the message for each value arrived. */
	private final List<List<Long>> arrivals = new ArrayList<>();
	private long sent;
	private long slowestProcessNanos;
	private final boolean alsoToggle;

	/**
	 * @param alsoToggle whether every second message flips a value on one of the
	 *                   other three machines, so that all six keep changing
	 */
	LineLoad(MessageProcessor processor, boolean alsoToggle) {
		this.processor = processor;
		this.alsoToggle = alsoToggle;
		COUNTERS.forEach(counter -> arrivals.add(new ArrayList<>()));
	}

	long sent() {
		return sent;
	}

	long slowestProcessMillis() {
		return slowestProcessNanos / 1_000_000;
	}

	/**
	 * Sends at {@link #RATE} messages per second, each due at its time from one
	 * start, as long as the condition holds.
	 *
	 * @return how long the sending took, in nanoseconds
	 */
	long sendWhile(BooleanSupplier more) {
		long start = System.nanoTime();
		long counted = 0;
		for (long i = 0; more.getAsBoolean(); i++) {
			long due = start + i * (1_000_000_000L / RATE);
			for (long wait = due - System.nanoTime(); wait > 0; wait = due - System.nanoTime()) {
				LockSupport.parkNanos(wait);
			}
			if (alsoToggle && i % 2 == 1) {
				toggle(i / 2);
			} else {
				count((int) (counted++ % COUNTERS.size()));
			}
		}
		return System.nanoTime() - start;
	}

	private void count(int index) {
		Counter counter = COUNTERS.get(index);
		List<Long> times = arrivals.get(index);
		long value = times.size() + 1;
		times.add(System.nanoTime());
		send(counter.machine(), counter.signal(), Long.toString(value * counter.countsPerStep()));
	}

	private void toggle(long i) {
		String on = Boolean.toString(i / 3 % 2 == 0);
		switch ((int) (i % 3)) {
			case 0 -> send("SortingLine01", "sortingLineActMotorConveyor", on);
			case 1 -> send("ConveyorBelt01", "conveyorActForward", on);
			default -> send("MultiProcessing01", "multiProcessingOvenLight", on);
		}
	}

	private void send(String machine, String signal, String value) {
		byte[] payload = ("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8);
		long before = System.nanoTime();
		processor.process("PLC/Island 1/Type/" + machine + "/measurements/internal/" + signal, payload,
				Instant.now());
		slowestProcessNanos = Math.max(slowestProcessNanos, System.nanoTime() - before);
		sent++;
	}

	/** @return whether the messages a client received show the last value of every counter */
	boolean hasFinalValues(List<Receipt> receipts) {
		long[] seen = new long[COUNTERS.size()];
		receipts.forEach(receipt -> forEachCounter(receipt, (index, value) -> seen[index] = Math.max(seen[index], value)));
		for (int i = 0; i < seen.length; i++) {
			if (seen[i] != arrivals.get(i).size()) {
				return false;
			}
		}
		return true;
	}

	/** The delay of each change, to the first message that showed its value or a newer one. */
	Delays delays(List<Receipt> receipts) {
		long[] delays = new long[arrivals.stream().mapToInt(List::size).sum()];
		Arrays.fill(delays, Long.MAX_VALUE);
		int[] first = new int[COUNTERS.size()];
		for (int i = 1; i < first.length; i++) {
			first[i] = first[i - 1] + arrivals.get(i - 1).size();
		}
		int[] covered = new int[COUNTERS.size()];
		for (Receipt receipt : receipts) {
			forEachCounter(receipt, (index, value) -> {
				while (covered[index] < value) {
					delays[first[index] + covered[index]] = receipt.nanos() - arrivals.get(index).get(covered[index]);
					covered[index]++;
				}
			});
		}
		Arrays.sort(delays);
		return new Delays(delays);
	}

	private interface CounterValue {
		void accept(int counter, long value);
	}

	private static void forEachCounter(Receipt receipt, CounterValue action) {
		if (!receipt.message().get("type").textValue().equals("liveTwins")) {
			return;
		}
		for (JsonNode twin : receipt.message().get("data")) {
			for (int i = 0; i < COUNTERS.size(); i++) {
				if (COUNTERS.get(i).machine().equals(twin.get("machineName").textValue())) {
					action.accept(i, twin.get("attributes").get(COUNTERS.get(i).attribute()).asLong());
				}
			}
		}
	}
}
