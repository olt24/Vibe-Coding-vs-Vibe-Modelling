package com.SE.Vibe.Coding_Base.replay;

import java.util.List;
import java.util.function.LongConsumer;

/**
 * Publishes the lines of a recording at a fixed rate, whatever their recorded
 * spacing, starting again after the last line. It puts the load of SRS PER-1 on
 * whatever listens to the broker.
 */
class LoadGenerator {

	/** A connection to publish over, which knows what the broker has taken. */
	interface Target extends Publisher {

		/** Waits until the broker has acknowledged every message. */
		void finish() throws ReplayException, InterruptedException;

		/** @return how many messages the broker has acknowledged */
		long acknowledged();
	}

	/**
	 * @param published    the messages handed over for publication
	 * @param acknowledged the messages the broker has acknowledged
	 * @param nanos        from the first message to the last acknowledgement
	 * @param failure      why the load was not delivered as asked, or null
	 */
	record Report(long wanted, long published, long acknowledged, long nanos, String failure) {

		boolean succeeded() {
			return failure == null;
		}
	}

	/** How much longer than asked a load may take before its rate counts as not held. */
	static final long SLACK_NANOS = 2_000_000_000L;
	private static final long SECOND_NANOS = 1_000_000_000L;
	private static final int PROGRESS_SECONDS = 60;

	private final Ticker ticker;
	private final Target target;

	LoadGenerator(Ticker ticker, Target target) {
		this.ticker = ticker;
		this.target = target;
	}

	/**
	 * Publishes rate × seconds messages. Every due time is counted from one start,
	 * so the rate stays exact even if the clock wakes late and several messages go
	 * out together.
	 *
	 * @param progress told the number published after every minute of load
	 */
	Report run(Recording recording, int rate, int seconds, LongConsumer progress) throws InterruptedException {
		List<Recording.Message> lines = recording.messages();
		long wanted = (long) rate * seconds;
		long published = 0;
		long start = ticker.nanoTime();
		String failure = null;
		try {
			while (published < wanted) {
				// In two parts, as the number times a second can exceed a long.
				ticker.sleepUntil(start + published / rate * SECOND_NANOS
						+ published % rate * SECOND_NANOS / rate);
				Recording.Message line = lines.get((int) (published % lines.size()));
				target.publish(line.topic(), line.payload());
				published++;
				if (published % ((long) rate * PROGRESS_SECONDS) == 0) {
					progress.accept(published);
				}
			}
			target.finish();
		} catch (ReplayException broken) {
			failure = broken.getMessage();
		}
		long nanos = ticker.nanoTime() - start;
		long acknowledged = target.acknowledged();
		if (failure == null && acknowledged != wanted) {
			failure = "the broker acknowledged only " + acknowledged + " of " + wanted + " messages";
		}
		if (failure == null && nanos > seconds * SECOND_NANOS + SLACK_NANOS) {
			failure = "the rate was not held: the load took " + nanos / 100_000_000 / 10.0 + " s instead of "
					+ seconds + " s";
		}
		return new Report(wanted, published, acknowledged, nanos, failure);
	}
}
