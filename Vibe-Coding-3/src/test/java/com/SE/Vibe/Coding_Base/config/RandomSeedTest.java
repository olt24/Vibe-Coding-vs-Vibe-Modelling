package com.SE.Vibe.Coding_Base.config;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.Set;
import java.util.stream.IntStream;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;
import org.springframework.core.env.StandardEnvironment;
import org.springframework.core.env.SystemEnvironmentPropertySource;

/** SIM-11: the seed of the application's generator comes from configuration. */
class RandomSeedTest {

	private final ApplicationContextRunner application = new ApplicationContextRunner()
			.withUserConfiguration(RandomConfig.class);

	/** The first numbers of the generator that the context holds. */
	private static List<Long> draws(ApplicationContextRunner configured) {
		Long[] drawn = new Long[8];
		configured.run(context -> {
			Random random = context.getBean(Random.class);
			for (int i = 0; i < drawn.length; i++) {
				drawn[i] = random.nextLong();
			}
		});
		return List.of(drawn);
	}

	private static List<Long> seeded(long seed) {
		Random random = new Random(seed);
		return IntStream.range(0, 8).mapToObj(i -> random.nextLong()).toList();
	}

	/** An environment variable, as the operating system gives it to the application. */
	private ApplicationContextRunner withVariable(String value) {
		return application.withInitializer(context -> context.getEnvironment().getPropertySources().replace(
				StandardEnvironment.SYSTEM_ENVIRONMENT_PROPERTY_SOURCE_NAME, new SystemEnvironmentPropertySource(
						StandardEnvironment.SYSTEM_ENVIRONMENT_PROPERTY_SOURCE_NAME,
						Map.of("FTDT_RANDOM_SEED", value))));
	}

	@ParameterizedTest
	@ValueSource(longs = { 0, 42, -7, 9_223_372_036_854_775_807L })
	void aConfiguredSeedSeedsTheGenerator(long seed) {
		assertEquals(seeded(seed), draws(application.withPropertyValues("ftdt.random.seed=" + seed)));
	}

	@Test
	void theEnvironmentVariableSetsTheSeed() {
		assertEquals(seeded(1234), draws(withVariable("1234")));
	}

	/** Unset, empty and an empty variable, as Compose passes it, all mean a random seed. */
	@Test
	void withoutASeedEveryApplicationDrawsDifferently() {
		Set<List<Long>> seen = new HashSet<>();
		for (ApplicationContextRunner one : List.of(application, application,
				application.withPropertyValues("ftdt.random.seed="), withVariable(""), withVariable(""))) {
			seen.add(draws(one));
		}

		assertEquals(5, seen.size());
		assertTrue(!seen.contains(seeded(0)));
		assertNotEquals(seeded(0), draws(withVariable("")));
	}

	@Test
	void aSeedThatIsNoWholeNumberStopsTheStart() {
		application.withPropertyValues("ftdt.random.seed=often").run(context -> {
			assertTrue(context.getStartupFailure() != null);
			Throwable cause = context.getStartupFailure();
			StringBuilder messages = new StringBuilder();
			for (; cause != null; cause = cause.getCause()) {
				messages.append(cause.getMessage()).append('\n');
			}
			assertTrue(messages.toString().contains("ftdt.random"), messages.toString());
		});
	}
}
