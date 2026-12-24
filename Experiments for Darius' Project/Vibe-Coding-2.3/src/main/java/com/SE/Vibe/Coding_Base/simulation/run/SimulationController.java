package com.SE.Vibe.Coding_Base.simulation.run;

import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimulationView;
import com.fasterxml.jackson.databind.JsonNode;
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

@RestController
@RequestMapping("/api/simulations")
public class SimulationController {

	private final SimulationService service;

	public SimulationController(SimulationService service) {
		this.service = service;
	}

	/** Starts a run; the answer is the run as created (state RUNNING). */
	@PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	public SimulationView start(@RequestBody JsonNode body) {
		return service.start(body);
	}

	@GetMapping
	public List<SimulationView> list() {
		return service.list();
	}

	/** Starts a run from the content of a configuration file; the bytes are taken as they are. */
	@PostMapping("/import")
	@ResponseStatus(HttpStatus.CREATED)
	public SimulationView importFile(@RequestBody(required = false) byte[] content) {
		return service.importFile(content);
	}

	/** Downloads the run's configuration as {@code <run name>.json}. */
	@GetMapping("/{id}/export")
	public ResponseEntity<byte[]> export(@PathVariable long id) {
		RunConfig config = service.configuration(id);
		ContentDisposition attachment = ContentDisposition.attachment()
				.filename(RunConfigFile.fileName(config.name()), StandardCharsets.UTF_8).build();
		return ResponseEntity.ok().contentType(MediaType.APPLICATION_JSON)
				.header(HttpHeaders.CONTENT_DISPOSITION, attachment.toString()).body(RunConfigFile.write(config));
	}

	@GetMapping("/{id}")
	public SimulationView get(@PathVariable long id) {
		return service.get(id);
	}

	/** Stops a RUNNING run; waits up to a second for it to end (409 if it has ended). */
	@PostMapping("/{id}/stop")
	public SimulationView stop(@PathVariable long id) {
		return service.stop(id);
	}

	/** A new run with the same name, parameters and seed as an ended run (409 while it runs). */
	@PostMapping("/{id}/restart")
	@ResponseStatus(HttpStatus.CREATED)
	public SimulationView restart(@PathVariable long id) {
		return service.restart(id);
	}
}
