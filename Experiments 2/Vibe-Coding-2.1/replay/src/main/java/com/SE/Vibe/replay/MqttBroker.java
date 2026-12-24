package com.SE.Vibe.replay;

import java.nio.charset.StandardCharsets;

import org.eclipse.paho.client.mqttv3.MqttClient;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;

/** Publishes through a blocking Paho client. Each connection uses a new client. */
final class MqttBroker implements Broker {

	static final String CLIENT_ID = "dtps-replay";

	private static final long TIME_TO_WAIT_MILLIS = 10_000;

	private final String url;
	private MqttClient client;

	MqttBroker(String url) {
		this.url = url;
	}

	@Override
	public void connect() throws BrokerException {
		disconnect();
		try {
			client = new MqttClient(url, CLIENT_ID, new MemoryPersistence());
			// Without a limit a blocking call could hang for ever on a broken connection.
			client.setTimeToWait(TIME_TO_WAIT_MILLIS);
			MqttConnectOptions options = new MqttConnectOptions();
			options.setCleanSession(true);
			options.setAutomaticReconnect(false);
			options.setMaxInflight(1000);
			client.connect(options);
		} catch (MqttException problem) {
			disconnect();
			throw new BrokerException("Cannot connect to " + url + ": " + describe(problem), problem);
		}
	}

	@Override
	public void publish(RecordedMessage message) throws BrokerException {
		if (client == null) {
			throw new BrokerException("Not connected", null);
		}
		try {
			client.publish(message.topic(), message.payload().getBytes(StandardCharsets.UTF_8), message.qos(),
					message.retained());
		} catch (MqttException problem) {
			throw new BrokerException(describe(problem), problem);
		}
	}

	@Override
	public void disconnect() {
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
				// The client is discarded either way.
			}
		} finally {
			client = null;
		}
	}

	private static String describe(MqttException problem) {
		Throwable cause = problem.getCause();
		return cause == null ? problem.getMessage() : problem.getMessage() + " (" + cause.getMessage() + ")";
	}
}
