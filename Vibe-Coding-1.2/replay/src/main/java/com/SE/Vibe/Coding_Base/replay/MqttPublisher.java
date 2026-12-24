package com.SE.Vibe.Coding_Base.replay;

import java.time.Duration;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicLong;

import org.eclipse.paho.client.mqttv3.IMqttDeliveryToken;
import org.eclipse.paho.client.mqttv3.MqttAsyncClient;
import org.eclipse.paho.client.mqttv3.MqttCallback;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Publishes through one MQTT connection with QoS 1 and without the retain flag. At most
 * {@value #MAX_IN_FLIGHT} messages are unacknowledged at a time; at that limit {@link #send} waits.
 *
 * <p>The session is persistent, so after a lost connection Paho sends unacknowledged messages again: an
 * interruption duplicates messages at worst, and loses none. Used by one thread.
 */
public final class MqttPublisher implements MessageSink, AutoCloseable {

	static final int MAX_IN_FLIGHT = 1000;
	private static final int QOS = 1;
	private static final boolean RETAINED = false;

	private static final Duration RECONNECT_PAUSE = Duration.ofSeconds(1);
	private static final int CONNECTION_TIMEOUT_SECONDS = 10;
	// How soon a connection that died without being closed is noticed.
	private static final int KEEP_ALIVE_SECONDS = 30;

	private static final Logger log = LoggerFactory.getLogger(MqttPublisher.class);

	private final MqttAsyncClient client;
	private final AtomicLong acknowledged = new AtomicLong();

	public MqttPublisher(String brokerUrl) throws MqttException {
		String clientId = "ftdt-replay-" + UUID.randomUUID().toString().replace("-", "").substring(0, 8);
		client = new MqttAsyncClient(brokerUrl, clientId, new MemoryPersistence());
		client.setCallback(countingAcknowledgements());
	}

	/**
	 * How many messages the broker has acknowledged. Paho reports each on a thread of its own, so the
	 * count can trail {@link #awaitDelivery} by a moment.
	 */
	public long acknowledged() {
		return acknowledged.get();
	}

	private MqttCallback countingAcknowledgements() {
		return new MqttCallback() {

			@Override
			public void deliveryComplete(IMqttDeliveryToken token) {
				// With QoS 1 this is the arrival of the broker's PUBACK.
				acknowledged.incrementAndGet();
			}

			@Override
			public void connectionLost(Throwable cause) {
				// Noticed, and logged, by the next send.
			}

			@Override
			public void messageArrived(String topic, MqttMessage message) {
				// Nothing is subscribed.
			}
		};
	}

	/** Connects, retrying until the broker is reachable. Does nothing if already connected. */
	public void connect() throws InterruptedException {
		boolean failureLogged = false;
		while (!client.isConnected()) {
			try {
				client.connect(options()).waitForCompletion(
						Duration.ofSeconds(CONNECTION_TIMEOUT_SECONDS + 5).toMillis());
				log.info("Connected to the MQTT broker");
			}
			catch (MqttException e) {
				if (!failureLogged) {
					log.warn("Cannot reach the MQTT broker, retrying until it is there: {}", e.toString());
					failureLogged = true;
				}
				Thread.sleep(RECONNECT_PAUSE.toMillis());
			}
		}
	}

	@Override
	public long send(String topic, byte[] payload) throws MqttException, InterruptedException {
		long calledAt = System.nanoTime();
		boolean connectionRestored = false;
		while (true) {
			try {
				client.publish(topic, payload, QOS, RETAINED);
				return connectionRestored ? System.nanoTime() - calledAt : 0;
			}
			catch (MqttException e) {
				if (!client.isConnected()) {
					log.warn("Lost the connection to the MQTT broker; reconnecting");
					connect();
					connectionRestored = true;
				}
				else if (e.getReasonCode() == MqttException.REASON_CODE_MAX_INFLIGHT) {
					// Paho's own count of unacknowledged messages is at the limit.
					Thread.sleep(1);
				}
				else {
					throw e;
				}
			}
		}
	}

	@Override
	public void awaitDelivery() throws InterruptedException {
		while (client.getPendingDeliveryTokens().length > 0) {
			// Reconnecting is what makes Paho send the pending messages again.
			connect();
			Thread.sleep(10);
		}
	}

	@Override
	public void close() throws MqttException {
		try {
			if (client.isConnected()) {
				client.disconnect().waitForCompletion(5_000);
			}
			else {
				client.disconnectForcibly(0, 1_000, false);
			}
		}
		finally {
			client.close(true);
		}
	}

	private static MqttConnectOptions options() {
		MqttConnectOptions options = new MqttConnectOptions();
		options.setMqttVersion(MqttConnectOptions.MQTT_VERSION_3_1_1);
		options.setCleanSession(false);
		options.setMaxInflight(MAX_IN_FLIGHT);
		// Reconnecting is done by connect(); Paho's automatic reconnect can leave a thread behind.
		options.setAutomaticReconnect(false);
		options.setConnectionTimeout(CONNECTION_TIMEOUT_SECONDS);
		options.setKeepAliveInterval(KEEP_ALIVE_SECONDS);
		return options;
	}
}
