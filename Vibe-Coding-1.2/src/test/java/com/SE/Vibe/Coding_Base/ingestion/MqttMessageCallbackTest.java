package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.io.IOException;
import java.lang.reflect.Proxy;
import java.nio.charset.StandardCharsets;
import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Stream;

import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.MethodSource;
import org.slf4j.Logger;

class MqttMessageCallbackTest {

	private static final Instant NOW = Instant.parse("2026-01-02T03:04:05.678Z");
	private static final Clock CLOCK = Clock.fixed(NOW, ZoneOffset.UTC);

	private final RecordingLog log = new RecordingLog();

	@Test
	void passesTopicPayloadAndArrivalTimeOn() {
		List<String> seen = new ArrayList<>();
		MqttMessageCallback callback = callback((topic, payload, arrival) -> seen
				.add(topic + "|" + new String(payload, StandardCharsets.UTF_8) + "|" + arrival));

		callback.messageArrived("PLC/a", message("{\"value\": 1}"));

		assertEquals(List.of("PLC/a|{\"value\": 1}|" + NOW), seen);
	}

	static Stream<Throwable> failures() {
		return Stream.of(new IllegalStateException("runtime"), new OutOfMemoryError("simulated"),
				new StackOverflowError("simulated"), new AssertionError("error"), new IOException("checked"));
	}

	@ParameterizedTest
	@MethodSource("failures")
	void noFailureInProcessingLeavesTheCallback(Throwable failure) {
		MqttMessageCallback callback = callback((topic, payload, arrival) -> sneakyThrow(failure));

		assertDoesNotThrow(() -> callback.messageArrived("PLC/a", message("x")));
		assertEquals(1, log.warnings.size());
	}

	@Test
	void evenAFailingLogDoesNotLetAnythingOut() {
		Logger broken = (Logger) Proxy.newProxyInstance(Logger.class.getClassLoader(),
				new Class<?>[] { Logger.class }, (proxy, method, arguments) -> {
					throw new OutOfMemoryError("logging failed");
				});
		Runnable failing = () -> {
			throw new IllegalStateException();
		};
		MqttMessageCallback callback = new MqttMessageCallback((topic, payload, arrival) -> {
			throw new IllegalStateException();
		}, failing, CLOCK, broken);

		assertDoesNotThrow(() -> callback.messageArrived("PLC/a", message("x")));
		assertDoesNotThrow(() -> callback.connectComplete(true, "tcp://x:1"));
		assertDoesNotThrow(() -> callback.connectionLost(new IOException()));
	}

	@Test
	void runsTheConnectionSetupAfterEveryConnection() {
		List<String> setups = new ArrayList<>();
		MqttMessageCallback callback = new MqttMessageCallback((topic, payload, arrival) -> {
		}, () -> setups.add("subscribe"), CLOCK, log.logger);

		callback.connectComplete(false, "tcp://x:1");
		callback.connectionLost(new IOException("gone"));
		callback.connectComplete(true, "tcp://x:1");

		assertEquals(List.of("subscribe", "subscribe"), setups);
	}

	private MqttMessageCallback callback(MqttMessageCallback.MessageHandler handler) {
		Runnable nothing = () -> {
		};
		return new MqttMessageCallback(handler, nothing, CLOCK, log.logger);
	}

	private static MqttMessage message(String payload) {
		return new MqttMessage(payload.getBytes(StandardCharsets.UTF_8));
	}

	@SuppressWarnings("unchecked")
	private static <T extends Throwable> void sneakyThrow(Throwable failure) throws T {
		throw (T) failure;
	}
}
