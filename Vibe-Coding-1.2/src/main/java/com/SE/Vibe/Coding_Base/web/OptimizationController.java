package com.SE.Vibe.Coding_Base.web;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.sql.SQLException;
import java.util.Map;
import java.util.Optional;

import javax.servlet.http.HttpServletRequest;

import com.SE.Vibe.Coding_Base.optimization.FixedParameters;
import com.SE.Vibe.Coding_Base.optimization.InvalidRequestException;
import com.SE.Vibe.Coding_Base.optimization.OptimizationService;
import com.SE.Vibe.Coding_Base.optimization.Suggestions;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

/** Parameter suggestions for a stored run (SRS OPT-3). Every error is answered as {@code {"message": ...}}. */
@RestController
public class OptimizationController {

	/** More bytes than any acceptable body has; longer ones are cut and then refused as too long. */
	private static final int BODY_LIMIT = 40_001;

	private static final Logger log = LoggerFactory.getLogger(OptimizationController.class);

	private final OptimizationService optimization;

	public OptimizationController(OptimizationService optimization) {
		this.optimization = optimization;
	}

	/** The body is read here rather than by Spring, so that every fault gets a message of FT-DT's own. */
	@PostMapping("/api/runs/{id}/optimize")
	public ResponseEntity<Object> optimize(@PathVariable String id, HttpServletRequest request)
			throws IOException, SQLException {
		// A page of another site cannot send this type without a preflight, which fails.
		if (!RequestBodies.isJson(request.getContentType())) {
			return error(HttpStatus.UNSUPPORTED_MEDIA_TYPE, "Send the request with the content type application/json.");
		}
		String body = new String(request.getInputStream().readNBytes(BODY_LIMIT), StandardCharsets.UTF_8);
		FixedParameters fixed = FixedParameters.parse(body);
		long number = RunsController.wholeNumber(id);
		Optional<Suggestions> suggestions = number < 1 ? Optional.empty() : optimization.optimize(number, fixed);
		return suggestions.<ResponseEntity<Object>>map(ResponseEntity::ok)
				.orElseGet(() -> error(HttpStatus.NOT_FOUND, "Run not found"));
	}

	@ExceptionHandler
	public ResponseEntity<Object> invalid(InvalidRequestException e) {
		return error(HttpStatus.BAD_REQUEST, e.getMessage());
	}

	@ExceptionHandler
	public ResponseEntity<Object> unreadable(SQLException e) {
		log.error("Cannot compute suggestions from the stored runs", e);
		return error(HttpStatus.INTERNAL_SERVER_ERROR, "The suggestions could not be computed.");
	}

	private static ResponseEntity<Object> error(HttpStatus status, String message) {
		return ResponseEntity.status(status).contentType(MediaType.APPLICATION_JSON)
				.body(Map.of("message", message));
	}
}
