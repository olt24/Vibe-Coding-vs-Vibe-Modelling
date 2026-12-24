package com.SE.Vibe.Coding_Base.simulation;

import java.nio.charset.StandardCharsets;
import java.util.List;

import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

@RestController
@RequestMapping("/api/simulations")
public class SimulationController {

	private final SimulationService service;
	private final SimulationRequestReader reader;

	private final ObjectMapper mapper;

	public SimulationController(SimulationService service, SimulationRequestReader reader, ObjectMapper mapper) {
		this.service = service;
		this.reader = reader;
		this.mapper = mapper;
	}

	/** The body is read as text, so that the reader can check every value as it was sent. */
	@PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	public Simulation start(@RequestBody(required = false) String body) {
		return service.start(reader.read(body));
	}

	@PostMapping("/{simulationId}/stop")
	public Simulation stop(@PathVariable long simulationId) throws InterruptedException {
		return service.stop(simulationId);
	}

	@PostMapping("/{simulationId}/restart")
	@ResponseStatus(HttpStatus.CREATED)
	public Simulation restart(@PathVariable long simulationId) {
		return service.restart(simulationId);
	}

	/** Downloads the configuration of a run as a file named after it (SRS SIM-8). */
	@GetMapping("/{simulationId}/export")
	public ResponseEntity<byte[]> export(@PathVariable long simulationId) throws JsonProcessingException {
		RunConfigurationFile file = service.configurationOf(simulationId);
		ContentDisposition attachment = ContentDisposition.attachment()
				.filename(RunConfigurationFile.fileName(file.simulationName()), StandardCharsets.UTF_8)
				.build();
		return ResponseEntity.ok()
				.header(HttpHeaders.CONTENT_DISPOSITION, attachment.toString())
				.contentType(MediaType.APPLICATION_JSON)
				.body(mapper.writerWithDefaultPrettyPrinter().writeValueAsBytes(file));
	}

	/** Starts a new run from the content of a configuration file (SRS SIM-9), read as bytes in UTF-8. */
	@PostMapping("/import")
	@ResponseStatus(HttpStatus.CREATED)
	public Simulation importFile(@RequestBody(required = false) byte[] content) {
		return service.start(reader.readFile(content));
	}

	@GetMapping
	public List<Simulation> all() {
		return service.all();
	}

	@GetMapping("/{simulationId}")
	public Simulation get(@PathVariable long simulationId) {
		return service.get(simulationId);
	}
}
