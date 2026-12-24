package com.SE.Vibe.Coding_Base.ingestion;

import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.SmartLifecycle;
import org.springframework.stereotype.Component;

/**
 * Takes messages into an unbounded FIFO queue and handles them one at a time on a single thread, so their
 * arrival order is kept and the MQTT client is never blocked.
 */
@Component
public class IngestService implements SmartLifecycle {

	/** Starts before the broker connection and stops after it. */
	static final int PHASE = 100;

	private static final Logger LOG = LoggerFactory.getLogger(IngestService.class);

	private final BlockingQueue<Message> queue = new LinkedBlockingQueue<>();
	private final MessageHandler handler;
	private volatile boolean running;
	private Thread thread;

	public IngestService(MessageHandler handler) {
		this.handler = handler;
	}

	/** Queues a message; returns at once. */
	public void submit(String topic, byte[] payload) {
		queue.add(new Message(topic, payload));
	}

	@Override
	public synchronized void start() {
		running = true;
		thread = new Thread(this::work, "ingest");
		thread.start();
	}

	@Override
	public synchronized void stop() {
		running = false;
		try {
			if (thread != null) {
				thread.join();
			}
		} catch (InterruptedException interrupted) {
			Thread.currentThread().interrupt();
		}
	}

	@Override
	public boolean isRunning() {
		return running;
	}

	@Override
	public int getPhase() {
		return PHASE;
	}

	private void work() {
		while (running) {
			try {
				Message message = queue.poll(100, TimeUnit.MILLISECONDS);
				if (message != null) {
					handle(message);
				}
			} catch (InterruptedException interrupted) {
				LOG.warn("The ingest thread was interrupted and continues");
			}
		}
	}

	private void handle(Message message) {
		try {
			handler.handle(message.topic(), message.payload());
		} catch (Exception | StackOverflowError failure) {
			// One message must never end the processing of later ones (SRS REL-1).
			LOG.error("Failed to process a message on {}", message.topic(), failure);
		}
	}

	private record Message(String topic, byte[] payload) {
	}
}
