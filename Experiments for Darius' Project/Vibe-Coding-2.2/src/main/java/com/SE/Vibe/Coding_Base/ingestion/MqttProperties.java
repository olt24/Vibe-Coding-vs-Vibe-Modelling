package com.SE.Vibe.Coding_Base.ingestion;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

/** Connection settings (property prefix dtps.mqtt). */
@Component
@ConfigurationProperties(prefix = "dtps.mqtt")
public class MqttProperties {

	private boolean enabled = true;
	private String brokerUrl = "tcp://127.0.0.1:1883";
	private String clientId = "digitaltwin-monitoring";
	private String topicFilter = "PLC/#";
	private long reconnectIntervalMs = 5000;
	private int maxReconnectAttempts = 5;

	public boolean isEnabled() { return enabled; }
	public void setEnabled(boolean enabled) { this.enabled = enabled; }
	public String getBrokerUrl() { return brokerUrl; }
	public void setBrokerUrl(String brokerUrl) { this.brokerUrl = brokerUrl; }
	public String getClientId() { return clientId; }
	public void setClientId(String clientId) { this.clientId = clientId; }
	public String getTopicFilter() { return topicFilter; }
	public void setTopicFilter(String topicFilter) { this.topicFilter = topicFilter; }
	public long getReconnectIntervalMs() { return reconnectIntervalMs; }
	public void setReconnectIntervalMs(long reconnectIntervalMs) { this.reconnectIntervalMs = reconnectIntervalMs; }
	public int getMaxReconnectAttempts() { return maxReconnectAttempts; }
	public void setMaxReconnectAttempts(int maxReconnectAttempts) { this.maxReconnectAttempts = maxReconnectAttempts; }
}
