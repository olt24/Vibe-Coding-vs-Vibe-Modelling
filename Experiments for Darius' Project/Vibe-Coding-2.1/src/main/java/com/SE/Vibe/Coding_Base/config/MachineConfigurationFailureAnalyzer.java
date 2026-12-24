package com.SE.Vibe.Coding_Base.config;

import org.springframework.boot.diagnostics.AbstractFailureAnalyzer;
import org.springframework.boot.diagnostics.FailureAnalysis;

/** Reports a bad machine configuration as a short startup failure instead of a stack trace. */
public class MachineConfigurationFailureAnalyzer extends AbstractFailureAnalyzer<MachineConfigurationException> {

	@Override
	protected FailureAnalysis analyze(Throwable rootFailure, MachineConfigurationException cause) {
		return new FailureAnalysis(cause.getMessage(),
				"Correct the file, or name another one with the property dtps.machines-file.", cause);
	}
}
