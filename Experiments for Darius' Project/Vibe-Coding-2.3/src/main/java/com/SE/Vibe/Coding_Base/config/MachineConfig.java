package com.SE.Vibe.Coding_Base.config;

import java.util.List;

/** Content of machines.json: base topic and the machine types in file order. */
public record MachineConfig(String baseTopic, List<MachineTypeConfig> types) {
}
