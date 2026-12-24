package com.SE.Vibe.Coding_Base.ingestion;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.SmartLifecycle;
import org.springframework.stereotype.Component;

/**
 * Feeds the ingest queue from the broker on its own thread, so the backend starts and runs without one.
 * Ingestion runs whether or not a UI is open (SRS ING-7).
 */
@Component
@ConditionalOnProperty(name = "dtps.mqtt.enabled", havingValue = "true", matchIfMissing = true)
public class MqttIngestion implements SmartLifecycle {

	private static final Logger LOG = LoggerFactory.getLogger(MqttIngestion.class);

	private static final long STOP_TIMEOUT_MILLIS = 20_000;

	private final MqttSettings settings;
	private final IngestService ingest;
	private ReconnectLoop loop;
	private Thread thread;

	public MqttIngestion(MqttSettings settings, IngestService ingest) {
		this.settings = settings;
		this.ingest = ingest;
	}

	@Override
	public synchronized void start() {
		LOG.info("Subscribing to {} on {} as {}", settings.topicFilter(), settings.brokerUrl(), settings.clientId());
		loop = new ReconnectLoop(new PahoBrokerConnection(settings, ingest::submit), settings.reconnectIntervalMs(),
				settings.maxReconnectAttempts(), Thread::sleep);
		thread = new Thread(loop::run, "mqtt-connection");
		thread.setDaemon(true);
		thread.start();
	}

	@Override
	public synchronized void stop() {
		if (thread == null) {
			return;
		}
		loop.stop();
		thread.interrupt();
		try {
			thread.join(STOP_TIMEOUT_MILLIS);
		} catch (InterruptedException interrupted) {
			Thread.currentThread().interrupt();
		}
		thread = null;
	}

	@Override
	public synchronized boolean isRunning() {
		return thread != null;
	}

	@Override
	public int getPhase() {
		return IngestService.PHASE + 1;
	}
}
