package com.SE.Vibe.Coding_Base.ingestion;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.context.properties.ConstructorBinding;
import org.springframework.boot.context.properties.bind.DefaultValue;

/** The broker connection, set by the properties {@code dtps.mqtt.*} (SRS ING-3, REL-2, MAI-1). */
@ConstructorBinding
@ConfigurationProperties("dtps.mqtt")
public record MqttSettings(
		@DefaultValue("true") boolean enabled,
		@DefaultValue("tcp://127.0.0.1:1883") String brokerUrl,
		@DefaultValue("digitaltwin-monitoring") String clientId,
		@DefaultValue("PLC/#") String topicFilter,
		@DefaultValue("5000") long reconnectIntervalMs,
		@DefaultValue("5") int maxReconnectAttempts) {

	public MqttSettings {
		if (reconnectIntervalMs < 0 || maxReconnectAttempts < 0) {
			throw new IllegalArgumentException(
					"dtps.mqtt.reconnect-interval-ms and dtps.mqtt.max-reconnect-attempts must not be negative");
		}
	}
}
