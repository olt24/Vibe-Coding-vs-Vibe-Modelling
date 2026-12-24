package com.SE.Vibe.Coding_Base.simulation.run;

import java.util.Map;

import com.SE.Vibe.Coding_Base.simulation.run.RunParametersParser.InvalidParametersException;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * The simulation's API. There is no way to delete a run (SRS SIM-9).
 *
 * <p>Starting takes only {@code application/json}: a page of another site cannot send that without the
 * browser asking first, which this backend does not allow, so such a page cannot start a run.
 */
@RestController
@RequestMapping("/api/simulation")
public class SimulationController {

	/** @param runId the run that was started or stopped */
	public record RunReference(long runId) {
	}

	private final RunService runs;

	public SimulationController(RunService runs) {
		this.runs = runs;
	}

	@GetMapping
	public RunStatus status() {
		return runs.status();
	}

	@PostMapping(path = "/start", consumes = MediaType.APPLICATION_JSON_VALUE)
	public ResponseEntity<RunReference> start(@RequestBody(required = false) String body) {
		long runId = runs.start(RunParametersParser.parse(body));
		return ResponseEntity.status(HttpStatus.CREATED).body(new RunReference(runId));
	}

	@PostMapping("/stop")
	public RunReference stop() {
		return new RunReference(runs.stopRun());
	}

	@ExceptionHandler
	ResponseEntity<Map<String, String>> unusableParameters(InvalidParametersException ex) {
		return error(HttpStatus.BAD_REQUEST, ex.getMessage());
	}

	@ExceptionHandler
	ResponseEntity<Map<String, String>> refused(RunException ex) {
		HttpStatus status = switch (ex.reason()) {
			case RUN_ACTIVE, NO_ACTIVE_RUN -> HttpStatus.CONFLICT;
			case NOT_STORED -> HttpStatus.INTERNAL_SERVER_ERROR;
			case SHUTTING_DOWN -> HttpStatus.SERVICE_UNAVAILABLE;
		};
		return error(status, ex.getMessage());
	}

	private static ResponseEntity<Map<String, String>> error(HttpStatus status, String message) {
		return ResponseEntity.status(status).contentType(MediaType.APPLICATION_JSON)
				.body(Map.of("message", message));
	}
}
