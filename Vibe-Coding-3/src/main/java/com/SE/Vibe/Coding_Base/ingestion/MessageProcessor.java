package com.SE.Vibe.Coding_Base.ingestion;

import java.io.IOException;
import java.time.Instant;
import java.util.List;
import java.util.Objects;
import java.util.concurrent.CopyOnWriteArrayList;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.Twin;
import com.SE.Vibe.Coding_Base.twin.TwinRegistry;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/**
 * The one way a message changes the live twins; every MQTT message goes through
 * {@link #process(String, byte[], Instant)} (SRS ING-2 to ING-5, REL-1).
 */
@Component
public class MessageProcessor {

	private static final int MACHINE_SEGMENT = 3;
	private static final int SIGNAL_SEGMENT = 6;

	/** Rejects text after the JSON value, so that the whole payload must be one JSON object. */
	private static final ObjectMapper JSON = new ObjectMapper()
			.enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS);

	private final TwinRegistry registry;
	private final Logger log;
	private final List<TwinListener> listeners = new CopyOnWriteArrayList<>();

	private long received;
	private long applied;

	@Autowired
	public MessageProcessor(TwinRegistry registry) {
		this(registry, LoggerFactory.getLogger(MessageProcessor.class));
	}

	MessageProcessor(TwinRegistry registry, Logger log) {
		this.registry = registry;
		this.log = log;
	}

	public void addListener(TwinListener listener) {
		listeners.add(Objects.requireNonNull(listener));
	}

	public synchronized MessageCounts counts() {
		return new MessageCounts(received, applied, received - applied);
	}

	/**
	 * Applies one message to its live twin, or ignores it. Synchronised, so messages take effect one
	 * after the other in the order of the calls. Never fails on any topic or payload.
	 */
	public synchronized void process(String topic, byte[] payload, Instant arrivalTime) {
		received++;
		try {
			apply(topic, payload, arrivalTime);
		}
		catch (Exception | StackOverflowError ex) {
			// No message may affect later ones. The text of the exception may quote the payload.
			log.warn("Ignored a message that could not be processed ({})", ex.getClass().getName());
		}
	}

	private void apply(String topic, byte[] payload, Instant arrivalTime) {
		Objects.requireNonNull(arrivalTime);
		// A negative limit keeps empty segments at the end.
		String[] segments = topic.split("/", -1);
		if (segments.length <= SIGNAL_SEGMENT) {
			return;
		}
		Object value = readValue(payload);
		if (value == null) {
			return;
		}
		Machine machine = Machine.byName(segments[MACHINE_SEGMENT]).orElse(null);
		if (machine == null) {
			return;
		}
		String signal = segments[SIGNAL_SEGMENT];
		SignalRules.Rule rule = SignalRules.find(machine.type(), signal);
		if (rule == null) {
			return;
		}
		if (!rule.kind().accepts(value)) {
			log.warn("Ignored {} of {}: expected a {} value, got {}", signal, machine.machineName(),
					rule.kind(), describe(value));
			return;
		}

		Twin previous = registry.get(machine);
		Twin current = rule.apply().apply(previous, value).withTimestamp(arrivalTime);
		registry.put(current);
		applied++;
		if (!current.hasSameValues(previous)) {
			notifyListeners(previous, current);
		}
	}

	/**
	 * The field {@code value} of a payload that is a JSON object: a {@code Boolean}, a {@code String}
	 * or a {@code Double} (infinite if the number is too large to represent). Null for anything else.
	 */
	private static Object readValue(byte[] payload) {
		JsonNode root;
		try {
			root = JSON.readTree(payload);
		}
		catch (IOException ex) {
			return null;
		}
		JsonNode value = root.isObject() ? root.get("value") : null;
		if (value == null) {
			return null;
		}
		if (value.isBoolean()) {
			return value.booleanValue();
		}
		if (value.isNumber()) {
			return value.doubleValue();
		}
		return value.isTextual() ? value.textValue() : null;
	}

	/** Names the type of a rejected value without repeating the value. */
	private static String describe(Object value) {
		if (value instanceof Double number) {
			return Double.isFinite(number) ? "NUMBER" : "a number too large to represent";
		}
		return value instanceof Boolean ? "BOOLEAN" : "STRING";
	}

	private void notifyListeners(Twin previous, Twin current) {
		for (TwinListener listener : listeners) {
			try {
				listener.twinChanged(previous, current);
			}
			catch (Throwable ex) {
				log.error("A twin listener failed for {}", current.machine().machineName(), ex);
			}
		}
	}
}
