package com.SE.Vibe.Coding_Base.replay;

import java.time.Duration;
import java.util.Locale;
import java.util.concurrent.atomic.AtomicLong;
import java.util.function.BooleanSupplier;
import java.util.function.Consumer;

/**
 * Publishes the lines of a recording cyclically at a fixed rate, to put a known load on a broker and
 * its subscribers (SRS PER-1). The recorded spacing is not used.
 *
 * <p>Message {@code n} is line {@code n mod size} and due {@code n / rate} seconds after one start, so
 * delays do not add up and a short pause is made up. Unlike the {@link Replayer} it sends no message a
 * second time: a repeat would make a subscriber count more messages than were published. A run that
 * loses its connection therefore fails.
 */
final class LoadGenerator {

	static final int MAX_IN_FLIGHT = Replayer.MAX_IN_FLIGHT;
	/** A run whose last message goes out later than this after its due time did not keep the rate. */
	static final Duration LATENESS_LIMIT = Duration.ofSeconds(1);
	/** Without any acknowledgement for this long while one is needed, the run is given up. */
	static final Duration ACKNOWLEDGEMENT_LIMIT = Duration.ofSeconds(30);

	private static final Duration PROGRESS_INTERVAL = Duration.ofSeconds(10);
	private static final long NANOS_PER_SECOND = 1_000_000_000;
	/** How long a wait may last before the connection is checked again. */
	private static final long LONGEST_SLEEP_NANOS = 100_000_000;
	/** How often to look for an acknowledgement. */
	private static final long ACK_POLL_NANOS = 1_000_000;

	/**
	 * @param published how many messages were handed to the connection
	 * @param publishingNanos from the first message to the last
	 * @param failure why the run failed; null if it succeeded
	 */
	record Result(long published, long acknowledged, long publishingNanos, String failure) {

		boolean succeeded() {
			return failure == null;
		}
	}

	private final Recording recording;
	private final int rate;
	private final long total;
	private final Link link;
	private final Ticker ticker;
	private final Consumer<String> log;

	private final AtomicLong acknowledged = new AtomicLong();

	LoadGenerator(Recording recording, LoadSettings settings, Link link, Ticker ticker, Consumer<String> log) {
		this.recording = recording;
		this.rate = settings.rate();
		this.total = settings.messages();
		this.link = link;
		this.ticker = ticker;
		this.log = log;
	}

	/** One run; an instance is used once. */
	Result run() throws InterruptedException {
		link.connect();
		long start = ticker.nanoTime();
		long nextProgress = start + PROGRESS_INTERVAL.toNanos();
		long published = 0;
		long lastSent = start;
		long lastLateness = 0;
		String failure = null;

		while (published < total) {
			long due = start + dueNanos(published);
			waitUntil(due);
			if (!waitForRoom(published)) {
				failure = "no acknowledgement for " + ACKNOWLEDGEMENT_LIMIT.toSeconds() + " s while "
						+ MAX_IN_FLIGHT + " messages were waiting for one";
			}
			if (!link.isConnected()) {
				failure = "the connection was lost; nothing is sent a second time";
			}
			if (failure != null) {
				break;
			}
			Recording.Message message = recording.messages().get((int) (published % recording.messages().size()));
			lastSent = ticker.nanoTime();
			lastLateness = lastSent - due;
			link.publish(message.topic(), message.payload(), acknowledged::incrementAndGet);
			published++;
			if (lastSent >= nextProgress) {
				log.accept((lastSent - start) / NANOS_PER_SECOND + " s: published " + published
						+ ", acknowledged " + acknowledged.get());
				nextProgress += PROGRESS_INTERVAL.toNanos();
			}
		}

		if (failure == null && !awaitAcknowledgements(published)) {
			failure = link.isConnected()
					? "not every message was acknowledged within " + ACKNOWLEDGEMENT_LIMIT.toSeconds() + " s"
					: "the connection was lost; nothing is sent a second time";
		}
		if (failure == null && lastLateness > LATENESS_LIMIT.toNanos()) {
			failure = String.format(Locale.ROOT,
					"the rate of %d messages per second was not kept: the last message went out %.1f s late", rate,
					lastLateness / (double) NANOS_PER_SECOND);
		}
		link.close();
		return report(new Result(published, acknowledged.get(), lastSent - start, failure));
	}

	/** When message {@code n} is due, counted from the start; without overflow for any long run. */
	long dueNanos(long n) {
		return n / rate * NANOS_PER_SECOND + n % rate * NANOS_PER_SECOND / rate;
	}

	private void waitUntil(long nanoTime) throws InterruptedException {
		long remaining;
		while (link.isConnected() && (remaining = nanoTime - ticker.nanoTime()) > 0) {
			ticker.sleep(Math.min(remaining, LONGEST_SLEEP_NANOS));
		}
	}

	/** False if no room came free for too long. */
	private boolean waitForRoom(long published) throws InterruptedException {
		return waitWhile(() -> published - acknowledged.get() >= MAX_IN_FLIGHT);
	}

	/** False if some message stays unacknowledged. */
	private boolean awaitAcknowledgements(long published) throws InterruptedException {
		return waitWhile(() -> acknowledged.get() < published) && acknowledged.get() >= published;
	}

	/**
	 * Waits while the condition holds and the connection stands. Gives up, returning false, when no
	 * acknowledgement arrives for the limit.
	 */
	private boolean waitWhile(BooleanSupplier condition) throws InterruptedException {
		long seen = acknowledged.get();
		long progressAt = ticker.nanoTime();
		while (link.isConnected() && condition.getAsBoolean()) {
			ticker.sleep(ACK_POLL_NANOS);
			long now = acknowledged.get();
			if (now != seen) {
				seen = now;
				progressAt = ticker.nanoTime();
			}
			else if (ticker.nanoTime() - progressAt >= ACKNOWLEDGEMENT_LIMIT.toNanos()) {
				return false;
			}
		}
		return true;
	}

	private Result report(Result result) {
		double seconds = result.publishingNanos() / (double) NANOS_PER_SECOND;
		// The first message goes out at time 0, so the intervals are one fewer than the messages.
		double reached = seconds > 0 ? (result.published() - 1) / seconds : 0;
		log.accept(String.format(Locale.ROOT, "Published %d of %d messages in %.1f s (%.1f per second); "
				+ "acknowledged %d", result.published(), total, seconds, reached, result.acknowledged()));
		return result;
	}
}
