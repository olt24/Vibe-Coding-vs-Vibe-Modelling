package com.SE.Vibe.Coding_Base.ingestion;

import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

/**
 * Takes messages from the MQTT callback into an unbounded FIFO queue; one thread processes
 * them in arrival order (ING-6) and never ends because of a failing message (REL-1).
 */
@Service
public class IngestService {

	private static final Logger LOG = LoggerFactory.getLogger(IngestService.class);

	private record Message(String topic, byte[] payload) {
	}

	private final MessageProcessor processor;
	private final BlockingQueue<Message> queue = new LinkedBlockingQueue<>();
	private Thread thread;

	public IngestService(MessageProcessor processor) {
		this.processor = processor;
	}

	@PostConstruct
	public void start() {
		thread = new Thread(this::run, "dtps-ingest");
		thread.setDaemon(true);
		thread.start();
	}

	@PreDestroy
	public void stop() {
		if (thread != null) {
			thread.interrupt();
		}
	}

	/** Called by the MQTT callback: only queues, never blocks. */
	public void submit(String topic, byte[] payload) {
		queue.add(new Message(topic, payload));
	}

	/** Number of messages waiting (for tests and logging). */
	public int pending() {
		return queue.size();
	}

	private void run() {
		while (!Thread.currentThread().isInterrupted()) {
			Message m;
			try {
				m = queue.take();
			} catch (InterruptedException e) {
				return;
			}
			try {
				processor.process(m.topic(), m.payload());
			} catch (Throwable t) {
				LOG.error("Message on {} failed, continuing with the next one", m.topic(), t);
			}
		}
	}
}
