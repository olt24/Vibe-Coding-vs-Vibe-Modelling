package com.SE.Vibe.Coding_Base.replay;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.PrintStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.time.Duration;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CopyOnWriteArrayList;

import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

/** Settings, exit codes and what is published. Replaying to a broker is checked with a real one. */
class ReplayMainTest {

	private record Result(int exitCode, String output) {
	}

	@Test
	void hasDefaults() {
		Settings settings = Settings.from(Map.of("REPLAY_REPETITIONS", " "));

		assertEquals("tcp://localhost:1883", settings.brokerUrl());
		assertEquals(Path.of("material/simple_process.csv"), settings.file());
		assertEquals(1_000_000, settings.repetitions());
	}

	@Test
	void readsTheEnvironment() {
		Settings settings = Settings.from(Map.of("REPLAY_BROKER_URL", "tcp://mosquitto:1883",
				"REPLAY_FILE", "/data/m1.csv", "REPLAY_REPETITIONS", "1"));

		assertEquals(new Settings("tcp://mosquitto:1883", Path.of("/data/m1.csv"), 1), settings);
	}

	@ParameterizedTest
	@ValueSource(strings = { "0", "-1", "1.5", "many", "9999999999" })
	void rejectsRepetitionsThatAreNoPositiveWholeNumber(String repetitions) {
		Map<String, String> environment = Map.of("REPLAY_REPETITIONS", repetitions);

		assertTrue(assertThrows(IllegalArgumentException.class, () -> Settings.from(environment))
				.getMessage().contains("REPLAY_REPETITIONS"));
		assertEquals(2, run(environment).exitCode());
	}

	@Test
	void exitsWithAMessageForAMissingRecording() {
		Result result = run(Map.of("REPLAY_FILE", "no/such/file.csv"));

		assertEquals(2, result.exitCode());
		assertTrue(result.output().contains("REPLAY_FILE cannot be read"), result.output());
	}

	@Test
	void exitsForAnUnusableBrokerUrlWithoutRepeatingIt() {
		Result result = run(Map.of("REPLAY_FILE", RecordingTest.M1.toString(),
				"REPLAY_BROKER_URL", "mqtt://user:s3cret@localhost:1883"));

		assertEquals(2, result.exitCode());
		assertTrue(result.output().contains("REPLAY_BROKER_URL"), result.output());
		assertFalse(result.output().contains("s3cret"), result.output());
	}

	@Test
	void publishesWithQos1WithoutRetainFlagAndSetsNoWill() {
		byte[] payload = "{\"value\": 1}".getBytes(StandardCharsets.UTF_8);

		MqttMessage message = MqttPublisher.message(payload);

		assertArrayEquals(payload, message.getPayload());
		assertEquals(1, message.getQos());
		assertFalse(message.isRetained());
		assertEquals(MqttConnectOptions.MQTT_VERSION_3_1_1, MqttPublisher.options().getMqttVersion());
		assertTrue(MqttPublisher.options().isCleanSession());
		assertNull(MqttPublisher.options().getWillMessage());
	}

	/** Paho alone would wait for ever; the replay must get its turn to try again. */
	@Test
	void givesUpAnAttemptThatTheBrokerNeverAnswers() throws Exception {
		List<Socket> accepted = new CopyOnWriteArrayList<>();
		try (ServerSocket silent = new ServerSocket(0, 10, InetAddress.getLoopbackAddress())) {
			Thread broker = new Thread(() -> {
				try {
					while (true) {
						accepted.add(silent.accept());
					}
				} catch (IOException closed) {
					// The test has ended.
				}
			});
			broker.setDaemon(true);
			broker.start();
			String url = "tcp://127.0.0.1:" + silent.getLocalPort();

			assertTimeoutPreemptively(Duration.ofSeconds(30),
					() -> assertThrows(MqttException.class, () -> MqttPublisher.connect(url)));

			assertEquals(1, accepted.size());
			assertNoMqttThreadStays();
		} finally {
			for (Socket socket : accepted) {
				socket.close();
			}
		}
	}

	private static void assertNoMqttThreadStays() throws InterruptedException {
		List<String> left = List.of();
		for (int i = 0; i < 100; i++) {
			left = Thread.getAllStackTraces().keySet().stream().map(Thread::getName)
					.filter(name -> name.startsWith("MQTT ")).toList();
			if (left.isEmpty()) {
				return;
			}
			Thread.sleep(100);
		}
		assertEquals(List.of(), left);
	}

	private static Result run(Map<String, String> environment) {
		PrintStream original = System.out;
		ByteArrayOutputStream output = new ByteArrayOutputStream();
		System.setOut(new PrintStream(output, true, StandardCharsets.UTF_8));
		try {
			int exitCode = assertTimeoutPreemptively(Duration.ofSeconds(30), () -> ReplayMain.run(environment));
			return new Result(exitCode, output.toString(StandardCharsets.UTF_8));
		} finally {
			System.setOut(original);
		}
	}
}
