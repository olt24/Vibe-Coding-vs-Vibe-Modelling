package com.SE.Vibe.Coding_Base.replay;

import java.security.SecureRandom;
import java.time.Duration;
import java.util.HexFormat;
import java.util.function.Consumer;

import org.eclipse.paho.client.mqttv3.IMqttActionListener;
import org.eclipse.paho.client.mqttv3.IMqttDeliveryToken;
import org.eclipse.paho.client.mqttv3.IMqttToken;
import org.eclipse.paho.client.mqttv3.MqttAsyncClient;
import org.eclipse.paho.client.mqttv3.MqttCallback;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;

/**
 * An MQTT 3.1.1 connection that publishes with QoS 1 and without the retain flag.
 *
 * <p>Every connection uses a new client without automatic reconnect: with a clean session the broker
 * forgets unacknowledged messages, so the {@link Replayer} has to know about a loss and resend them.
 */
final class PahoLink implements Link {

	private static final int QOS = 1;
	private static final boolean RETAINED = false;
	private static final long DISCONNECT_TIMEOUT_MILLIS = 5_000;

	private final String url;
	private final String clientId;
	private final Duration retryDelay;
	private final Consumer<String> log;

	private MqttAsyncClient client;
	/** Set when the current connection can no longer be used. */
	private volatile Connection connection;

	/** @throws IllegalArgumentException if the URL is not a broker URL */
	PahoLink(String url, Duration retryDelay, Consumer<String> log) {
		this.url = url;
		this.retryDelay = retryDelay;
		this.log = log;
		byte[] random = new byte[5];
		new SecureRandom().nextBytes(random);
		// 22 characters: every MQTT 3.1.1 broker accepts up to 23.
		this.clientId = "ftdt-replay-" + HexFormat.of().formatHex(random);
		try {
			// Fails now for an unusable URL instead of retrying for ever.
			newClient().close();
		}
		catch (MqttException ex) {
			throw new IllegalArgumentException(ex.getMessage(), ex);
		}
	}

	private MqttAsyncClient newClient() throws MqttException {
		return new MqttAsyncClient(url, clientId, new MemoryPersistence());
	}

	@Override
	public void connect() throws InterruptedException {
		MqttConnectOptions options = new MqttConnectOptions();
		options.setMqttVersion(MqttConnectOptions.MQTT_VERSION_3_1_1);
		options.setCleanSession(true);
		options.setAutomaticReconnect(false);
		options.setMaxInflight(Replayer.MAX_IN_FLIGHT);
		options.setConnectionTimeout(10);

		for (boolean failureLogged = false;;) {
			try {
				Connection attempt = new Connection();
				client = newClient();
				client.setCallback(attempt);
				connection = attempt;
				client.connect(options).waitForCompletion();
				log.accept("Connected to " + url);
				return;
			}
			catch (MqttException ex) {
				if (!failureLogged) {
					failureLogged = true;
					log.accept("Cannot reach the broker at " + url + " (" + ex.getMessage() + "); will keep trying");
				}
				close();
				Thread.sleep(retryDelay.toMillis());
			}
		}
	}

	@Override
	public boolean isConnected() {
		Connection current = connection;
		return current != null && !current.broken && client.isConnected();
	}

	@Override
	public void publish(String topic, byte[] payload, Runnable acknowledged) {
		Connection current = connection;
		try {
			client.publish(topic, payload, QOS, RETAINED, null, new IMqttActionListener() {

				@Override
				public void onSuccess(IMqttToken token) {
					acknowledged.run();
				}

				@Override
				public void onFailure(IMqttToken token, Throwable cause) {
					current.broken = true;
				}
			});
		}
		catch (MqttException ex) {
			log.accept("Publishing failed: " + ex.getMessage());
			current.broken = true;
		}
	}

	@Override
	public void close() {
		MqttAsyncClient closing = client;
		if (closing == null) {
			return;
		}
		client = null;
		connection = null;
		try {
			if (closing.isConnected()) {
				closing.disconnect().waitForCompletion(DISCONNECT_TIMEOUT_MILLIS);
			}
			else {
				closing.disconnectForcibly(0, DISCONNECT_TIMEOUT_MILLIS, false);
			}
		}
		catch (MqttException ex) {
			// The connection is already gone.
		}
		try {
			closing.close(true);
		}
		catch (MqttException ex) {
			log.accept("Could not close the connection: " + ex.getMessage());
		}
	}

	/** One connection attempt and, if it succeeds, its life. */
	private static final class Connection implements MqttCallback {

		private volatile boolean broken;

		@Override
		public void connectionLost(Throwable cause) {
			broken = true;
		}

		@Override
		public void messageArrived(String topic, MqttMessage message) {
			// The replay subscribes to nothing.
		}

		@Override
		public void deliveryComplete(IMqttDeliveryToken token) {
			// Each publish has its own listener.
		}
	}
}
