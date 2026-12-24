package com.SE.Vibe.Coding_Base.monitoring;

import java.time.Clock;
import java.time.LocalDate;

import org.springframework.stereotype.Component;

/** Recomputes the health score at the events SRS MON-6 names, and at no other time. */
@Component
public class HealthScoreService {

	private final MachineRegistry registry;
	private final GlobalStatsService stats;
	private final Clock clock;

	public HealthScoreService(MachineRegistry registry, GlobalStatsService stats, Clock clock) {
		this.registry = registry;
		this.stats = stats;
		this.clock = clock;
	}

	public void recompute() {
		synchronized (registry.lock()) {
			stats.setHealthScore(HealthScore.of(registry.machines(), LocalDate.now(clock)));
		}
	}
}
