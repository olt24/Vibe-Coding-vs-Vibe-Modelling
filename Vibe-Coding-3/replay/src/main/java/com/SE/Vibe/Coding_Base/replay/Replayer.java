package com.SE.Vibe.Coding_Base.replay;

import java.util.concurrent.ConcurrentSkipListSet;
import java.util.function.Consumer;

/**
 * Publishes a recording a number of times, in file order and with the recorded spacing.
 *
 * <p>All passes form one sequence: message {@code n} is line {@code n mod size} of pass
 * {@code n / size}. Each is due at a fixed distance from one start, so delays do not add up. At most
 * {@link #MAX_IN_FLIGHT} messages are unacknowledged; none is ever skipped. After a lost connection the
 * replay goes back to the oldest unacknowledged message and keeps the spacing from there, without
 * hurrying to catch up. A repeated message is possible then, a missing one is not.
 */
final class Replayer {

	static final int MAX_IN_FLIGHT = 1_000;

	/** How long a wait may last before the connection is checked again. */
	private static final long LONGEST_SLEEP_NANOS = 100_000_000;
	/** How often to look for an acknowledgement. */
	private static final long ACK_POLL_NANOS = 1_000_000;

	private final Recording recording;
	private final int repetitions;
	private final Link link;
	private final Ticker ticker;
	private final Consumer<String> log;

	Replayer(Recording recording, int repetitions, Link link, Ticker ticker, Consumer<String> log) {
		this.recording = recording;
		this.repetitions = repetitions;
		this.link = link;
		this.ticker = ticker;
		this.log = log;
	}

	/** Returns once the broker has acknowledged the last message of the last pass. */
	void run() throws InterruptedException {
		long total = (long) repetitions * recording.messages().size();
		long next = 0;
		link.connect();
		// The clock reading at which message 0 is due.
		long start = ticker.nanoTime();
		while (true) {
			// A set per connection: a late acknowledgement of an earlier one cannot touch it.
			ConcurrentSkipListSet<Long> unacknowledged = new ConcurrentSkipListSet<>();
			next = publishWhileConnected(next, total, start, unacknowledged);
			while (!unacknowledged.isEmpty() && link.isConnected()) {
				ticker.sleep(ACK_POLL_NANOS);
			}
			if (next == total && unacknowledged.isEmpty()) {
				break;
			}
			link.close();
			Long oldest = unacknowledged.pollFirst();
			if (oldest != null) {
				next = oldest;
			}
			log.accept("Connection lost; reconnecting");
			link.connect();
			// Shift the schedule so that the next message is due now.
			start = ticker.nanoTime() - dueNanos(next);
			log.accept("Resuming at line " + (next % recording.messages().size() + 1));
		}
		link.close();
		log.accept("Published the recording " + repetitions + " time(s); all messages acknowledged");
	}

	private long publishWhileConnected(long next, long total, long start,
			ConcurrentSkipListSet<Long> unacknowledged) throws InterruptedException {
		int size = recording.messages().size();
		while (next < total && waitUntil(start + dueNanos(next)) && waitForRoom(unacknowledged)) {
			Recording.Message message = recording.messages().get((int) (next % size));
			Long number = next;
			unacknowledged.add(number);
			link.publish(message.topic(), message.payload(), () -> unacknowledged.remove(number));
			next++;
			if (next % size == 0) {
				log.accept("Pass " + next / size + " of " + repetitions + " sent");
			}
		}
		return next;
	}

	/** When message {@code n} is due, counted from the due time of the very first message. */
	long dueNanos(long n) {
		int size = recording.messages().size();
		long passLength = recording.durationNanos() + recording.passGapNanos();
		return n / size * passLength + recording.messages().get((int) (n % size)).offsetNanos();
	}

	/** False if the connection is lost before the time comes. */
	private boolean waitUntil(long nanoTime) throws InterruptedException {
		long remaining;
		while (link.isConnected() && (remaining = nanoTime - ticker.nanoTime()) > 0) {
			ticker.sleep(Math.min(remaining, LONGEST_SLEEP_NANOS));
		}
		return link.isConnected();
	}

	private boolean waitForRoom(ConcurrentSkipListSet<Long> unacknowledged) throws InterruptedException {
		// size() walks the set: at most MAX_IN_FLIGHT entries, which costs little at the recorded rates.
		while (link.isConnected() && unacknowledged.size() >= MAX_IN_FLIGHT) {
			ticker.sleep(ACK_POLL_NANOS);
		}
		return link.isConnected();
	}
}
