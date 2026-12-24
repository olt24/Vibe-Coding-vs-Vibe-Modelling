package com.SE.Vibe.Coding_Base.web;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.Map;

import javax.servlet.http.HttpServletRequest;

import com.SE.Vibe.Coding_Base.simulation.run.InvalidParametersException;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunRefusedException;
import com.SE.Vibe.Coding_Base.simulation.run.RunService;
import com.SE.Vibe.Coding_Base.simulation.run.RunStatus;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

/** Starts, stops and watches runs of the simulation. Every error is answered as {@code {"message": ...}}. */
@RestController
public class SimulationController {

	/** More bytes than any acceptable body has; longer ones are cut and then refused as too long. */
	private static final int BODY_LIMIT = 40_001;

	private final RunService runs;

	public SimulationController(RunService runs) {
		this.runs = runs;
	}

	/** The body is read here rather than by Spring, so that every fault gets a message of FT-DT's own. */
	@PostMapping("/api/simulation/start")
	public ResponseEntity<Map<String, Object>> start(HttpServletRequest request) throws IOException {
		// A page of another site cannot send this type without a preflight, which fails.
		if (!RequestBodies.isJson(request.getContentType())) {
			return error(HttpStatus.UNSUPPORTED_MEDIA_TYPE,
					"Send the run parameters with the content type application/json.");
		}
		String body = new String(request.getInputStream().readNBytes(BODY_LIMIT), StandardCharsets.UTF_8);
		long id = runs.start(RunParameters.parse(body));
		return ResponseEntity.status(HttpStatus.CREATED).contentType(MediaType.APPLICATION_JSON)
				.body(Map.of("runId", id));
	}

	@PostMapping("/api/simulation/stop")
	public Map<String, Object> stop() {
		return Map.of("runId", runs.stop());
	}

	@GetMapping("/api/simulation")
	public RunStatus status() {
		return runs.status();
	}

	@ExceptionHandler
	public ResponseEntity<Map<String, Object>> invalid(InvalidParametersException e) {
		return error(HttpStatus.BAD_REQUEST, e.getMessage());
	}

	@ExceptionHandler
	public ResponseEntity<Map<String, Object>> refused(RunRefusedException e) {
		HttpStatus status = switch (e.reason()) {
			case ALREADY_RUNNING, NOT_RUNNING -> HttpStatus.CONFLICT;
			case NOT_STORED -> HttpStatus.INTERNAL_SERVER_ERROR;
			case SHUTTING_DOWN -> HttpStatus.SERVICE_UNAVAILABLE;
		};
		return error(status, e.getMessage());
	}

	private static ResponseEntity<Map<String, Object>> error(HttpStatus status, String message) {
		return ResponseEntity.status(status).contentType(MediaType.APPLICATION_JSON)
				.body(Map.of("message", message));
	}
}
