package com.SE.Vibe.Coding_Base.config;

import java.util.regex.Pattern;

/**
 * An address as it may be logged or put into a message: without whatever in it could be a credential
 * (SRS MAI-1, SEC-3). It hides more rather than less, because a password can hold any character.
 */
public final class SafeAddress {

	private static final String HIDDEN = "***";

	/** A setting of a JDBC URL, such as {@code ;PASSWORD=...}, whose name speaks of a credential. */
	private static final Pattern SECRET_SETTING = Pattern
			.compile("(?i)(;[^=;]*(?:USER|PASSWORD|PWD|SECRET|TOKEN|KEY)[^=;]*=)(?:\\\\;|[^;])*");

	private SafeAddress() {
	}

	/** The address with its credentials replaced; an address without any stays as it is. */
	public static String of(String address) {
		if (address == null) {
			return null;
		}
		String shown = SECRET_SETTING.matcher(address).replaceAll("$1" + HIDDEN);
		// A user name and password: all between the scheme and the last @.
		int at = shown.lastIndexOf('@');
		if (at >= 0) {
			int scheme = shown.indexOf("://");
			int from = scheme >= 0 && scheme < at ? scheme + 3 : 0;
			shown = shown.substring(0, from) + HIDDEN + shown.substring(at);
		}
		// A query or fragment can carry a password or token under any name.
		for (int i = at < 0 ? 0 : shown.indexOf('@'); i < shown.length(); i++) {
			if (shown.charAt(i) == '?' || shown.charAt(i) == '#') {
				return shown.substring(0, i + 1) + HIDDEN;
			}
		}
		return shown;
	}

	/**
	 * Whether the address holds anything that must not be shown. Then also what a library says about a
	 * failure must not be shown: it may quote the address.
	 */
	public static boolean hasSecrets(String address) {
		return address != null && !of(address).equals(address);
	}
}
