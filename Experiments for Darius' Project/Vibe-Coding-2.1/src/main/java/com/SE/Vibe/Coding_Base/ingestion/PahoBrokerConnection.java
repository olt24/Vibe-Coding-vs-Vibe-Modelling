package com.SE.Vibe.Coding_Base.ingestion;

import java.util.concurrent.CountDownLatch;
import java.util.function.BiConsumer;

import org.eclipse.paho.client.mqttv3.IMqttDeliveryToken;
import org.eclipse.paho.client.mqttv3.MqttCallback;
import org.eclipse.paho.client.mqttv3.MqttClient;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * A read-only Paho subscription: nothing here publishes (SRS CON-3). Each {@link #open()} uses a new client
 * with a clean session; Paho's own reconnecting stays off.
 */
final class PahoBrokerConnection implements BrokerConnection {

	private static final Logger LOG = LoggerFactory.getLogger(PahoBrokerConnection.class);

	private static final int CONNECT_TIMEOUT_SECONDS = 10;
	private static final long TIME_TO_WAIT_MILLIS = 15_000;

	private final MqttSettings settings;
	private final BiConsumer<String, byte[]> messages;
	private MqttClient client;
	private CountDownLatch loss;

	PahoBrokerConnection(MqttSettings settings, BiConsumer<String, byte[]> messages) {
		this.settings = settings;
		this.messages = messages;
	}

	@Override
	public synchronized void open() throws MqttException {
		close();
		CountDownLatch lost = new CountDownLatch(1);
		loss = lost;
		client = new MqttClient(settings.brokerUrl(), settings.clientId(), new MemoryPersistence());
		// Without a limit a blocking call could hang for ever on a broken connection.
		client.setTimeToWait(TIME_TO_WAIT_MILLIS);
		client.setCallback(new MqttCallback() {

			@Override
			public void connectionLost(Throwable cause) {
				LOG.debug("Connection lost", cause);
				lost.countDown();
			}

			@Override
			public void messageArrived(String topic, MqttMessage message) {
				messages.accept(topic, message.getPayload());
			}

			@Override
			public void deliveryComplete(IMqttDeliveryToken token) {
				// Nothing is ever published.
			}
		});
		MqttConnectOptions options = new MqttConnectOptions();
		options.setCleanSession(true);
		options.setAutomaticReconnect(false);
		options.setConnectionTimeout(CONNECT_TIMEOUT_SECONDS);
		client.connect(options);
		client.subscribe(settings.topicFilter(), 0);
	}

	@Override
	public void awaitLoss() throws InterruptedException {
		CountDownLatch current;
		synchronized (this) {
			current = loss;
		}
		current.await();
	}

	@Override
	public synchronized void close() {
		if (client == null) {
			return;
		}
		try {
			if (client.isConnected()) {
				client.disconnect();
			}
			client.close();
		} catch (MqttException problem) {
			try {
				client.disconnectForcibly();
				client.close(true);
			} catch (MqttException ignored) {
				LOG.debug("The discarded client could not be closed", ignored);
			}
		} finally {
			client = null;
		}
	}
}
