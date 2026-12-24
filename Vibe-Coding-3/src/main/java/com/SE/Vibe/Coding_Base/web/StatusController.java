package com.SE.Vibe.Coding_Base.web;

import com.SE.Vibe.Coding_Base.ingestion.MessageCounts;
import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.ingestion.MqttSubscriber;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class StatusController {

	private final MqttSubscriber subscriber;
	private final MessageProcessor processor;

	public StatusController(MqttSubscriber subscriber, MessageProcessor processor) {
		this.subscriber = subscriber;
		this.processor = processor;
	}

	/** The backend answers {@code UP} whether or not the broker is reachable. */
	@GetMapping("/status")
	public Status status() {
		MessageCounts counts = processor.counts();
		return new Status("UP",
				new Mqtt(subscriber.isConnected(), counts.received(), counts.applied(), counts.ignored()));
	}

	public record Status(String status, Mqtt mqtt) {
	}

	/** @param connected whether there is a broker connection now; the counts are since the start */
	public record Mqtt(boolean connected, long received, long applied, long ignored) {
	}
}
