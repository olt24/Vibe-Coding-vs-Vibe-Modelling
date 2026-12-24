package com.SE.Vibe.Coding_Base.monitoring;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/machines")
public class MachineController {

	private final MachineRepository repository;

	public MachineController(MachineRepository repository) {
		this.repository = repository;
	}

	@GetMapping
	public List<MonitoringMachine> machines() {
		return repository.findAllInLineOrder();
	}
}
