package com.SE.Vibe.Coding_Base.ingestion;

import java.time.Clock;
import java.time.Instant;

import org.eclipse.paho.client.mqttv3.IMqttDeliveryToken;
import org.eclipse.paho.client.mqttv3.MqttCallbackExtended;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.slf4j.Logger;

/**
 * What Paho calls. No {@code Throwable} may leave these methods: one escaping
 * {@code messageArrived} makes Paho drop the connection.
 */
final class MqttMessageCallback implements MqttCallbackExtended {

	/** Takes one received message. May throw anything. */
	@FunctionalInterface
	interface MessageHandler {

		void handle(String topic, byte[] payload, Instant arrivalTime) throws Exception;
	}

	private final MessageHandler handler;
	private final Runnable onConnected;
	private final Clock clock;
	private final Logger log;

	/**
	 * @param onConnected runs after every connection, including reconnections
	 */
	MqttMessageCallback(MessageHandler handler, Runnable onConnected, Clock clock, Logger log) {
		this.handler = handler;
		this.onConnected = onConnected;
		this.clock = clock;
		this.log = log;
	}

	/**
	 * Runs on Paho's single callback thread and handles the message there and then, which keeps the
	 * arrival order. Paho acknowledges the message after this method returns.
	 */
	@Override
	public void messageArrived(String topic, MqttMessage message) {
		try {
			Instant arrivalTime = clock.instant();
			handler.handle(topic, message.getPayload(), arrivalTime);
		}
		catch (Throwable failure) {
			logSafely("Processing a message failed; later messages are not affected", failure);
		}
	}

	@Override
	public void connectComplete(boolean reconnect, String serverUri) {
		try {
			log.info(reconnect ? "Reconnected to the MQTT broker" : "Connected to the MQTT broker");
			onConnected.run();
		}
		catch (Throwable failure) {
			logSafely("Setting up the MQTT connection failed", failure);
		}
	}

	@Override
	public void connectionLost(Throwable cause) {
		try {
			log.warn("Lost the connection to the MQTT broker; reconnecting: {}", String.valueOf(cause));
		}
		catch (Throwable failure) {
			// Nothing may leave a Paho callback.
		}
	}

	@Override
	public void deliveryComplete(IMqttDeliveryToken token) {
		// Only reports outgoing messages, and FT-DT sends none.
	}

	private void logSafely(String text, Throwable failure) {
		try {
			log.error(text, failure);
		}
		catch (Throwable loggingFailure) {
			// With, say, no memory left even logging can fail; the connection must still survive.
		}
	}
}
