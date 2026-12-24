package com.SE.Vibe.Coding_Base.web;

import com.SE.Vibe.Coding_Base.ingestion.IngestionCounts;
import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.ingestion.MqttIngestion;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

/** Reports that the backend is running and how message ingestion is doing. */
@RestController
public class StatusController {

	/** Body of {@code GET /api/status}. */
	public record Status(String status, Mqtt mqtt) {
	}

	/** The broker connection, and the messages handled since the start. */
	public record Mqtt(boolean connected, long received, long applied, long ignored) {
	}

	private final MqttIngestion ingestion;
	private final MessageProcessor processor;

	public StatusController(MqttIngestion ingestion, MessageProcessor processor) {
		this.ingestion = ingestion;
		this.processor = processor;
	}

	@GetMapping("/api/status")
	public Status status() {
		IngestionCounts counts = processor.counts();
		return new Status("UP",
				new Mqtt(ingestion.isConnected(), counts.received(), counts.applied(), counts.ignored()));
	}
}
