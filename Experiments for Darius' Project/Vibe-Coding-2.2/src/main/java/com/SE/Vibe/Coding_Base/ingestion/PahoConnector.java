package com.SE.Vibe.Coding_Base.ingestion;

import org.eclipse.paho.client.mqttv3.IMqttDeliveryToken;
import org.eclipse.paho.client.mqttv3.MqttCallback;
import org.eclipse.paho.client.mqttv3.MqttClient;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/** Paho connection: subscribes only (the backend never publishes) and hands messages to the ingest queue. */
public class PahoConnector implements MqttConnectionSupervisor.Connector {

	private static final Logger log = LoggerFactory.getLogger(PahoConnector.class);

	private final MqttProperties properties;
	private final IngestService ingest;
	private MqttClient client;
	private volatile boolean subscribed;

	public PahoConnector(MqttProperties properties, IngestService ingest) {
		this.properties = properties;
		this.ingest = ingest;
	}

	@Override
	public void connect(Runnable onLost) throws MqttException {
		closeQuietly();
		MqttClient c = new MqttClient(properties.getBrokerUrl(), properties.getClientId(), new MemoryPersistence());
		c.setCallback(new MqttCallback() {
			@Override
			public void connectionLost(Throwable cause) {
				log.warn("MQTT connection lost: {}", cause == null ? "unknown" : cause.toString());
				onLost.run();
			}

			@Override
			public void messageArrived(String topic, MqttMessage message) {
				ingest.enqueue(topic, message.getPayload());
			}

			@Override
			public void deliveryComplete(IMqttDeliveryToken token) {
				// the backend publishes nothing
			}
		});
		MqttConnectOptions options = new MqttConnectOptions();
		options.setCleanSession(true);
		options.setAutomaticReconnect(false);
		options.setConnectionTimeout(5);
		client = c;
		try {
			c.connect(options);
			c.subscribe(properties.getTopicFilter(), 0);
		} catch (MqttException e) {
			closeQuietly();
			throw e;
		}
		subscribed = true;
		log.info("Subscribed to {} on {}", properties.getTopicFilter(), properties.getBrokerUrl());
	}

	/** True while the connection is up and the topic filter is subscribed. */
	boolean isSubscribed() {
		MqttClient c = client;
		return subscribed && c != null && c.isConnected();
	}

	void closeQuietly() {
		subscribed = false;
		MqttClient c = client;
		client = null;
		if (c == null) {
			return;
		}
		try {
			if (c.isConnected()) {
				c.disconnect(1000);
			}
		} catch (MqttException ignored) {
			// the connection is gone anyway
		}
		try {
			c.close(true);
		} catch (MqttException ignored) {
			// nothing to release
		}
	}
}
