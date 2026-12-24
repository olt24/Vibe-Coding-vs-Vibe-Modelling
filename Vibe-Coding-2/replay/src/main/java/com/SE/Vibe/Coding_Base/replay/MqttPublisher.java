package com.SE.Vibe.Coding_Base.replay;

import java.time.Duration;
import java.util.UUID;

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
 * Publishes over one MQTT connection with QoS 1. It does not reconnect: with a
 * clean session Paho forgets unacknowledged messages when the connection drops,
 * so going on would leave a gap in the replay.
 */
class MqttPublisher implements LoadGenerator.Target {

	static final int IN_FLIGHT_LIMIT = 1000;
	private static final long CONNECT_MILLIS = 10_000;
	private static final Duration LAST_ACKNOWLEDGEMENTS = Duration.ofSeconds(60);

	private final MqttAsyncClient client;
	private final AckWindow window = new AckWindow(IN_FLIGHT_LIMIT);

	private final IMqttActionListener delivery = new IMqttActionListener() {
		@Override
		public void onSuccess(IMqttToken token) {
			window.acknowledged();
		}

		@Override
		public void onFailure(IMqttToken token, Throwable failure) {
			window.fail("A message could not be delivered: " + failure.getClass().getSimpleName());
		}
	};

	private MqttPublisher(MqttAsyncClient client) {
		this.client = client;
		client.setCallback(new MqttCallback() {
			@Override
			public void connectionLost(Throwable cause) {
				window.fail("The connection to the broker was lost");
			}

			@Override
			public void messageArrived(String topic, MqttMessage message) {
				// The replay subscribes to nothing.
			}

			@Override
			public void deliveryComplete(IMqttDeliveryToken token) {
				// The listener of each publication counts the acknowledgements.
			}
		});
	}

	/**
	 * Makes one attempt to connect. An attempt that fails, or that the broker does
	 * not answer, leaves nothing behind.
	 *
	 * @throws IllegalArgumentException if the URL is no broker address
	 */
	static MqttPublisher connect(String brokerUrl) throws MqttException {
		String clientId = "replay-" + UUID.randomUUID().toString().replace("-", "").substring(0, 12);
		MqttAsyncClient client = new MqttAsyncClient(brokerUrl, clientId, new MemoryPersistence());
		MqttPublisher publisher = new MqttPublisher(client);
		try {
			// Paho itself waits for ever for a broker that accepts the socket but does not answer.
			client.connect(options()).waitForCompletion(CONNECT_MILLIS);
			return publisher;
		} catch (MqttException failure) {
			abandon(client);
			throw failure;
		}
	}

	static MqttConnectOptions options() {
		MqttConnectOptions options = new MqttConnectOptions();
		options.setMqttVersion(MqttConnectOptions.MQTT_VERSION_3_1_1);
		options.setCleanSession(true);
		options.setAutomaticReconnect(false);
		options.setMaxInflight(IN_FLIGHT_LIMIT);
		options.setConnectionTimeout((int) (CONNECT_MILLIS / 1000));
		return options;
	}

	/** QoS 1 and no retain flag, whatever the recording says: a restart leaves no stale values. */
	static MqttMessage message(byte[] payload) {
		MqttMessage message = new MqttMessage(payload);
		message.setQos(1);
		message.setRetained(false);
		return message;
	}

	@Override
	public void publish(String topic, byte[] payload) throws ReplayException, InterruptedException {
		window.take();
		MqttMessage message = message(payload);
		while (true) {
			try {
				client.publish(topic, message, null, delivery);
				return;
			} catch (MqttException failure) {
				if (failure.getReasonCode() != MqttException.REASON_CODE_MAX_INFLIGHT) {
					String reason = "Publishing failed with reason " + failure.getReasonCode();
					window.fail(reason);
					throw new ReplayException(reason);
				}
				// Paho can count a message as in flight a moment longer than the window does.
				Thread.sleep(1);
			}
		}
	}

	@Override
	public long acknowledged() {
		return window.acknowledgements();
	}

	/** Waits for the last acknowledgements and closes the connection. */
	@Override
	public void finish() throws ReplayException, InterruptedException {
		window.awaitAll(LAST_ACKNOWLEDGEMENTS);
		try {
			client.disconnect().waitForCompletion(CONNECT_MILLIS);
			client.close();
		} catch (MqttException failure) {
			// Every message is acknowledged; how the connection ends no longer matters.
			abandon(client);
		}
	}

	private static void abandon(MqttAsyncClient client) {
		try {
			client.disconnectForcibly(0, 1_000, false);
		} catch (MqttException notConnected) {
			// There was no connection to end.
		}
		try {
			client.close(true);
		} catch (MqttException ignored) {
			// The client is not used again.
		}
	}
}
