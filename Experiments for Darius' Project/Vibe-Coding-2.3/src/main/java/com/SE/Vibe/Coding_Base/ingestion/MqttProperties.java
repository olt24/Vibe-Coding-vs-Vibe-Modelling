package com.SE.Vibe.Coding_Base.ingestion;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

/** MQTT connection settings (property names dtps.mqtt.*); defaults as in the SRS. */
@Component
public class MqttProperties {

	private final boolean enabled;
	private final String brokerUrl;
	private final String clientId;
	private final String topicFilter;
	private final long reconnectIntervalMs;
	private final int maxReconnectAttempts;

	public MqttProperties(@Value("${dtps.mqtt.enabled:true}") boolean enabled,
			@Value("${dtps.mqtt.broker-url:tcp://127.0.0.1:1883}") String brokerUrl,
			@Value("${dtps.mqtt.client-id:digitaltwin-monitoring}") String clientId,
			@Value("${dtps.mqtt.topic-filter:PLC/#}") String topicFilter,
			@Value("${dtps.mqtt.reconnect-interval-ms:5000}") long reconnectIntervalMs,
			@Value("${dtps.mqtt.max-reconnect-attempts:5}") int maxReconnectAttempts) {
		this.enabled = enabled;
		this.brokerUrl = brokerUrl;
		this.clientId = clientId;
		this.topicFilter = topicFilter;
		this.reconnectIntervalMs = reconnectIntervalMs;
		this.maxReconnectAttempts = maxReconnectAttempts;
	}

	public boolean isEnabled() {
		return enabled;
	}

	public String getBrokerUrl() {
		return brokerUrl;
	}

	public String getClientId() {
		return clientId;
	}

	public String getTopicFilter() {
		return topicFilter;
	}

	public long getReconnectIntervalMs() {
		return reconnectIntervalMs;
	}

	public int getMaxReconnectAttempts() {
		return maxReconnectAttempts;
	}
}
