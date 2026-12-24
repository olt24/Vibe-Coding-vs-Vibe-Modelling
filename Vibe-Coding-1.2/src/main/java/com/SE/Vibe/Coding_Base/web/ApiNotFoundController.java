package com.SE.Vibe.Coding_Base.web;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

/**
 * Answers every {@code /api} path that no other controller maps, for every HTTP method, so that
 * such a request never reaches the UI resources. More specific mappings take precedence.
 */
@RestController
public class ApiNotFoundController {

	// OPTIONS has to be listed: without it Spring answers OPTIONS itself with 200.
	@RequestMapping(path = { "/api", "/api/**" }, method = { RequestMethod.GET, RequestMethod.HEAD,
			RequestMethod.POST, RequestMethod.PUT, RequestMethod.PATCH, RequestMethod.DELETE, RequestMethod.OPTIONS })
	public ResponseEntity<Map<String, String>> unknownPath() {
		return ResponseEntity.status(HttpStatus.NOT_FOUND)
				.contentType(MediaType.APPLICATION_JSON)
				.body(Map.of("message", "Not found"));
	}
}
