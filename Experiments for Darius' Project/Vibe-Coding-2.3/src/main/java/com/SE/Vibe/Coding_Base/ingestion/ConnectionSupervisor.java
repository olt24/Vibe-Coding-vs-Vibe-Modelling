package com.SE.Vibe.Coding_Base.ingestion;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Connects with retries (REL-2, I-8): one first attempt, then up to maxRetries retries
 * spaced by the interval. A call that succeeds ends the series; the next outage starts a
 * new call, so the count starts from zero again.
 */
public class ConnectionSupervisor {

	@FunctionalInterface
	public interface Connector {
		void connect() throws Exception;
	}

	@FunctionalInterface
	public interface Sleeper {
		void sleep(long millis) throws InterruptedException;
	}

	private static final Logger LOG = LoggerFactory.getLogger(ConnectionSupervisor.class);

	private final Connector connector;
	private final Sleeper sleeper;
	private final long intervalMs;
	private final int maxRetries;

	public ConnectionSupervisor(Connector connector, Sleeper sleeper, long intervalMs, int maxRetries) {
		this.connector = connector;
		this.sleeper = sleeper;
		this.intervalMs = intervalMs;
		this.maxRetries = maxRetries;
	}

	/** @return true once connected, false if the retries ran out or the thread was interrupted */
	public boolean connectWithRetries() {
		for (int attempt = 0; attempt <= maxRetries; attempt++) {
			if (attempt > 0) {
				LOG.warn("Retry {} of {} in {} ms", attempt, maxRetries, intervalMs);
				try {
					sleeper.sleep(intervalMs);
				} catch (InterruptedException e) {
					Thread.currentThread().interrupt();
					return false;
				}
			}
			try {
				connector.connect();
				if (attempt > 0) {
					LOG.info("Connected to the broker after {} retries", attempt);
				}
				return true;
			} catch (Exception e) {
				LOG.warn("Broker connection failed: {}", e.getMessage());
			}
		}
		LOG.error("Giving up connecting to the broker after {} retries; the backend keeps running", maxRetries);
		return false;
	}
}
