package com.SE.Vibe.Coding_Base.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.context.properties.ConstructorBinding;

/**
 * Connection to the MQTT broker, from {@code ftdt.mqtt.*}. The defaults are in
 * {@code application.properties}.
 *
 * @param enabled whether to connect at all
 * @param url broker address, such as {@code tcp://localhost:1883}
 * @param username empty to connect without credentials
 * @param password used only together with a user name
 */
@ConstructorBinding
@ConfigurationProperties("ftdt.mqtt")
public record MqttProperties(boolean enabled, String url, String username, String password) {

	public MqttProperties {
		url = url == null ? "" : url.trim();
		username = username == null ? "" : username;
		password = password == null ? "" : password;
	}

	/** The address as it may be logged: anything that could be credentials in it is masked. */
	public String urlForLog() {
		String shown = url;
		int at = shown.lastIndexOf('@');
		if (at >= 0) {
			int scheme = shown.indexOf("://");
			String prefix = scheme >= 0 && scheme < at ? shown.substring(0, scheme + 3) : "";
			shown = prefix + "***" + shown.substring(at);
		}
		// A WebSocket address can carry a token in its query.
		int query = shown.indexOf('?');
		return query < 0 ? shown : shown.substring(0, query + 1) + "***";
	}

	// The generated toString of a record would print the password and the user name.
	@Override
	public String toString() {
		return "MqttProperties[enabled=" + enabled + ", url=" + urlForLog() + ", username="
				+ (username.isEmpty() ? "" : "***") + ", password=" + (password.isEmpty() ? "" : "***") + "]";
	}
}
