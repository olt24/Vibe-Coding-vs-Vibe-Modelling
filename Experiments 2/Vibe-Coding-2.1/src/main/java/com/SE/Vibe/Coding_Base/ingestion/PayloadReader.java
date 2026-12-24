package com.SE.Vibe.Coding_Base.ingestion;

import java.io.IOException;
import java.util.Optional;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

/** Reads message payloads (SRS ING-5). */
final class PayloadReader {

	/** Longer payloads are dropped without being read. */
	static final int MAX_BYTES = 100 * 1024;

	private static final ObjectMapper MAPPER = new ObjectMapper().enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS);

	private PayloadReader() {
	}

	/** The field {@code value} of a payload that is a JSON object; empty if there is none. */
	static Optional<JsonNode> value(byte[] payload) {
		try {
			return object(MAPPER.readTree(payload)).map(node -> node.get("value"));
		} catch (IOException | StackOverflowError unreadable) {
			// Deeply nested input exhausts the parser's stack; it is as unreadable as broken JSON.
			return Optional.empty();
		}
	}

	/** The JSON object a text holds; empty if it holds none. */
	static Optional<JsonNode> object(String text) {
		try {
			return object(MAPPER.readTree(text));
		} catch (IOException | StackOverflowError unreadable) {
			return Optional.empty();
		}
	}

	private static Optional<JsonNode> object(JsonNode node) {
		return node != null && node.isObject() ? Optional.of(node) : Optional.empty();
	}
}
