package com.SE.Vibe.Coding_Base;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import java.util.stream.Stream;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

/**
 * CON-3: FT-DT only reads from the line. Fails if anything under {@code src/main} publishes an MQTT
 * message or sets a last-will message, which the broker would publish for the client.
 */
class NoPublishTest {

	private static final List<Pattern> FORBIDDEN = List.of(
			// client.publish(...), topic.publish(...) and method references to them
			Pattern.compile("\\bpublish\\s*\\("),
			Pattern.compile("::\\s*publish\\b"),
			// MqttConnectOptions.setWill(...)
			Pattern.compile("\\bsetWill\\b"),
			// The publish packet itself
			Pattern.compile("\\bMqttPublish\\b"),
			// MqttClient.getTopic(name) returns an object that can publish.
			Pattern.compile("\\bgetTopic\\s*\\("));

	@Test
	void productionSourcesUseNoPublishOrWillApi() throws IOException {
		List<Path> files;
		try (Stream<Path> tree = Files.walk(Path.of("src", "main"))) {
			files = tree.filter(Files::isRegularFile).toList();
		}
		assertTrue(files.stream().anyMatch(file -> file.endsWith("MqttIngestion.java")),
				"the scan must see the MQTT sources");

		List<String> violations = new ArrayList<>();
		for (Path file : files) {
			// ISO-8859-1 reads any file without failing, and the patterns are plain ASCII.
			String content = Files.readString(file, StandardCharsets.ISO_8859_1);
			if (usesForbiddenApi(content)) {
				violations.add(file.toString());
			}
		}
		assertEquals(List.of(), violations);
	}

	@ParameterizedTest
	@ValueSource(strings = {
			"client.publish(topic, message);",
			"client.publish (\n topic, payload, 1, false);",
			"publish(\"PLC/x\", bytes);",
			"Consumer<MqttMessage> send = topic::publish;",
			"options.setWill(\"PLC/x\", bytes, 1, true);",
			"consumer(options::setWill);",
			"new MqttPublish(topic, message);",
			"client.getTopic(\"PLC/x\")"
	})
	void thePatternsDetectEachForbiddenApi(String sample) {
		assertTrue(usesForbiddenApi(sample), sample);
	}

	@ParameterizedTest
	@ValueSource(strings = {
			"connected.subscribe(TOPIC_FILTER, QOS, null, listener);",
			"// FT-DT never publishes to the line.",
			"events.publishEvent(event);",
			"String topic = message.topic();"
	})
	void thePatternsAllowHarmlessCode(String sample) {
		assertFalse(usesForbiddenApi(sample), sample);
	}

	private static boolean usesForbiddenApi(String content) {
		return FORBIDDEN.stream().anyMatch(pattern -> pattern.matcher(content).find());
	}
}
