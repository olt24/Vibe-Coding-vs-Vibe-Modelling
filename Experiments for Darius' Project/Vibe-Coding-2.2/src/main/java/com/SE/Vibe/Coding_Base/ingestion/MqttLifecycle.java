package com.SE.Vibe.Coding_Base.ingestion;

import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.SmartLifecycle;
import org.springframework.stereotype.Component;

/** Starts the broker connection after the application context is ready, so startup never waits for a broker. */
@Component
@ConditionalOnProperty(name = "dtps.mqtt.enabled", havingValue = "true", matchIfMissing = true)
public class MqttLifecycle implements SmartLifecycle {

	private final PahoConnector connector;
	private final MqttConnectionSupervisor supervisor;
	private volatile boolean running;

	public MqttLifecycle(MqttProperties properties, IngestService ingest) {
		this.connector = new PahoConnector(properties, ingest);
		this.supervisor = new MqttConnectionSupervisor(connector, properties.getReconnectIntervalMs(),
				properties.getMaxReconnectAttempts());
	}

	@Override
	public void start() {
		supervisor.start();
		running = true;
	}

	@Override
	public void stop() {
		supervisor.stop();
		connector.closeQuietly();
		running = false;
	}

	/** True while the broker connection is up and subscribed (for tests that wait for it). */
	public boolean isConnected() {
		return connector.isSubscribed();
	}

	@Override
	public boolean isRunning() {
		return running;
	}
}
