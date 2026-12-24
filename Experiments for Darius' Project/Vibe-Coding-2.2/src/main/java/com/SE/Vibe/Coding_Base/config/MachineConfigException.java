package com.SE.Vibe.Coding_Base.config;

/** The machine configuration file is missing or invalid; startup must stop. */
public class MachineConfigException extends RuntimeException {

	public MachineConfigException(String message) {
		super(message);
	}

	public MachineConfigException(String message, Throwable cause) {
		super(message, cause);
	}
}
