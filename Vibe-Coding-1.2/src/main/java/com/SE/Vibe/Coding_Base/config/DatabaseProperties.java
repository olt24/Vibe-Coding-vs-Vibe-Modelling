package com.SE.Vibe.Coding_Base.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.context.properties.ConstructorBinding;

/**
 * The database, from {@code ftdt.db.*}. The defaults are in {@code application.properties}.
 *
 * @param url JDBC address of the H2 database
 */
@ConstructorBinding
@ConfigurationProperties("ftdt.db")
public record DatabaseProperties(String url, String username, String password) {

	public DatabaseProperties {
		url = url == null ? "" : url.trim();
		username = username == null ? "" : username;
		password = password == null ? "" : password;
	}

	// The generated toString of a record would print the password. An H2 address can hold secrets too,
	// in settings after the first ';', so only the part before them is shown.
	@Override
	public String toString() {
		int settings = url.indexOf(';');
		return "DatabaseProperties[url=" + (settings < 0 ? url : url.substring(0, settings) + ";...") + ", username="
				+ username + ", password=" + (password.isEmpty() ? "" : "***") + "]";
	}
}
