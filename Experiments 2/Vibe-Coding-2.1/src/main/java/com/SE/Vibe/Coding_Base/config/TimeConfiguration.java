package com.SE.Vibe.Coding_Base.config;

import java.time.Clock;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;

/** "Now" and "today" come from the backend clock, in the host's time zone; tests replace it. */
@Configuration
@EnableScheduling
public class TimeConfiguration {

	@Bean
	Clock clock() {
		return Clock.systemDefaultZone();
	}
}
