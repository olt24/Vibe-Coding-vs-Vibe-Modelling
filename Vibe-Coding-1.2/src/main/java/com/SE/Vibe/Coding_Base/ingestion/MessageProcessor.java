package com.SE.Vibe.Coding_Base.ingestion;

import java.io.IOException;
import java.time.Instant;
import java.util.Objects;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;

import com.SE.Vibe.Coding_Base.twin.LiveTwins;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/** The one path by which every line message reaches the live twins. */
@Component
public class MessageProcessor {

	private static final int TOPIC_SEGMENTS = 7;
	private static final int MACHINE_SEGMENT = 3;
	private static final int SIGNAL_SEGMENT = 6;

	private final LiveTwins liveTwins;
	private final Logger log;
	private final SignalRules rules = new SignalRules();
	// Private, so that the application's JSON settings cannot change what ingestion accepts.
	private final ObjectMapper json = new ObjectMapper().enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS);

	private final AtomicLong received = new AtomicLong();
	private final AtomicLong applied = new AtomicLong();
	private final AtomicLong ignored = new AtomicLong();

	@Autowired
	public MessageProcessor(LiveTwins liveTwins) {
		this(liveTwins, LoggerFactory.getLogger(MessageProcessor.class));
	}

	MessageProcessor(LiveTwins liveTwins, Logger log) {
		this.liveTwins = liveTwins;
		this.log = log;
	}

	/**
	 * Applies one message to the live twin it concerns, or ignores it. Never throws for any input.
	 * Synchronized, so that twins change and listeners are told in arrival order.
	 *
	 * @param arrivalTime when the message arrived; becomes the twin's timestamp
	 */
	public synchronized void process(String topic, byte[] payload, Instant arrivalTime) {
		received.incrementAndGet();
		boolean wasApplied = false;
		try {
			wasApplied = apply(topic, payload, arrivalTime);
		}
		catch (IOException e) {
			log.debug("Ignored a message whose payload is not JSON");
		}
		catch (RuntimeException | StackOverflowError e) {
			// A deeply nested payload overflows the stack of the recursive JSON reader.
			log.warn("Ignored a message that could not be processed: {}", e.getClass().getSimpleName());
		}
		finally {
			(wasApplied ? applied : ignored).incrementAndGet();
		}
	}

	public IngestionCounts counts() {
		// Read in this order, so that a message in progress never makes applied + ignored exceed received.
		long appliedSoFar = applied.get();
		long ignoredSoFar = ignored.get();
		return new IngestionCounts(received.get(), appliedSoFar, ignoredSoFar);
	}

	private boolean apply(String topic, byte[] payload, Instant arrivalTime) throws IOException {
		Objects.requireNonNull(arrivalTime, "arrivalTime");
		// The limit -1 keeps empty segments at the end; without it they would not be counted.
		String[] segments = topic.split("/", -1);
		if (segments.length < TOPIC_SEGMENTS) {
			return false;
		}
		Optional<Machine> found = Machine.byName(segments[MACHINE_SEGMENT]);
		if (found.isEmpty()) {
			return false;
		}
		Machine machine = found.get();
		SignalRules.Rule rule = rules.find(machine.type(), segments[SIGNAL_SEGMENT]);
		if (rule == null) {
			return false;
		}
		// The payload is parsed only now: most line messages concern signals that are not listed.
		JsonNode value = readValue(payload);
		if (value == null) {
			return false;
		}
		if (!rule.valueType().accepts(value)) {
			// The payload is not repeated: it is outside data of any size.
			log.warn("Ignored signal {} of {}: expected a {} value, got {}", segments[SIGNAL_SEGMENT],
					machine.machineName(), rule.valueType(), value.getNodeType());
			return false;
		}
		TwinDraft draft = new TwinDraft(liveTwins.get(machine));
		rule.effect().accept(draft, value);
		liveTwins.replace(machine, draft.toSnapshot(arrivalTime));
		return true;
	}

	/** The field {@code value} if the payload is a JSON object holding a boolean, number or string. */
	private JsonNode readValue(byte[] payload) throws IOException {
		JsonNode document = json.readTree(payload);
		if (document == null || !document.isObject()) {
			return null;
		}
		JsonNode value = document.get("value");
		if (value == null || !(value.isBoolean() || value.isNumber() || value.isTextual())) {
			return null;
		}
		return value;
	}
}
