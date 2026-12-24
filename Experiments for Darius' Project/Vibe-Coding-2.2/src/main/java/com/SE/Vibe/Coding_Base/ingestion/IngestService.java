package com.SE.Vibe.Coding_Base.ingestion;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor.Outcome;
import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor.ProcessResult;
import com.SE.Vibe.Coding_Base.monitoring.MachineRegistry;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachineRepository;
import java.util.List;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.stereotype.Service;

/**
 * Receives messages through an unbounded FIFO queue and processes them on one thread in arrival order (ING-6),
 * whether or not a UI is open (ING-7). No message can end the thread (REL-1).
 */
@Service
public class IngestService {

	private record Incoming(String topic, byte[] payload) {
	}

	private static final Logger log = LoggerFactory.getLogger(IngestService.class);

	private final MessageProcessor processor;
	private final MonitoringMachineRepository repository;
	private final List<AcceptedMessageListener> listeners;
	private final List<MachineStateListener> stateListeners;
	private final List<MachineChangeListener> changeListeners;
	private final BlockingQueue<Incoming> queue = new LinkedBlockingQueue<>();
	private volatile boolean running;
	private Thread thread;

	public IngestService(MachineRegistry registry, MonitoringMachineRepository repository,
			ObjectProvider<AcceptedMessageListener> listeners, ObjectProvider<MachineStateListener> stateListeners,
			ObjectProvider<MachineChangeListener> changeListeners) {
		this.processor = new MessageProcessor(registry.machines());
		this.repository = repository;
		this.listeners = listeners.orderedStream().toList();
		this.stateListeners = stateListeners.orderedStream().toList();
		this.changeListeners = changeListeners.orderedStream().toList();
	}

	@PostConstruct
	void start() {
		running = true;
		thread = new Thread(this::loop, "ingest");
		thread.setDaemon(true);
		thread.start();
	}

	@PreDestroy
	void stop() {
		running = false;
		thread.interrupt();
	}

	/** Called by the MQTT callback: only queues the message. */
	public void enqueue(String topic, byte[] payload) {
		queue.add(new Incoming(topic, payload));
	}

	public int queued() {
		return queue.size();
	}

	private void loop() {
		while (running) {
			try {
				Incoming m = queue.take();
				handle(m.topic(), m.payload());
			} catch (InterruptedException e) {
				return;
			} catch (Throwable t) {
				log.error("Unexpected error while processing a message", t);
			}
		}
	}

	/** Processes one message synchronously: apply, persist a changed machine, call the hooks. */
	public ProcessResult handle(String topic, byte[] payload) {
		try {
			ProcessResult result = processor.process(topic, payload);
			if (result.changed()) {
				repository.update(result.machine());
			}
			if (result.changed()) {
				for (MachineChangeListener l : changeListeners) {
					try {
						l.onMachineChanged(result.machine(), result.stateChanged());
					} catch (RuntimeException e) {
						log.error("Change listener failed for {}", result.machine().getDisplayName(), e);
					}
				}
			}
			if (result.stateChanged()) {
				for (MachineStateListener l : stateListeners) {
					try {
						l.onStateChanged(result.machine());
					} catch (RuntimeException e) {
						log.error("State listener failed for {}", result.machine().getDisplayName(), e);
					}
				}
			}
			if (result.outcome() == Outcome.ACCEPTED) {
				for (AcceptedMessageListener l : listeners) {
					try {
						l.onAccepted(result.machine(), result.signal());
					} catch (RuntimeException e) {
						log.error("Listener failed for {}", result.signal(), e);
					}
				}
			}
			return result;
		} catch (RuntimeException e) {
			log.error("Message on {} could not be processed", topic, e);
			return ProcessResult.invalid();
		}
	}
}
