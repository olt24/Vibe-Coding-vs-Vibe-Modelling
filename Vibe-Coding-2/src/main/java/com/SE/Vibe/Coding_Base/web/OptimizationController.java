package com.SE.Vibe.Coding_Base.web;

import java.sql.SQLException;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.optimization.FixedValues;
import com.SE.Vibe.Coding_Base.optimization.InvalidOptimizationRequestException;
import com.SE.Vibe.Coding_Base.optimization.OptimizationService;
import com.SE.Vibe.Coding_Base.optimization.Suggestion;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

/** Parameter suggestions for a stored run (SRS OPT-1 to OPT-3). Nothing is changed. */
@RestController
public class OptimizationController {

	private static final Pattern ID = Pattern.compile("\\d{1,18}");

	record Suggestions(List<Suggestion> suggestions) {
	}

	private final OptimizationService optimization;

	public OptimizationController(OptimizationService optimization) {
		this.optimization = optimization;
	}

	/**
	 * Only JSON is accepted: a page of another site cannot send it without the
	 * browser asking the backend first.
	 */
	@PostMapping(path = "/api/runs/{id}/optimize", consumes = MediaType.APPLICATION_JSON_VALUE)
	public ResponseEntity<?> optimize(@PathVariable String id, @RequestBody(required = false) String body)
			throws SQLException {
		FixedValues fixed = FixedValues.parse(body);
		Optional<List<Suggestion>> suggestions =
				ID.matcher(id).matches() ? optimization.optimize(Long.parseLong(id), fixed) : Optional.empty();
		if (suggestions.isEmpty()) {
			return error(HttpStatus.NOT_FOUND, "Run not found");
		}
		return ResponseEntity.ok(new Suggestions(suggestions.get()));
	}

	@ExceptionHandler(InvalidOptimizationRequestException.class)
	ResponseEntity<Map<String, String>> invalid(InvalidOptimizationRequestException invalid) {
		return error(HttpStatus.BAD_REQUEST, invalid.getMessage());
	}

	private static ResponseEntity<Map<String, String>> error(HttpStatus status, String message) {
		return ResponseEntity.status(status).contentType(MediaType.APPLICATION_JSON)
				.body(Map.of("message", message));
	}
}
