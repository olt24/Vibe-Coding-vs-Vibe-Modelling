package com.SE.Vibe.Coding_Base.config;

import org.springframework.boot.diagnostics.AbstractFailureAnalyzer;
import org.springframework.boot.diagnostics.FailureAnalysis;

/** Prints an invalid machine configuration as a readable startup failure. */
public class MachineConfigFailureAnalyzer extends AbstractFailureAnalyzer<MachineConfigException> {

	@Override
	protected FailureAnalysis analyze(Throwable rootFailure, MachineConfigException cause) {
		return new FailureAnalysis(cause.getMessage(),
				"Fix the machine configuration file (property dtps.machines-file, default config/machines.json) and start again.",
				cause);
	}
}
