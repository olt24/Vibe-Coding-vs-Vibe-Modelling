package com.SE.Vibe.Coding_Base.ingestion;

import java.util.concurrent.atomic.AtomicBoolean;
import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import org.eclipse.paho.client.mqttv3.IMqttDeliveryToken;
import org.eclipse.paho.client.mqttv3.MqttCallback;
import org.eclipse.paho.client.mqttv3.MqttClient;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

/**
 * Subscribes to the broker and hands every message to the ingest queue. Connects in a
 * background thread so that startup never waits for the broker. This class only listens:
 * nothing in the backend publishes (CON-3).
 */
@Component
@ConditionalOnProperty(name = "dtps.mqtt.enabled", havingValue = "true", matchIfMissing = true)
public class MqttIngestionClient implements MqttCallback {

	private static final Logger LOG = LoggerFactory.getLogger(MqttIngestionClient.class);

	private final MqttProperties properties;
	private final IngestService ingest;
	private final AtomicBoolean connecting = new AtomicBoolean();
	private volatile boolean closing;
	private volatile boolean subscribed;
	private MqttClient client;

	public MqttIngestionClient(MqttProperties properties, IngestService ingest) {
		this.properties = properties;
		this.ingest = ingest;
	}

	@PostConstruct
	public void start() throws MqttException {
		client = new MqttClient(properties.getBrokerUrl(), properties.getClientId(), new MemoryPersistence());
		client.setCallback(this);
		LOG.info("MQTT ingestion: broker {}, client ID {}, topic filter {}", properties.getBrokerUrl(),
				properties.getClientId(), properties.getTopicFilter());
		connectInBackground();
	}

	@PreDestroy
	public void stop() {
		closing = true;
		try {
			if (client != null) {
				if (client.isConnected()) {
					client.disconnect();
				}
				client.close();
			}
		} catch (MqttException e) {
			LOG.debug("Closing the MQTT client: {}", e.getMessage());
		}
	}

	/** True while the subscription is in place; messages published earlier are not received. */
	public boolean isSubscribed() {
		return subscribed;
	}

	private void connectInBackground() {
		if (closing || !connecting.compareAndSet(false, true)) {
			return;
		}
		Thread t = new Thread(() -> {
			try {
				ConnectionSupervisor supervisor = new ConnectionSupervisor(this::connectAndSubscribe, Thread::sleep,
						properties.getReconnectIntervalMs(), properties.getMaxReconnectAttempts());
				supervisor.connectWithRetries();
			} finally {
				connecting.set(false);
			}
		}, "dtps-mqtt-connect");
		t.setDaemon(true);
		t.start();
	}

	private void connectAndSubscribe() throws MqttException {
		if (closing) {
			throw new MqttException(MqttException.REASON_CODE_CLIENT_CLOSED);
		}
		MqttConnectOptions options = new MqttConnectOptions();
		options.setCleanSession(true);
		options.setAutomaticReconnect(false);
		options.setConnectionTimeout(5);
		client.connect(options);
		client.subscribe(properties.getTopicFilter(), 0);
		subscribed = true;
		LOG.info("Connected to {} and subscribed to {}", properties.getBrokerUrl(), properties.getTopicFilter());
	}

	@Override
	public void connectionLost(Throwable cause) {
		subscribed = false;
		LOG.warn("Connection to the broker lost: {}", cause == null ? "unknown" : cause.getMessage());
		connectInBackground();
	}

	@Override
	public void messageArrived(String topic, MqttMessage message) {
		// callback thread: only queue, never process or block
		ingest.submit(topic, message.getPayload());
	}

	@Override
	public void deliveryComplete(IMqttDeliveryToken token) {
		// nothing is published
	}
}
