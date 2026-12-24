package com.SE.Vibe.Coding_Base.config;

import org.springframework.boot.diagnostics.AbstractFailureAnalyzer;
import org.springframework.boot.diagnostics.FailureAnalysis;

/** Prints a short, readable message instead of a stack trace when the machine file is bad. */
public class MachineConfigFailureAnalyzer extends AbstractFailureAnalyzer<MachineConfigException> {

	@Override
	protected FailureAnalysis analyze(Throwable rootFailure, MachineConfigException cause) {
		return new FailureAnalysis(
				"The machine configuration file " + cause.getFile() + " cannot be used: " + cause.getProblem(),
				"Fix the file, or point the property dtps.machines-file at a valid one.", cause);
	}
}
