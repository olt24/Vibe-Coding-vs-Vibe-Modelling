package com.SE.Vibe.Coding_Base;

import static org.assertj.core.api.Assertions.assertThat;

import java.io.IOException;
import java.io.UncheckedIOException;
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
 * CON-3: FT-DT only reads from the production line. No main source may use an
 * API that publishes an MQTT message or sets a will, which the broker would
 * publish for the client.
 */
class NoPublishTest {

	private static final Path MAIN_SOURCES = Path.of("src", "main");

	private static final Pattern FORBIDDEN = Pattern.compile(
			// A call or declaration of a method named publish; publishEvent is another name.
			"\\bpublish\\s*\\("
					// A method reference such as client::publish.
					+ "|::\\s*publish\\b"
					+ "|\\bsetWill\\b"
					// Paho's other ways to send a message.
					+ "|\\bMqttTopic\\b|\\bMqttPublish\\b");

	@Test
	void noMainSourceUsesAPublishOrWillApi() {
		List<Path> sources = files(MAIN_SOURCES);

		// Guards against a scan that passes because it looked at nothing.
		assertThat(sources).anyMatch(file -> file.endsWith("MqttSubscriber.java"));
		assertThat(sources.stream().flatMap(file -> violations(file).stream()))
				.as("uses of a publish or will API")
				.isEmpty();
	}

	@ParameterizedTest
	@ValueSource(strings = { "client.publish(topic, payload, 1, false);", "client.publish (\"a\", message)",
			"		.publish(topic, message);", "BiConsumer<String, MqttMessage> send = client::publish;",
			"options.setWill(\"topic\", bytes, 1, false);", "MqttTopic topic = client.getTopic(\"a\");",
			"comms.sendNoWait(new MqttPublish(topic, message), token);" })
	void recognisesAForbiddenUse(String line) {
		assertThat(FORBIDDEN.matcher(line).find()).isTrue();
	}

	@ParameterizedTest
	@ValueSource(strings = { "// FT-DT never publishes and sets no will.", "events.publishEvent(event);",
			"client.subscribe(\"PLC/#\", 1);", "void published() {}" })
	void allowsOtherCode(String line) {
		assertThat(FORBIDDEN.matcher(line).find()).isFalse();
	}

	private static List<Path> files(Path root) {
		try (Stream<Path> paths = Files.walk(root)) {
			return paths.filter(Files::isRegularFile).toList();
		} catch (IOException failure) {
			throw new UncheckedIOException(failure);
		}
	}

	private static List<String> violations(Path file) {
		try {
			// ISO-8859-1 reads any file; the forbidden names are plain ASCII.
			List<String> lines = Files.readAllLines(file, StandardCharsets.ISO_8859_1);
			List<String> found = new ArrayList<>();
			for (int i = 0; i < lines.size(); i++) {
				if (FORBIDDEN.matcher(lines.get(i)).find()) {
					found.add(file + ":" + (i + 1) + ": " + lines.get(i).strip());
				}
			}
			return found;
		} catch (IOException failure) {
			throw new UncheckedIOException(failure);
		}
	}
}
