package com.SE.Vibe.Coding_Base.optimization;

import java.sql.SQLException;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Random;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.optimization.OptimizationRequest.InvalidRequestException;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Parameter suggestions for a stored run (SRS OPT-3). The request only reads; it is a POST because it
 * has a body and each answer comes from new random candidates.
 *
 * <p>It takes only {@code application/json}, which a page of another site cannot send without the
 * browser asking first.
 */
@RestController
@RequestMapping("/api/runs/{id}/optimize")
public class OptimizationController {

	/** The suggestions as they are sent. */
	public record Answer(List<Suggested> suggestions) {
	}

	/** @param parameters a full parameter set, as a start takes it */
	public record Suggested(Goal goal, RunParameters.View parameters, Predictions predictions) {
	}

	/** Up to eighteen digits: no more than fit a long, and far more than any ID. */
	private static final Pattern RUN_ID = Pattern.compile("\\d{1,18}");

	private static final Logger LOG = LoggerFactory.getLogger(OptimizationController.class);

	private final RunHistory history;
	private final Random random;

	public OptimizationController(RunHistory history, Random random) {
		this.history = history;
		this.random = random;
	}

	@PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
	public ResponseEntity<Object> optimize(@PathVariable String id, @RequestBody(required = false) String body)
			throws SQLException {
		OptimizationRequest request = OptimizationRequest.parse(body);
		Optional<RunParameters> run = RUN_ID.matcher(id).matches() ? history.parametersOf(Long.parseLong(id))
				: Optional.empty();
		if (run.isEmpty()) {
			return error(HttpStatus.NOT_FOUND, "Run not found");
		}
		List<Suggestion> suggestions = Optimizer.suggest(run.get(), request.fixG(), request.fixedMachines(),
				history.all(), random);
		return ResponseEntity.ok(new Answer(suggestions.stream()
				.map(suggestion -> new Suggested(suggestion.goal(), suggestion.parameters().view(),
						suggestion.predictions()))
				.toList()));
	}

	@ExceptionHandler
	ResponseEntity<Object> unusableRequest(InvalidRequestException ex) {
		return error(HttpStatus.BAD_REQUEST, ex.getMessage());
	}

	@ExceptionHandler
	ResponseEntity<Object> unreadable(SQLException ex) {
		LOG.error("Stored runs could not be read for suggestions", ex);
		// Nothing of the database is shown.
		return error(HttpStatus.INTERNAL_SERVER_ERROR, "The suggestions could not be computed");
	}

	private static ResponseEntity<Object> error(HttpStatus status, String message) {
		return ResponseEntity.status(status).contentType(MediaType.APPLICATION_JSON)
				.body(Map.of("message", message));
	}
}
