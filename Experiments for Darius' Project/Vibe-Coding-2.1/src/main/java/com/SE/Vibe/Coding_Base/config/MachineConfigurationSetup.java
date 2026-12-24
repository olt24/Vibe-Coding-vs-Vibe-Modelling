package com.SE.Vibe.Coding_Base.config;

import java.nio.file.Path;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/** Loads the machine configuration named by {@code dtps.machines-file}, relative to the working directory. */
@Configuration
public class MachineConfigurationSetup {

	@Bean
	MachineConfiguration machineConfiguration(@Value("${dtps.machines-file:config/machines.json}") String file) {
		return new MachineConfigurationLoader().load(Path.of(file));
	}
}
