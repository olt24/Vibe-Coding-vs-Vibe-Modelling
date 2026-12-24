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
 * SIM-11: simulation and optimization draw from the one shared generator only.
 * Their sources may create no generator and call no other source; the bean that
 * creates the shared one is the single exception. A running test could not show
 * that a source is not used, so the sources are read.
 */
class RandomSourcesTest {

	private static final Path SOURCES = Path.of("src", "main", "java", "com", "SE", "Vibe", "Coding_Base");

	private static final String BEAN = "RunConfig.java";

	private static final Pattern OTHER_SOURCE = Pattern.compile(
			// A generator of its own, also with its package named.
			"\\bnew\\s+(java\\.\\w+\\.)?(Random|SplittableRandom|SecureRandom)\\b"
					+ "|\\b(Random|SplittableRandom|SecureRandom)::new\\b"
					+ "|\\bMath\\s*\\.\\s*random\\b"
					+ "|\\b(ThreadLocalRandom|RandomGenerator|SplittableRandom|SecureRandom|randomUUID)\\b"
					// Without a generator as its second argument, it uses one of its own.
					+ "|\\bshuffle\\s*\\([^,()]*\\)");

	@Test
	void onlyTheSharedGeneratorIsUsedInSimulationAndOptimization() {
		List<Path> sources = Stream.of("simulation", "optimization")
				.flatMap(name -> files(SOURCES.resolve(name)).stream())
				.toList();

		// Guards against a scan that passes because it looked at nothing.
		assertThat(sources).anyMatch(file -> file.endsWith("SimulationEngine.java"))
				.anyMatch(file -> file.endsWith("Optimizer.java"))
				.anyMatch(file -> file.endsWith(BEAN));
		assertThat(sources.stream()
				.filter(file -> !file.endsWith(BEAN))
				.flatMap(file -> violations(file).stream()))
				.as("random sources other than the shared generator")
				.isEmpty();
		// The bean creates the one generator, seeded or not.
		assertThat(sources.stream().filter(file -> file.endsWith(BEAN)).flatMap(file -> violations(file).stream()))
				.hasSize(2)
				.allMatch(line -> line.contains("return new Random("));
	}

	@ParameterizedTest
	@ValueSource(strings = { "Random random = new Random();", "new java.util.Random(7)",
			"int n = ThreadLocalRandom.current().nextInt(3);", "double d = Math.random();",
			"new SplittableRandom()", "SecureRandom secure;", "RandomGenerator.getDefault()",
			"UUID.randomUUID()", "Collections.shuffle(colours);", "Supplier<Random> each = Random::new;" })
	void recognisesAnotherSource(String line) {
		assertThat(OTHER_SOURCE.matcher(line).find()).isTrue();
	}

	@ParameterizedTest
	@ValueSource(strings = { "private final Random random;", "random.nextInt(colours.length)",
			"Collections.shuffle(colours, random);", "import java.util.Random;" })
	void allowsTheSharedGenerator(String line) {
		assertThat(OTHER_SOURCE.matcher(line).find()).isFalse();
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
			// ISO-8859-1 reads any file; the names looked for are plain ASCII.
			List<String> lines = Files.readAllLines(file, StandardCharsets.ISO_8859_1);
			List<String> found = new ArrayList<>();
			for (int i = 0; i < lines.size(); i++) {
				if (OTHER_SOURCE.matcher(lines.get(i)).find()) {
					found.add(file + ":" + (i + 1) + ": " + lines.get(i).strip());
				}
			}
			return found;
		} catch (IOException failure) {
			throw new UncheckedIOException(failure);
		}
	}
}
