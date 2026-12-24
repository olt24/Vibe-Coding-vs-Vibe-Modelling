package com.SE.Vibe.Coding_Base.config;

import java.util.Random;

import com.SE.Vibe.Coding_Base.simulation.run.RunClock;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** What runs need from outside. */
@Configuration
public class SimulationConfig {

	private static final Logger log = LoggerFactory.getLogger(SimulationConfig.class);

	/**
	 * The one random generator of FT-DT (PLAN.md "Random numbers"): runs draw their package colours from it
	 * and the optimization its candidates. It is safe to share between threads.
	 *
	 * @param seed {@code ftdt.random.seed}: a whole number, which fixes what the generator gives (SIM-11),
	 *        or blank for a random seed. It is read as text because Compose passes an unset variable as an
	 *        empty one.
	 */
	@Bean
	public Random random(@Value("${ftdt.random.seed:}") String seed) {
		if (seed.isBlank()) {
			log.info("Random draws are seeded randomly (ftdt.random.seed is not set)");
			return new Random();
		}
		long value;
		try {
			value = Long.parseLong(seed.trim());
		}
		catch (NumberFormatException e) {
			throw new IllegalStateException("ftdt.random.seed (FTDT_RANDOM_SEED) must be a whole number from "
					+ Long.MIN_VALUE + " to " + Long.MAX_VALUE + ", or empty for a random seed");
		}
		// The seed is no secret, and a result can only be repeated by whoever knows it.
		log.info("Random draws are seeded with ftdt.random.seed {}", value);
		return new Random(value);
	}

	@Bean
	public RunClock runClock() {
		return RunClock.system();
	}
}
