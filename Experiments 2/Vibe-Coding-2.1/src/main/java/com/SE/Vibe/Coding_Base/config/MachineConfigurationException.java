package com.SE.Vibe.Coding_Base.config;

/** The machine configuration file is missing or invalid; the backend cannot start. */
public class MachineConfigurationException extends RuntimeException {

	private static final long serialVersionUID = 1L;

	MachineConfigurationException(String message, Throwable cause) {
		super(message, cause);
	}
}
