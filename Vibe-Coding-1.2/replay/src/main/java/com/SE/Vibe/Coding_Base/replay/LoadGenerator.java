package com.SE.Vibe.Coding_Base.replay;

import java.time.Duration;
import java.util.List;
import java.util.Locale;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Publishes the lines of a recording over and over at a fixed rate, whatever their recorded spacing.
 * Message n is due n divided by the rate after the start, computed from n each time, so that delays and
 * rounding do not add up. As in the replay, only a lost connection moves the start: otherwise everything
 * that fell due during an outage would be sent in one burst.
 */
public final class LoadGenerator {

	private static final long NANOS_PER_SECOND = 1_000_000_000;
	private static final Duration PROGRESS_INTERVAL = Duration.ofSeconds(60);

	private static final Logger log = LoggerFactory.getLogger(LoadGenerator.class);

	private final Recording recording;
	private final MessageSink sink;
	private final ReplayClock clock;

	public LoadGenerator(Recording recording, MessageSink sink, ReplayClock clock) {
		this.recording = recording;
		this.sink = sink;
		this.clock = clock;
	}

	/**
	 * What a load run did.
	 *
	 * @param published messages handed to the broker connection
	 * @param elapsedNanos from the start until the last of them was acknowledged
	 * @param seconds how long the run was meant to take
	 */
	public record Result(long published, long elapsedNanos, long seconds) {

		/** Messages per second over the whole run. */
		public double achievedRate() {
			return published * (double) NANOS_PER_SECOND / elapsedNanos;
		}

		/** Whether the run took at most 1 % or 1 s longer than meant, whichever is more. */
		public boolean keptRate() {
			long meant = seconds * NANOS_PER_SECOND;
			return elapsedNanos <= meant + Math.max(NANOS_PER_SECOND, meant / 100);
		}

		public String describe(long acknowledged) {
			return String.format(Locale.ROOT, "Published %d messages, acknowledged %d, in %.1f s (%.1f messages/s)",
					published, acknowledged, elapsedNanos / (double) NANOS_PER_SECOND, achievedRate());
		}
	}

	/**
	 * Publishes {@code rate * seconds} messages, then waits until all have been acknowledged.
	 *
	 * @param rate messages per second
	 */
	public Result run(long rate, long seconds) throws Exception {
		List<Recording.Message> lines = recording.messages();
		long total = Math.multiplyExact(rate, seconds);
		long progressEvery = rate * PROGRESS_INTERVAL.toSeconds();
		long begin = clock.nanoTime();
		long start = begin;
		for (long n = 0; n < total; n++) {
			clock.sleepUntil(start + Math.multiplyExact(n, NANOS_PER_SECOND) / rate);
			Recording.Message line = lines.get((int) (n % lines.size()));
			start += sink.send(line.topic(), line.payload());
			if ((n + 1) % progressEvery == 0) {
				log.info("Published {} of {} messages", n + 1, total);
			}
		}
		sink.awaitDelivery();
		return new Result(total, clock.nanoTime() - begin, seconds);
	}
}
