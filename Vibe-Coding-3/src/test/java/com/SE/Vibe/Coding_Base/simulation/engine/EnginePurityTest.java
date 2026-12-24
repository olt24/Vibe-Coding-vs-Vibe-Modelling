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

/** The engine is plain Java: no Spring, no clock, no I/O, no threads (PLAN.md "Simulation algorithm"). */
class EnginePurityTest {

	private static final Path SOURCES =
			Path.of("src/main/java/com/SE/Vibe/Coding_Base/simulation/engine");

	/** What may be imported: plain collections and functions, the engine itself and two enums. */
	private static final Pattern ALLOWED_IMPORT = Pattern.compile("import (static )?("
			+ "java\\.util\\.(function\\.)?[A-Z]\\w*"
			+ "|com\\.SE\\.Vibe\\.Coding_Base\\.simulation\\.engine\\..*"
			+ "|com\\.SE\\.Vibe\\.Coding_Base\\.twin\\.(Machine|MachineState)(\\.\\w+)?);");

	/** Things in java.util or java.lang, or written in full, that reach for time or the outside. */
	private static final Pattern FORBIDDEN = Pattern.compile("\\b(java\\.(time|io|nio|net|sql)\\.|System\\.|Thread\\b"
			+ "|java\\.util\\.concurrent|Timer\\b|Calendar\\b|new Date\\b|new Random\\b|Math\\.random|synchronized\\b"
			+ "|org\\.)");

	@Test
	void theEngineReachesNeitherSpringNorAClockNorIo() throws IOException {
		List<String> offences = new ArrayList<>();
		List<Path> files;
		try (Stream<Path> listing = Files.list(SOURCES)) {
			files = listing.sorted().toList();
		}
		for (Path file : files) {
			for (String line : Files.readAllLines(file)) {
				String text = line.strip();
				boolean comment = text.startsWith("*") || text.startsWith("/*") || text.startsWith("//");
				if (text.startsWith("import ") && !ALLOWED_IMPORT.matcher(text).matches()
						|| !comment && FORBIDDEN.matcher(text).find()) {
					offences.add(file.getFileName() + ": " + text);
				}
			}
		}

		assertTrue(files.size() > 5, "the sources were not found");
		assertEquals(List.of(), offences);
	}
}
