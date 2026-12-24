package com.SE.Vibe.Coding_Base.config;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.core.env.StandardEnvironment;
import org.springframework.core.env.SystemEnvironmentPropertySource;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.support.ResourcePropertySource;

/** The one random generator and its seed (SIM-11). */
class SimulationConfigTest {

	private final SimulationConfig config = new SimulationConfig();

	private static List<Integer> numbers(Random random) {
		return IntStream.range(0, 20).map(i -> random.nextInt()).boxed().collect(Collectors.toList());
	}

	@ParameterizedTest
	@ValueSource(strings = { "42", " 42 ", "+42" })
	void aWholeNumberIsTheSeed(String seed) {
		assertEquals(numbers(new Random(42)), numbers(config.random(seed)));
	}

	@Test
	void negativeAndTheLargestNumbersAreSeedsToo() {
		for (long seed : new long[] { 0, -7, Long.MAX_VALUE, Long.MIN_VALUE }) {
			assertEquals(numbers(new Random(seed)), numbers(config.random(Long.toString(seed))), "seed " + seed);
		}
	}

	@ParameterizedTest
	@ValueSource(strings = { "", "   " })
	void aBlankSeedGivesAnotherGeneratorEveryTime(String seed) {
		assertNotEquals(numbers(config.random(seed)), numbers(config.random(seed)));
		assertNotEquals(numbers(new Random(0)), numbers(config.random(seed)), "blank is not seed 0");
	}

	@ParameterizedTest
	@ValueSource(strings = { "abc", "1.5", "42abc", "4 2", "0x2A", "9223372036854775808", "${SEED}" })
	void anythingElseStopsTheStartAndNamesTheSetting(String seed) {
		IllegalStateException refused = assertThrows(IllegalStateException.class, () -> config.random(seed));

		assertTrue(refused.getMessage().contains("ftdt.random.seed"), refused.getMessage());
		assertTrue(refused.getMessage().contains("FTDT_RANDOM_SEED"), refused.getMessage());
	}

	@Test
	void theEnvironmentVariableOfThePlanSetsTheKeyAndAnEmptyOneAsComposePassesItMeansUnset() throws IOException {
		for (Map.Entry<String, String> variable : Map.of("42", "42", "", "").entrySet()) {
			StandardEnvironment environment = new StandardEnvironment();
			environment.getPropertySources().addFirst(new SystemEnvironmentPropertySource("systemEnvironment-test",
					Map.of("FTDT_RANDOM_SEED", variable.getKey())));
			environment.getPropertySources()
					.addLast(new ResourcePropertySource(new ClassPathResource("application.properties")));

			assertEquals(variable.getValue(), environment.resolveRequiredPlaceholders("${ftdt.random.seed:}"));
		}
	}

	@Test
	void theDefaultIsNoSeed() throws IOException {
		assertEquals("", new ResourcePropertySource(new ClassPathResource("application.properties"))
				.getProperty("ftdt.random.seed"));
	}
}
