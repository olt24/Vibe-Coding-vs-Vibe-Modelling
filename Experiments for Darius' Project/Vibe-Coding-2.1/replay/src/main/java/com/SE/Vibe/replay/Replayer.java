package com.SE.Vibe.replay;

import java.util.concurrent.TimeUnit;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/** Publishes a recording pass after pass with its recorded order and spacing. */
final class Replayer {

	static final long RETRY_NANOS = TimeUnit.SECONDS.toNanos(1);

	private static final Logger LOG = LoggerFactory.getLogger(Replayer.class);

	private final Recording recording;
	private final Broker broker;
	private final Clock clock;

	Replayer(Recording recording, Broker broker, Clock clock) {
		this.recording = recording;
		this.broker = broker;
		this.clock = clock;
	}

	/**
	 * @param passes number of passes to publish; 0 repeats endlessly
	 * @return the number of published messages
	 */
	long run(int passes) throws InterruptedException {
		connect();
		long published = 0;
		for (long pass = 1; passes == 0 || pass <= passes; pass++) {
			if (pass > 1) {
				clock.sleepUntil(clock.nanoTime() + recording.passGapNanos());
			}
			LOG.info("Pass {} started", pass);
			long passStart = clock.nanoTime();
			for (RecordedMessage message : recording.messages()) {
				clock.sleepUntil(Schedule.deadline(passStart, message));
				while (!tryPublish(message)) {
					reconnect();
					// Continue with this message and keep the recorded spacing from here on.
					passStart = Schedule.passStartFor(clock.nanoTime(), message);
				}
				published++;
			}
			LOG.info("Pass {} finished, {} messages published so far", pass, published);
		}
		broker.disconnect();
		LOG.info("Published {} messages", published);
		return published;
	}

	private boolean tryPublish(RecordedMessage message) {
		try {
			broker.publish(message);
			return true;
		} catch (Broker.BrokerException problem) {
			LOG.warn("Publishing failed: {}", problem.getMessage());
			return false;
		}
	}

	private void reconnect() throws InterruptedException {
		broker.disconnect();
		clock.sleepUntil(clock.nanoTime() + RETRY_NANOS);
		connect();
	}

	/** Tries every second until the broker answers. */
	private void connect() throws InterruptedException {
		for (int attempt = 1; ; attempt++) {
			try {
				broker.connect();
				LOG.info("Connected to the broker");
				return;
			} catch (Broker.BrokerException problem) {
				if (attempt == 1) {
					LOG.warn("Broker not reachable, retrying every second: {}", problem.getMessage());
				}
				clock.sleepUntil(clock.nanoTime() + RETRY_NANOS);
			}
		}
	}
}
