package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.charset.StandardCharsets;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

class PayloadReaderTests {

	private static byte[] bytes(String text) {
		return text.getBytes(StandardCharsets.UTF_8);
	}

	@Test
	void readsTheValueWithOrWithoutATimestamp() {
		assertEquals(2690, PayloadReader.value(bytes(
				"{\"value\": 2690, \"timestamp\": \"2025-05-12T11:59:13.992289+00:00Z\"}")).orElseThrow().intValue());
		assertTrue(PayloadReader.value(bytes("{\"value\": true}")).orElseThrow().booleanValue());
		assertTrue(PayloadReader.value(bytes("{\"value\": null}")).orElseThrow().isNull());
	}

	@ParameterizedTest
	@ValueSource(strings = { "", " ", "not json", "true", "[1]", "\"value\"", "{}", "{\"Value\": 1}",
			"{\"value\": 1} x", "{\"value\": 1}{}", "{\"value\": 1" })
	void findsNoValueInAnythingElse(String payload) {
		assertTrue(PayloadReader.value(bytes(payload)).isEmpty(), payload);
	}

	@Test
	void survivesDeeplyNestedInput() {
		String nested = "{\"value\": " + "[".repeat(50_000) + "]".repeat(50_000) + "}";

		// Either the parser manages it or it reports nothing; it must not throw.
		PayloadReader.value(bytes(nested));
		PayloadReader.object(nested);
	}
}
