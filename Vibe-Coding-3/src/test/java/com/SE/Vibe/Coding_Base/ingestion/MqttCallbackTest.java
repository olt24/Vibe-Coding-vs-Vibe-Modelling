package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;

import java.nio.charset.StandardCharsets;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.stream.Stream;

import com.SE.Vibe.Coding_Base.config.MqttProperties;

import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.MethodSource;

/** The method the MQTT client calls for each message; no broker is involved. */
class MqttCallbackTest {

	private static final Instant NOW = Instant.parse("2026-03-04T05:06:07.008Z");

	private final MessageProcessor processor = mock(MessageProcessor.class);
	private final MqttSubscriber subscriber = new MqttSubscriber(new MqttProperties(), processor,
			Clock.fixed(NOW, ZoneOffset.UTC), Duration.ofMillis(100));

	@Test
	void passesTopicPayloadAndArrivalTimeToTheProcessor() throws Exception {
		byte[] payload = "{\"value\": true}".getBytes(StandardCharsets.UTF_8);

		subscriber.callback().messageArrived("PLC/a/b", new MqttMessage(payload));

		verify(processor).process("PLC/a/b", payload, NOW);
	}

	static Stream<Throwable> failures() {
		return Stream.of(new RuntimeException("boom"), new IllegalStateException(), new AssertionError(),
				new StackOverflowError(), new OutOfMemoryError("simulated"), new NoClassDefFoundError("x"));
	}

	@ParameterizedTest
	@MethodSource("failures")
	void nothingThrownByProcessingLeavesTheCallback(Throwable failure) {
		doThrow(failure).when(processor).process(any(), any(), any());

		assertDoesNotThrow(() -> subscriber.callback().messageArrived("PLC/a", new MqttMessage(new byte[0])));

		verify(processor).process(any(), any(), any());
	}
}
