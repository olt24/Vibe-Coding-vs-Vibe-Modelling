package com.SE.Vibe.Coding_Base.ingestion;

import java.util.List;
import java.util.Optional;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import com.SE.Vibe.Coding_Base.monitoring.MachineRegistry;
import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.fasterxml.jackson.databind.JsonNode;

/**
 * Decides whether a message is accepted and applies it to its machine. A message is accepted if it passes
 * the topic rules, is for a registered machine, is not too long and has a value of the type its signal
 * needs; an unreadable {@code isExecuting} is accepted too and sets ERROR. All messages are handled on the
 * ingest thread; the registry's lock guards the machines against other threads.
 */
@Component
public class MessageProcessor implements MessageHandler {

	static final String IS_EXECUTING = "isExecuting";
	static final String MACHINE_FEEDBACK = "machine_feedback";

	private static final Logger LOG = LoggerFactory.getLogger(MessageProcessor.class);

	private final MachineRegistry registry;
	private final List<AcceptedMessageListener> listeners;

	public MessageProcessor(MachineRegistry registry, List<AcceptedMessageListener> listeners) {
		this.registry = registry;
		this.listeners = List.copyOf(listeners);
	}

	@Override
	public void handle(String topic, byte[] payload) {
		Optional<SignalTopic> signalTopic = SignalTopic.parse(topic);
		if (signalTopic.isEmpty()) {
			LOG.debug("Ignored topic {}", topic);
			return;
		}
		Optional<MonitoringMachine> machine = registry.findByTopic(signalTopic.get().machineTopic());
		if (machine.isEmpty()) {
			LOG.debug("Ignored message of an unregistered machine on {}", topic);
			return;
		}
		if (payload.length > PayloadReader.MAX_BYTES) {
			LOG.warn("Dropped a payload of {} bytes on {}", payload.length, topic);
			return;
		}
		Optional<JsonNode> value = PayloadReader.value(payload);
		synchronized (registry.lock()) {
			apply(machine.get(), signalTopic.get().signal(), topic, value);
		}
	}

	private void apply(MonitoringMachine machine, String signal, String topic, Optional<JsonNode> value) {
		if (signal.equals(IS_EXECUTING)) {
			if (value.isPresent() && value.get().isBoolean()) {
				accept(machine, SignalRules.executing(machine, value.get().booleanValue()));
			} else {
				LOG.warn("Unreadable {} on {}: {} is now in ERROR", IS_EXECUTING, topic, machine.getDisplayName());
				accept(machine, SignalRules.setState(machine, MachineState.ERROR));
			}
			return;
		}
		if (value.isEmpty() || value.get().isNull()) {
			reject(topic, "the payload is no JSON object with a value");
		} else if (signal.equals(MACHINE_FEEDBACK)) {
			Optional<JsonNode> feedback = value.get().isTextual() ? PayloadReader.object(value.get().textValue())
					: Optional.empty();
			if (feedback.isPresent()) {
				accept(machine, SignalRules.feedback(machine, feedback.get()));
			} else {
				reject(topic, "the value is no string holding a JSON object");
			}
		} else {
			Optional<SignalRules.Rule> rule = SignalRules.find(machine, signal);
			if (rule.isEmpty()) {
				accept(machine, false);
			} else if (rule.get().valueType().accepts(value.get())) {
				accept(machine, rule.get().apply(machine, value.get()));
			} else {
				reject(topic, "the value has the wrong type for this signal");
			}
		}
	}

	private static void reject(String topic, String reason) {
		LOG.warn("Ignored message on {}: {}", topic, reason);
	}

	private void accept(MonitoringMachine machine, boolean changed) {
		if (changed) {
			registry.save(machine);
		}
		listeners.forEach(listener -> listener.accepted(machine));
	}
}
