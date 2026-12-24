package com.SE.Vibe.Coding_Base.config;

import java.util.Random;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * The one random generator of the application (PLAN.md Decision "Random numbers", SRS SIM-11): the
 * simulation draws the colours of packages from it, and the optimization its candidates. With
 * {@code ftdt.random.seed} ({@code FTDT_RANDOM_SEED}) set, the same operations one after the other draw
 * the same numbers, for testing.
 */
@Configuration(proxyBeanMethods = false)
@EnableConfigurationProperties(RandomProperties.class)
public class RandomConfig {

	@Bean
	Random random(RandomProperties properties) {
		return properties.getSeed() == null ? new Random() : new Random(properties.getSeed());
	}
}
