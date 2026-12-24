package com.SE.Vibe.Coding_Base.analysis;

import java.sql.SQLException;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.regex.Pattern;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * The API for stored runs (SRS ANA-1 and ANA-2). It only reads. Values are taken as text and checked
 * here, so that every unusable one gets this API's own answer.
 */
@RestController
@RequestMapping("/api/runs")
public class RunsController {

	static final int DEFAULT_SIZE = 50;
	static final int LARGEST_SIZE = 100;

	/** Up to nine digits: no more than fit an int. */
	private static final Pattern SMALL_NUMBER = Pattern.compile("\\d{1,9}");
	/** Up to eighteen digits: no more than fit a long, and far more than any ID. */
	private static final Pattern RUN_ID = Pattern.compile("\\d{1,18}");

	private static final Logger LOG = LoggerFactory.getLogger(RunsController.class);

	private final RunReader reader;

	public RunsController(RunReader reader) {
		this.reader = reader;
	}

	@GetMapping
	public ResponseEntity<Object> page(@RequestParam(required = false) String page,
			@RequestParam(required = false) String size) throws SQLException {
		Integer number = number(page, 0);
		if (number == null) {
			return error(HttpStatus.BAD_REQUEST, "page must be a whole number from 0");
		}
		Integer length = number(size, DEFAULT_SIZE);
		if (length == null || length < 1 || length > LARGEST_SIZE) {
			return error(HttpStatus.BAD_REQUEST, "size must be a whole number from 1 to " + LARGEST_SIZE);
		}
		return ResponseEntity.ok(reader.page(number, length));
	}

	@GetMapping("/recent")
	public List<RecentRun> recent() throws SQLException {
		return reader.recent();
	}

	@GetMapping("/{id}")
	public ResponseEntity<Object> run(@PathVariable String id) throws SQLException {
		Optional<RunDetails> found = RUN_ID.matcher(id).matches() ? reader.find(Long.parseLong(id)) : Optional.empty();
		return found.<ResponseEntity<Object>>map(ResponseEntity::ok)
				.orElseGet(() -> error(HttpStatus.NOT_FOUND, "Run not found"));
	}

	@ExceptionHandler
	ResponseEntity<Object> unreadable(SQLException ex) {
		LOG.error("Stored runs could not be read", ex);
		// Nothing of the database is shown.
		return error(HttpStatus.INTERNAL_SERVER_ERROR, "The runs could not be read");
	}

	/** The number, the given one if there is no text, or null if the text is no whole number from 0. */
	private static Integer number(String text, int whenMissing) {
		if (text == null) {
			return whenMissing;
		}
		return SMALL_NUMBER.matcher(text).matches() ? Integer.valueOf(text) : null;
	}

	private static ResponseEntity<Object> error(HttpStatus status, String message) {
		return ResponseEntity.status(status).contentType(MediaType.APPLICATION_JSON)
				.body(Map.of("message", message));
	}
}
