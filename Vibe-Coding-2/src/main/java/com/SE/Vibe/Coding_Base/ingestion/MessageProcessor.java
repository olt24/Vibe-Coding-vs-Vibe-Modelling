package com.SE.Vibe.Coding_Base.ingestion;

import java.io.IOException;
import java.time.Instant;
import java.util.Optional;

import com.SE.Vibe.Coding_Base.ingestion.SignalRule.UnusableValueException;
import com.SE.Vibe.Coding_Base.twin.LiveTwinStore;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.ObjectReader;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/**
 * The one way an MQTT message reaches a live twin. Topic and payload are
 * untrusted: no content of them makes {@link #process} fail.
 */
@Component
public class MessageProcessor {

	// Without this feature Jackson accepts a payload with further content after the object.
	private static final ObjectReader JSON = new ObjectMapper()
			.readerFor(JsonNode.class)
			.with(DeserializationFeature.FAIL_ON_TRAILING_TOKENS);

	private static final int MIN_TOPIC_SEGMENTS = 7;
	private static final int MACHINE_SEGMENT = 3;
	private static final int SIGNAL_SEGMENT = 6;

	private final SignalRules rules = new SignalRules();
	private final LiveTwinStore twins;
	private final Logger log;

	private long received;
	private long applied;
	private long ignored;

	@Autowired
	public MessageProcessor(LiveTwinStore twins) {
		this(twins, LoggerFactory.getLogger(MessageProcessor.class));
	}

	MessageProcessor(LiveTwinStore twins, Logger log) {
		this.twins = twins;
		this.log = log;
	}

	/** Filters a message and, if it passes, applies it to its machine's live twin. */
	public synchronized void process(String topic, byte[] payload, Instant arrivalTime) {
		received++;
		boolean accepted = false;
		try {
			accepted = apply(topic, payload, arrivalTime);
		} catch (RuntimeException | StackOverflowError failure) {
			// Jackson reads nested JSON recursively, so a hostile payload can exhaust the stack.
			log.warn("A message was ignored because processing it failed: {}", failure.getClass().getName());
		} finally {
			if (accepted) {
				applied++;
			} else {
				ignored++;
			}
		}
	}

	public synchronized MessageCounts counts() {
		return new MessageCounts(received, applied, ignored);
	}

	private boolean apply(String topic, byte[] payload, Instant arrivalTime) {
		// The limit -1 keeps trailing empty segments, which count as segments.
		String[] segments = topic.split("/", -1);
		if (segments.length < MIN_TOPIC_SEGMENTS) {
			return false;
		}
		Optional<JsonNode> value = readValue(payload);
		Optional<Machine> machine = Machine.byName(segments[MACHINE_SEGMENT]);
		if (value.isEmpty() || machine.isEmpty()) {
			return false;
		}
		String signal = segments[SIGNAL_SEGMENT];
		Optional<SignalRule> rule = rules.find(machine.get(), signal);
		if (rule.isEmpty()) {
			return false;
		}
		// From here on the machine and signal are known names, so they are safe to log.
		if (!rule.get().type().matches(value.get())) {
			log.warn("Ignored {} for {}: its value must be a {}", signal, machine.get().machineName(),
					rule.get().type().description());
			return false;
		}
		try {
			twins.update(machine.get(), arrivalTime, twin -> rule.get().action().apply(twin, value.get()));
		} catch (UnusableValueException unusable) {
			log.warn("Ignored {} for {}: its number is out of range", signal, machine.get().machineName());
			return false;
		}
		return true;
	}

	/** @return the boolean, number or string in {@code value} of a JSON object */
	private Optional<JsonNode> readValue(byte[] payload) {
		try {
			JsonNode root = JSON.readValue(payload);
			if (root == null || !root.isObject()) {
				return Optional.empty();
			}
			return Optional.ofNullable(root.get("value"))
					.filter(value -> value.isBoolean() || value.isNumber() || value.isTextual());
		} catch (IOException notJson) {
			log.debug("Ignored a payload that is not one JSON value");
			return Optional.empty();
		} catch (OutOfMemoryError tooLarge) {
			// Safe to continue: only the half-built tree of this payload is lost, and no twin is involved yet.
			log.warn("Ignored a payload that is too large to parse: {} bytes", payload.length);
			return Optional.empty();
		}
	}
}
