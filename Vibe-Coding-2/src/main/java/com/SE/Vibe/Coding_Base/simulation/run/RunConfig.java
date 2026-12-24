package com.SE.Vibe.Coding_Base.simulation.run;

import java.util.Random;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
class RunConfig {

	private static final Logger log = LoggerFactory.getLogger(RunConfig.class);

	/**
	 * The one random generator of FT-DT (PLAN.md Decision "Random numbers"): runs
	 * draw package colours from it, and the optimization its candidates. Neither
	 * uses another source.
	 *
	 * @param seed {@code ftdt.random.seed} as text, because an empty value, also of
	 *             the environment variable, means no seed
	 */
	@Bean
	Random random(@Value("${ftdt.random.seed:}") String seed) {
		if (seed.isBlank()) {
			return new Random();
		}
		long value;
		try {
			value = Long.parseLong(seed.trim());
		} catch (NumberFormatException unusable) {
			// Without the value: whatever was put there by mistake stays out of the log.
			throw new IllegalStateException("ftdt.random.seed (FTDT_RANDOM_SEED) must be a whole number from "
					+ Long.MIN_VALUE + " to " + Long.MAX_VALUE + ", or empty");
		}
		log.info("Random draws are seeded with {}", value);
		return new Random(value);
	}

	@Bean
	RunClock runClock() {
		return RunClock.SYSTEM;
	}
}
