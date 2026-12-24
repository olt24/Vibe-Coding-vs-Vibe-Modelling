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
 * Renders every error that reaches the servlet container as {@code {"message": "..."}}, whatever the
 * client accepts. The message is the reason phrase of the status; exception details are never exposed.
 */
@RestController
public class JsonErrorController implements ErrorController {

	@RequestMapping("${server.error.path:/error}")
	public ResponseEntity<Map<String, String>> error(HttpServletRequest request) {
		HttpStatus status = statusOf(request);
		return ResponseEntity.status(status)
				.contentType(MediaType.APPLICATION_JSON)
				.body(Map.of("message", status.getReasonPhrase()));
	}

	private static HttpStatus statusOf(HttpServletRequest request) {
		Object code = request.getAttribute(RequestDispatcher.ERROR_STATUS_CODE);
		if (!(code instanceof Integer)) {
			// The error path was requested directly.
			return HttpStatus.NOT_FOUND;
		}
		HttpStatus status = HttpStatus.resolve((Integer) code);
		return status != null ? status : HttpStatus.INTERNAL_SERVER_ERROR;
	}
}
