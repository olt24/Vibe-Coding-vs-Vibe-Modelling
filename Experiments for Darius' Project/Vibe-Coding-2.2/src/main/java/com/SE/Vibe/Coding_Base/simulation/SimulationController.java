package com.SE.Vibe.Coding_Base.simulation;

import com.SE.Vibe.Coding_Base.simulation.SimulationViews.Details;
import com.SE.Vibe.Coding_Base.simulation.SimulationViews.Summary;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

@RestController
public class SimulationController {

	private static final ObjectMapper MAPPER = new ObjectMapper();

	private final SimulationService service;

	public SimulationController(SimulationService service) {
		this.service = service;
	}

	/** Starts a run. The body is parsed here, so JSON types are checked strictly (SIM-1, I-9). */
	@PostMapping("/api/simulations")
	public ResponseEntity<Details> create(@RequestBody(required = false) String body) {
		JsonNode node;
		try {
			node = body == null ? null : MAPPER.readTree(body);
		} catch (JsonProcessingException e) {
			throw new InvalidRequestException("The request body is not valid JSON");
		}
		return ResponseEntity.status(HttpStatus.CREATED).body(service.create(RunRequestParser.parse(node)));
	}

	@GetMapping("/api/simulations")
	public List<Summary> list() {
		return service.list();
	}

	@GetMapping("/api/simulations/{id}")
	public Details get(@PathVariable long id) {
		return service.get(id).orElseThrow(() -> new NotFoundException("No simulation with the id " + id));
	}

	/** Stops a RUNNING run and answers with the run once its slots have ended (SIM-6). */
	@PostMapping("/api/simulations/{id}/stop")
	public Details stop(@PathVariable long id) {
		return service.stop(id);
	}

	/** Starts a new run from an ended one (SIM-7). */
	@PostMapping("/api/simulations/{id}/restart")
	public ResponseEntity<Details> restart(@PathVariable long id) {
		return ResponseEntity.status(HttpStatus.CREATED).body(service.restart(id));
	}

	@ExceptionHandler(ConflictException.class)
	public ResponseEntity<Map<String, String>> conflict(ConflictException e) {
		return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("message", e.getMessage()));
	}

	@ExceptionHandler(InvalidRequestException.class)
	public ResponseEntity<Map<String, String>> invalid(InvalidRequestException e) {
		return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
	}

	@ExceptionHandler({ NotFoundException.class, MethodArgumentTypeMismatchException.class })
	public ResponseEntity<Map<String, String>> notFound(Exception e) {
		String message = e instanceof NotFoundException ? e.getMessage() : "No such simulation";
		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", message));
	}
}
