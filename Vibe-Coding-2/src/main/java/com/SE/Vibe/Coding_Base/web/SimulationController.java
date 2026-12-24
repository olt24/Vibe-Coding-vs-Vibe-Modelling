package com.SE.Vibe.Coding_Base.web;

import java.util.Map;

import com.SE.Vibe.Coding_Base.simulation.run.InvalidRunParametersException;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunRefusedException;
import com.SE.Vibe.Coding_Base.simulation.run.RunStatus;
import com.SE.Vibe.Coding_Base.simulation.run.SimulationService;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** Starting, stopping and following the simulation run. There is no way to delete one. */
@RestController
@RequestMapping("/api/simulation")
public class SimulationController {

	record StartedOrStopped(long runId) {
	}

	private final SimulationService simulation;

	public SimulationController(SimulationService simulation) {
		this.simulation = simulation;
	}

	@GetMapping
	public RunStatus status() {
		return simulation.status();
	}

	/**
	 * Only JSON is accepted: a page of another site cannot send it without the
	 * browser asking the backend first.
	 */
	@PostMapping(path = "/start", consumes = MediaType.APPLICATION_JSON_VALUE)
	public ResponseEntity<StartedOrStopped> start(@RequestBody(required = false) String body) {
		long runId = simulation.startRun(RunParameters.parse(body));
		return ResponseEntity.status(HttpStatus.CREATED).body(new StartedOrStopped(runId));
	}

	@PostMapping("/stop")
	public StartedOrStopped stop() {
		return new StartedOrStopped(simulation.stopRun());
	}

	@ExceptionHandler(InvalidRunParametersException.class)
	ResponseEntity<Map<String, String>> invalid(InvalidRunParametersException invalid) {
		return error(HttpStatus.BAD_REQUEST, invalid.getMessage());
	}

	@ExceptionHandler(RunRefusedException.class)
	ResponseEntity<Map<String, String>> refused(RunRefusedException refused) {
		HttpStatus status = switch (refused.reason()) {
			case ALREADY_ACTIVE, NONE_ACTIVE -> HttpStatus.CONFLICT;
			case STOPPING -> HttpStatus.SERVICE_UNAVAILABLE;
			case NOT_STORED, END_NOT_STORED -> HttpStatus.INTERNAL_SERVER_ERROR;
		};
		// The messages are written for users; the cause, if any, is only logged.
		return error(status, refused.getMessage());
	}

	private static ResponseEntity<Map<String, String>> error(HttpStatus status, String message) {
		return ResponseEntity.status(status).contentType(MediaType.APPLICATION_JSON)
				.body(Map.of("message", message));
	}
}
