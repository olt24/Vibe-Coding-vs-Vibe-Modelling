package com.SE.Vibe.Coding_Base.web;

import java.util.Map;

import javax.servlet.RequestDispatcher;
import javax.servlet.http.HttpServletRequest;

import org.springframework.boot.web.servlet.error.ErrorController;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Replaces Spring Boot's default error page. Every error is answered as
 * {@code {"message": "..."}} with the HTTP reason phrase only, so that no
 * exception detail leaves the backend.
 */
@RestController
public class JsonErrorController implements ErrorController {

	@RequestMapping("${server.error.path:/error}")
	public ResponseEntity<Map<String, String>> error(HttpServletRequest request) {
		HttpStatus status = statusOf(request);
		// The explicit content type makes the answer JSON whatever the client accepts.
		return ResponseEntity.status(status)
				.contentType(MediaType.APPLICATION_JSON)
				.body(Map.of("message", status.getReasonPhrase()));
	}

	private static HttpStatus statusOf(HttpServletRequest request) {
		Object code = request.getAttribute(RequestDispatcher.ERROR_STATUS_CODE);
		HttpStatus status = code instanceof Integer ? HttpStatus.resolve((Integer) code) : null;
		// Without an error status the error path was requested directly.
		return status != null ? status : HttpStatus.NOT_FOUND;
	}
}
