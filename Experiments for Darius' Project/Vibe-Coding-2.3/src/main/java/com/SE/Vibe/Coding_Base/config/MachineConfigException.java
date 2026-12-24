package com.SE.Vibe.Coding_Base.config;

/** The machine configuration file is missing or invalid. */
public class MachineConfigException extends RuntimeException {

	private final String file;
	private final String problem;

	public MachineConfigException(String file, String problem) {
		super("Machine configuration " + file + ": " + problem);
		this.file = file;
		this.problem = problem;
	}

	public String getFile() {
		return file;
	}

	public String getProblem() {
		return problem;
	}
}
