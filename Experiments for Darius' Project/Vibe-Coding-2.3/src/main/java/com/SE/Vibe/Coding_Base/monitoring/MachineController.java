package com.SE.Vibe.Coding_Base.monitoring;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MachineController {

	private final MachineRegistry registry;

	public MachineController(MachineRegistry registry) {
		this.registry = registry;
	}

	@GetMapping("/api/machines")
	public List<MonitoringMachine> machines() {
		return registry.findAllInLineOrder();
	}
}
