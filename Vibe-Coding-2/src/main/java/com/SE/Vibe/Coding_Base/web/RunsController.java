package com.SE.Vibe.Coding_Base.web;

import java.sql.SQLException;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.persistence.RecentRun;
import com.SE.Vibe.Coding_Base.persistence.RunRepository;
import com.SE.Vibe.Coding_Base.persistence.RunSummary;
import com.SE.Vibe.Coding_Base.persistence.StoredRun;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/** The stored runs, which can only be read (SRS ANA-1 to ANA-3). */
@RestController
@RequestMapping("/api/runs")
public class RunsController {

	private static final int DEFAULT_SIZE = 50;
	private static final int LARGEST_SIZE = 100;
	/** Short enough that a page times a size stays a number, and an ID fits. */
	private static final Pattern PAGE_NUMBER = Pattern.compile("\\d{1,9}");
	private static final Pattern ID = Pattern.compile("\\d{1,18}");

	record RunPage(long total, int page, int size, List<RunSummary> runs) {
	}

	private final RunRepository runs;

	public RunsController(RunRepository runs) {
		this.runs = runs;
	}

	/** A page of all runs, newest first; pages count from 0. */
	@GetMapping
	public ResponseEntity<?> list(@RequestParam(required = false) String page,
			@RequestParam(required = false) String size) throws SQLException {
		Optional<Integer> pageNumber = number(page, 0, 0, Integer.MAX_VALUE);
		if (pageNumber.isEmpty()) {
			return error(HttpStatus.BAD_REQUEST, "page must be a whole number of 0 or more");
		}
		Optional<Integer> pageSize = number(size, DEFAULT_SIZE, 1, LARGEST_SIZE);
		if (pageSize.isEmpty()) {
			return error(HttpStatus.BAD_REQUEST, "size must be a whole number from 1 to " + LARGEST_SIZE);
		}
		return ResponseEntity.ok(new RunPage(runs.count(), pageNumber.get(), pageSize.get(),
				runs.page(pageNumber.get(), pageSize.get())));
	}

	@GetMapping("/recent")
	public List<RecentRun> recent() throws SQLException {
		return runs.recent();
	}

	/** What is no ID is no run's ID either, so it is not found like one. */
	@GetMapping("/{id}")
	public ResponseEntity<?> one(@PathVariable String id) throws SQLException {
		Optional<StoredRun> run = ID.matcher(id).matches() ? runs.find(Long.parseLong(id)) : Optional.empty();
		if (run.isEmpty()) {
			return error(HttpStatus.NOT_FOUND, "Run not found");
		}
		return ResponseEntity.ok(run.get());
	}

	/** @return the value, or the default if there is none, or nothing if it is not allowed */
	private static Optional<Integer> number(String text, int byDefault, int lowest, int highest) {
		if (text == null) {
			return Optional.of(byDefault);
		}
		if (!PAGE_NUMBER.matcher(text).matches()) {
			return Optional.empty();
		}
		int value = Integer.parseInt(text);
		return value >= lowest && value <= highest ? Optional.of(value) : Optional.empty();
	}

	private static ResponseEntity<Map<String, String>> error(HttpStatus status, String message) {
		return ResponseEntity.status(status).contentType(MediaType.APPLICATION_JSON)
				.body(Map.of("message", message));
	}
}
