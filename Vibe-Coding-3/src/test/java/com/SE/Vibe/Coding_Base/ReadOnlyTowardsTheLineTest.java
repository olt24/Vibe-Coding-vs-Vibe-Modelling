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

/** CON-3: FT-DT never publishes and sets no last-will message. */
class ReadOnlyTowardsTheLineTest {

	/**
	 * A call or method reference of {@code publish}, the will setter, and the Paho types whose only
	 * purpose here would be publishing. Spring's {@code publishEvent} does not match.
	 */
	private static final Pattern FORBIDDEN = Pattern.compile(
			"\\bpublish\\s*\\(|::\\s*publish\\b|\\bsetWill\\b|\\bMqttTopic\\b|\\bMqttPublish\\b");

	/** String and character literals are matched too, so that "//" inside them starts no comment. */
	private static final Pattern COMMENT_OR_LITERAL = Pattern.compile(
			"(\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*')|//[^\\n]*|/\\*(?s:.*?)\\*/");

	@Test
	void theBackendSourcesUseNoPublishOrWillApi() throws IOException {
		List<Path> files;
		try (Stream<Path> paths = Files.walk(Path.of("src", "main"))) {
			files = paths.filter(Files::isRegularFile).toList();
		}
		assertTrue(files.stream().anyMatch(file -> file.endsWith("MessageProcessor.java")), "sources not found");

		List<String> violations = new ArrayList<>();
		for (Path file : files) {
			// ISO-8859-1 reads any file; the forbidden names are plain ASCII.
			String code = withoutComments(Files.readString(file, StandardCharsets.ISO_8859_1));
			FORBIDDEN.matcher(code).results().forEach(match -> violations.add(file + ": " + match.group()));
		}

		assertEquals(List.of(), violations);
	}

	@ParameterizedTest
	@ValueSource(strings = {
			"client.publish(topic, message);", "client . publish (\"a\", bytes, 1, false);",
			"client\n\t.publish(\"a\", m);", "queue.forEach(client::publish);",
			"options.setWill(\"a\", bytes, 1, true);", "MqttTopic topic = client.getTopic(\"a\");",
			"new MqttPublish(\"a\", message);", "String url = \"tcp://x\"; client.publish(url, m);" })
	void theCheckFindsForbiddenUses(String code) {
		assertTrue(FORBIDDEN.matcher(withoutComments(code)).find(), code);
	}

	@ParameterizedTest
	@ValueSource(strings = {
			"events.publishEvent(event);", "// client.publish(topic, message);",
			"/* never call\n client.publish(topic, message) */", "/** No {@code setWill}. */",
			"int published = 0;", "options.getWillDestination();" })
	void theCheckAllowsOtherCode(String code) {
		assertFalse(FORBIDDEN.matcher(withoutComments(code)).find(), code);
	}

	private static String withoutComments(String code) {
		return COMMENT_OR_LITERAL.matcher(code)
				.replaceAll(match -> match.group(1) == null ? " " : java.util.regex.Matcher.quoteReplacement(match.group(1)));
	}
}
