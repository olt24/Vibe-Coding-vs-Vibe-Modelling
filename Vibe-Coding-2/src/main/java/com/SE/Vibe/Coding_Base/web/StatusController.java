package com.SE.Vibe.Coding_Base.web;

import java.util.Optional;

import com.SE.Vibe.Coding_Base.ingestion.MessageCounts;
import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.ingestion.MqttSubscriber;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class StatusController {

	/** @param status UP whenever the backend answers, with or without a broker */
	record Status(String status, Mqtt mqtt) {
	}

	record Mqtt(boolean connected, long received, long applied, long ignored) {
	}

	private final MessageProcessor processor;
	/** Empty when MQTT is switched off. */
	private final Optional<MqttSubscriber> subscriber;

	public StatusController(MessageProcessor processor, Optional<MqttSubscriber> subscriber) {
		this.processor = processor;
		this.subscriber = subscriber;
	}

	@GetMapping("/status")
	public Status status() {
		boolean connected = subscriber.map(MqttSubscriber::isConnected).orElse(false);
		MessageCounts counts = processor.counts();
		return new Status("UP", new Mqtt(connected, counts.received(), counts.applied(), counts.ignored()));
	}
}
