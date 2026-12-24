package com.SE.Vibe.Coding_Base.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

/**
 * The database, from the keys {@code ftdt.db.*}. Address and credentials come
 * from nowhere else. There is deliberately no {@code toString}, so that the
 * password cannot be logged by accident.
 */
@ConfigurationProperties("ftdt.db")
public class DatabaseProperties {

	private String url = "";
	private String username = "";
	private String password = "";

	public String getUrl() {
		return url;
	}

	public void setUrl(String url) {
		this.url = url;
	}

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}
}
