package com.SE.Vibe.Coding_Base.simulation.engine;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import java.util.stream.Stream;

import org.junit.jupiter.api.Test;

/**
 * PLAN.md decides a pure Java engine without Spring, a clock or input and output: its results depend on
 * its inputs only, not on how fast or where it runs. This reads its sources for signs of the contrary.
 */
class EnginePurityTest {

	private static final Path SOURCES = Path.of("src/main/java/com/SE/Vibe/Coding_Base/simulation/engine");

	private static final Pattern FORBIDDEN = Pattern.compile(String.join("|",
			"org\\.springframework", "org\\.slf4j", "javax?\\.annotation",
			// Clocks, time zones and waiting.
			"java\\.time", "currentTimeMillis", "nanoTime", "\\bClock\\b", "\\bThread\\b", "\\.sleep\\(",
			"java\\.util\\.concurrent", "java\\.util\\.Timer",
			// Input, output and the environment.
			"java\\.io", "java\\.nio", "java\\.net", "java\\.sql", "System\\.",
			// Randomness other than the generator handed in.
			"Math\\.random", "new Random\\b", "ThreadLocalRandom", "SecureRandom"));

	@Test
	void theEngineUsesNoFrameworkClockInputOutputOrRandomnessOfItsOwn() throws IOException {
		List<String> found = new ArrayList<>();
		List<Path> files;
		try (Stream<Path> walk = Files.walk(SOURCES)) {
			files = walk.filter(path -> path.toString().endsWith(".java")).toList();
		}
		for (Path file : files) {
			List<String> lines = Files.readAllLines(file);
			for (int i = 0; i < lines.size(); i++) {
				if (FORBIDDEN.matcher(lines.get(i)).find()) {
					found.add(file.getFileName() + ":" + (i + 1) + " " + lines.get(i).trim());
				}
			}
		}

		assertTrue(files.size() >= 8, "only " + files.size() + " source files were read");
		assertEquals(List.of(), found);
	}
}
