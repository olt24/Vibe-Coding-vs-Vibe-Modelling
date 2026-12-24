package com.SE.Vibe.Coding_Base.config;

import java.util.List;

/** Content of the machine configuration file (ING-2, Table 3.2). */
public record MachineConfig(String baseTopic, List<TypeConfig> types) {

	/** One machine type with its invented factors and its instances (topic suffixes below the base topic). */
	public record TypeConfig(String type, double co2PerEvent, double electricityKwhPerEvent, List<String> instances) {
	}
}
