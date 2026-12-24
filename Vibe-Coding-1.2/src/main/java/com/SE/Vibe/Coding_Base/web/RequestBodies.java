package com.SE.Vibe.Coding_Base.web;

import org.springframework.http.InvalidMediaTypeException;
import org.springframework.http.MediaType;

/** What the requests with a body check alike. */
final class RequestBodies {

	private RequestBodies() {
	}

	/** Whether the content type is JSON, with or without a charset. */
	static boolean isJson(String contentType) {
		try {
			return contentType != null
					&& MediaType.APPLICATION_JSON.equalsTypeAndSubtype(MediaType.parseMediaType(contentType));
		}
		catch (InvalidMediaTypeException e) {
			return false;
		}
	}
}
