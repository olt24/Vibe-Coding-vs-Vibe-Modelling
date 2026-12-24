package com.SE.Vibe.Coding_Base.web;

import java.sql.SQLException;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.analysis.RecentRun;
import com.SE.Vibe.Coding_Base.analysis.RunPage;
import com.SE.Vibe.Coding_Base.analysis.RunReader;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/** Read access to the stored runs. Every error is answered as {@code {"message": ...}}. */
@RestController
public class RunsController {

	private static final int DEFAULT_PAGE_SIZE = 50;
	private static final int MAX_PAGE_SIZE = 100;
	/** Digits only, and few enough for a long. */
	private static final Pattern WHOLE_NUMBER = Pattern.compile("[0-9]{1,18}");

	private static final Logger log = LoggerFactory.getLogger(RunsController.class);

	private final RunReader reader;

	public RunsController(RunReader reader) {
		this.reader = reader;
	}

	/** The parameters are read as text, so that every fault gets a message of FT-DT's own. */
	@GetMapping("/api/runs")
	public ResponseEntity<Object> page(@RequestParam(required = false) String page,
			@RequestParam(required = false) String size) throws SQLException {
		long pageNumber = page == null ? 0 : wholeNumber(page);
		long pageSize = size == null ? DEFAULT_PAGE_SIZE : wholeNumber(size);
		if (pageNumber < 0 || pageNumber > Integer.MAX_VALUE) {
			return error(HttpStatus.BAD_REQUEST, "page must be a whole number of at least 0");
		}
		if (pageSize < 1 || pageSize > MAX_PAGE_SIZE) {
			return error(HttpStatus.BAD_REQUEST, "size must be a whole number from 1 to " + MAX_PAGE_SIZE);
		}
		RunPage result = reader.page((int) pageNumber, (int) pageSize);
		return ResponseEntity.ok(result);
	}

	@GetMapping("/api/runs/recent")
	public List<RecentRun> recent() throws SQLException {
		return reader.recent();
	}

	@GetMapping("/api/runs/{id}")
	public ResponseEntity<Object> run(@PathVariable String id) throws SQLException {
		long number = wholeNumber(id);
		return number < 1 ? notFound()
				: reader.find(number).<ResponseEntity<Object>>map(ResponseEntity::ok).orElseGet(RunsController::notFound);
	}

	@ExceptionHandler
	public ResponseEntity<Object> unreadable(SQLException e) {
		log.error("Cannot read the stored runs", e);
		return error(HttpStatus.INTERNAL_SERVER_ERROR, "The runs could not be read.");
	}

	/** The number the text is, or -1 if it is no whole number of at least 0 that a long holds. */
	static long wholeNumber(String text) {
		return WHOLE_NUMBER.matcher(text).matches() ? Long.parseLong(text) : -1;
	}

	private static ResponseEntity<Object> notFound() {
		return error(HttpStatus.NOT_FOUND, "Run not found");
	}

	private static ResponseEntity<Object> error(HttpStatus status, String message) {
		return ResponseEntity.status(status).contentType(MediaType.APPLICATION_JSON)
				.body(Map.of("message", message));
	}
}
