package com.SE.Vibe.Coding_Base.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

/** The {@code ftdt.db.*} settings; the defaults are written in {@code application.properties}. */
@ConfigurationProperties("ftdt.db")
public class DatabaseProperties {

	private String url = "jdbc:h2:file:./data/ftdt;DB_CLOSE_ON_EXIT=FALSE";
	private String username = "sa";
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
