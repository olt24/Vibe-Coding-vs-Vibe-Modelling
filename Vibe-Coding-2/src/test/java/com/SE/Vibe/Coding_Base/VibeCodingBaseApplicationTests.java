package com.SE.Vibe.Coding_Base;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.Random;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.ApplicationContext;
import org.springframework.core.env.Environment;

@SpringBootTest
class VibeCodingBaseApplicationTests {

	@Autowired
	private Environment environment;

	@Test
	void contextLoads() {
	}

	@Autowired
	private ApplicationContext context;

	/** SIM-11: there is one generator for all that draws. */
	@Test
	void hasOneRandomGenerator() {
		assertThat(context.getBeansOfType(Random.class)).hasSize(1);
	}

	/** MAI-1: Spring's "Starting" line would put the operating system's user name and a home directory into the log. */
	@Test
	void doesNotLogSpringsStartupInformation() {
		assertThat(environment.getProperty("spring.main.log-startup-info", Boolean.class)).isFalse();
	}

}
