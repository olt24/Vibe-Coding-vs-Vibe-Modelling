package com.SE.Vibe.Coding_Base.monitoring;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MachinesController {

	private final MonitoringMachineRepository repository;

	public MachinesController(MonitoringMachineRepository repository) {
		this.repository = repository;
	}

	/** The machines in line order, read from the database. */
	@GetMapping("/api/machines")
	public List<MonitoringMachine> machines() {
		return repository.findAllInLineOrder();
	}
}
