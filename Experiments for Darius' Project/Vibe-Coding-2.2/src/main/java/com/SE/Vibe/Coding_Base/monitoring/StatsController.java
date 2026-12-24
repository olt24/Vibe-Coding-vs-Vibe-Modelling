package com.SE.Vibe.Coding_Base.monitoring;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class StatsController {

	private final GlobalStatsRepository repository;

	public StatsController(GlobalStatsRepository repository) {
		this.repository = repository;
	}

	@GetMapping("/api/stats")
	public GlobalStats stats() {
		return repository.load();
	}
}
