package com.SE.Vibe.Coding_Base.monitoring;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/stats")
public class GlobalStatsController {

	private final GlobalStatsRepository repository;

	public GlobalStatsController(GlobalStatsRepository repository) {
		this.repository = repository;
	}

	@GetMapping
	public GlobalStats stats() {
		return repository.get();
	}
}
