package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.regex.Pattern;
import java.util.stream.Stream;
import org.junit.jupiter.api.Test;

/** CON-3, I-7: the backend never publishes MQTT messages; only test code and the separate replay project do. */
class NoPublishingInProductTest {

	private static final Pattern PUBLISH_CALL = Pattern.compile("\\bpublish\\s*\\(");

	@Test
	void theBackendSourceHasNoMqttPublishCall() throws IOException {
		Path root = Path.of("src/main/java");
		try (Stream<Path> files = Files.walk(root)) {
			List<Path> java = files.filter(p -> p.toString().endsWith(".java")).toList();
			assertTrue(java.size() > 50, "the source was found");
			for (Path file : java) {
				String source = Files.readString(file);
				assertEquals(false, PUBLISH_CALL.matcher(source).find(), file + " calls publish(");
				assertEquals(false, source.contains("setRetained"), file + " sets a retain flag");
			}
		}
	}

	@Test
	void theBackendOnlySubscribes() throws IOException {
		String connector = Files.readString(Path.of("src/main/java/com/SE/Vibe/Coding_Base/ingestion/PahoConnector.java"));
		assertTrue(connector.contains(".subscribe("));
		assertEquals(false, connector.contains(".publish"));
	}
}
