package com.SE.Vibe.Coding_Base;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Locale;
import java.util.stream.Stream;

import org.junit.jupiter.api.Test;

/** ING-7: replayed messages are like the line's. The backend has no replay mode, topic or code. */
class BackendKnowsNoReplayTest {

	@Test
	void theBackendSourcesDoNotMentionTheReplay() throws IOException {
		List<Path> files;
		try (Stream<Path> paths = Files.walk(Path.of("src", "main"))) {
			files = paths.filter(Files::isRegularFile).toList();
		}
		assertTrue(files.stream().anyMatch(file -> file.endsWith("MqttSubscriber.java")), "sources not found");

		List<Path> mentioning = files.stream().filter(BackendKnowsNoReplayTest::mentionsReplay).toList();

		assertEquals(List.of(), mentioning);
	}

	@Test
	void theBackendDoesNotContainTheReplayProgram() {
		assertThrows(ClassNotFoundException.class,
				() -> Class.forName("com.SE.Vibe.Coding_Base.replay.ReplayMain"));
	}

	private static boolean mentionsReplay(Path file) {
		try {
			return Files.readString(file, StandardCharsets.ISO_8859_1).toLowerCase(Locale.ROOT).contains("replay");
		}
		catch (IOException ex) {
			throw new java.io.UncheckedIOException(ex);
		}
	}
}
