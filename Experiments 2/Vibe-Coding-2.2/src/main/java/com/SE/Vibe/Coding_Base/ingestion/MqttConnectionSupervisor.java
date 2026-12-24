package com.SE.Vibe.Coding_Base.ingestion;

import java.util.concurrent.CountDownLatch;
import java.util.concurrent.atomic.AtomicInteger;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Keeps the broker connection alive (REL-2, I-8): after a failed or lost connection it retries every interval, up
 * to a number of consecutive retries; the initial attempt is not a retry; a successful connection resets the count.
 */
public class MqttConnectionSupervisor {

	/** Connects and subscribes; calls {@code onLost} when the established connection is lost later. */
	public interface Connector {
		void connect(Runnable onLost) throws Exception;
	}

	private static final Logger log = LoggerFactory.getLogger(MqttConnectionSupervisor.class);

	private final Connector connector;
	private final long intervalMs;
	private final int maxRetries;
	private final AtomicInteger attempts = new AtomicInteger();
	private volatile boolean stopped;
	private Thread thread;

	public MqttConnectionSupervisor(Connector connector, long intervalMs, int maxRetries) {
		this.connector = connector;
		this.intervalMs = intervalMs;
		this.maxRetries = maxRetries;
	}

	public void start() {
		thread = new Thread(this::run, "mqtt-connection");
		thread.setDaemon(true);
		thread.start();
	}

	public void stop() {
		stopped = true;
		if (thread != null) {
			thread.interrupt();
		}
	}

	/** Number of connection attempts so far (initial attempts and retries). */
	public int attempts() {
		return attempts.get();
	}

	private void run() {
		try {
			while (!stopped) {
				CountDownLatch lost = new CountDownLatch(1);
				if (!connectWithRetries(lost)) {
					return;
				}
				lost.await();
				log.warn("MQTT connection lost");
			}
		} catch (InterruptedException e) {
			Thread.currentThread().interrupt();
		}
	}

	private boolean connectWithRetries(CountDownLatch lost) throws InterruptedException {
		int retries = 0;
		while (!stopped) {
			attempts.incrementAndGet();
			try {
				connector.connect(lost::countDown);
				log.info("Connected to the MQTT broker");
				return true;
			} catch (Exception e) {
				log.warn("MQTT connection failed: {}", e.toString());
			}
			if (retries >= maxRetries) {
				log.error("Giving up connecting to the MQTT broker after {} retries; the backend keeps running", retries);
				return false;
			}
			retries++;
			log.info("Retry {} of {} in {} ms", retries, maxRetries, intervalMs);
			Thread.sleep(intervalMs);
		}
		return false;
	}
}
