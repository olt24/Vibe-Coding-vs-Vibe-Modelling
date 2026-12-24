package com.SE.Vibe.Coding_Base.config;

import java.util.List;

/** One machine type of the configuration file with its invented factors. */
public record MachineTypeConfig(String type, double co2PerEvent, double electricityKwhPerEvent,
		List<String> instances) {
}
