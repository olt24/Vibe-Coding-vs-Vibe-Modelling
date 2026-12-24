package com.SE.Vibe.Coding_Base;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.regex.Pattern;
import java.util.stream.Stream;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

/**
 * SIM-11: the simulation and the optimization have no source of randomness but the application's one
 * generator, which they are given.
 */
class OneRandomSourceTest {

	/** Ways to get random values without being given them. */
	private static final Pattern OWN_SOURCE = Pattern.compile("new\\s+(java\\.util\\.)?Random\\b|Math\\.random"
			+ "|ThreadLocalRandom|SecureRandom|SplittableRandom|RandomGenerator|randomUUID"
			+ "|Collections\\.shuffle\\([^,()]*\\)|ints\\(\\)\\.boxed");

	@Test
	void theSimulationAndTheOptimizationUseNoOtherSource() throws IOException {
		Path root = Path.of("src", "main", "java", "com", "SE", "Vibe", "Coding_Base");
		for (String part : new String[] { "simulation", "optimization" }) {
			List<Path> sources;
			try (Stream<Path> paths = Files.walk(root.resolve(part))) {
				sources = paths.filter(file -> file.toString().endsWith(".java")).toList();
			}
			assertTrue(sources.size() > 5, "sources not found in " + part);

			assertEquals(List.of(),
					sources.stream().filter(file -> OWN_SOURCE.matcher(read(file)).find()).toList());
		}
	}

	/** And there is one generator: the only one the application makes outside the MQTT client ID. */
	@Test
	void theApplicationMakesOneGenerator() throws IOException {
		try (Stream<Path> paths = Files.walk(Path.of("src", "main", "java"))) {
			assertEquals(List.of("MqttOptions.java", "RandomConfig.java"),
					paths.filter(file -> file.toString().endsWith(".java"))
							.filter(file -> OWN_SOURCE.matcher(read(file)).find())
							.map(file -> file.getFileName().toString()).sorted().toList());
		}
	}

	@ParameterizedTest
	@ValueSource(strings = { "new Random()", "new java.util.Random(1)", "Math.random()",
			"ThreadLocalRandom.current()", "new SecureRandom()", "new SplittableRandom()", "UUID.randomUUID()",
			"Collections.shuffle(list)" })
	void theCheckFindsOtherSources(String code) {
		assertTrue(OWN_SOURCE.matcher(code).find());
	}

	@ParameterizedTest
	@ValueSource(strings = { "private final Random random;", "random.nextInt(3)", "Collections.shuffle(list, random)",
			"new RandomProperties()" })
	void theCheckAllowsTheGivenGenerator(String code) {
		assertFalse(OWN_SOURCE.matcher(code).find());
	}

	private static String read(Path file) {
		try {
			return Files.readString(file, StandardCharsets.ISO_8859_1);
		}
		catch (IOException ex) {
			throw new UncheckedIOException(ex);
		}
	}
}
