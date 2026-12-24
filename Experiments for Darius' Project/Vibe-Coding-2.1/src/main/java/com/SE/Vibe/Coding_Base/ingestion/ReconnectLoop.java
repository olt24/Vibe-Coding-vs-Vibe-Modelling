package com.SE.Vibe.Coding_Base.ingestion;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Keeps a broker connection open (SRS REL-2). After a failed or lost connection it retries after a fixed
 * interval, at most {@code maxAttempts} times in a row; the first attempt of all is no retry. A successful
 * connection resets the count.
 */
final class ReconnectLoop {

	private static final Logger LOG = LoggerFactory.getLogger(ReconnectLoop.class);

	private final BrokerConnection connection;
	private final long intervalMillis;
	private final int maxAttempts;
	private final Sleeper sleeper;
	private volatile boolean stopped;

	ReconnectLoop(BrokerConnection connection, long intervalMillis, int maxAttempts, Sleeper sleeper) {
		this.connection = connection;
		this.intervalMillis = intervalMillis;
		this.maxAttempts = maxAttempts;
		this.sleeper = sleeper;
	}

	/** Returns when it gives up or is stopped. */
	void run() {
		try {
			boolean connected = tryOpen("Connecting to the broker");
			while (!stopped) {
				if (connected) {
					connection.awaitLoss();
					LOG.warn("The connection to the broker was lost");
					connection.close();
				}
				connected = retry();
				if (!connected) {
					LOG.error("Giving up after {} reconnect attempts; restart the backend to connect again",
							maxAttempts);
					return;
				}
			}
		} catch (InterruptedException interrupted) {
			Thread.currentThread().interrupt();
		} finally {
			connection.close();
		}
	}

	/** Makes {@link #run()} return; the running thread must also be interrupted. */
	void stop() {
		stopped = true;
	}

	private boolean retry() throws InterruptedException {
		for (int attempt = 1; attempt <= maxAttempts && !stopped; attempt++) {
			sleeper.sleep(intervalMillis);
			if (tryOpen("Reconnect attempt " + attempt + " of " + maxAttempts)) {
				return true;
			}
		}
		return false;
	}

	private boolean tryOpen(String description) {
		try {
			connection.open();
			LOG.info("{}: connected and subscribed", description);
			return true;
		} catch (Exception failure) {
			LOG.warn("{} failed: {}", description, failure.getMessage());
			connection.close();
			return false;
		}
	}

	/** Waiting, replaceable in tests. */
	@FunctionalInterface
	interface Sleeper {
		void sleep(long millis) throws InterruptedException;
	}
}
