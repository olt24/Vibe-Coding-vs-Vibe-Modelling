package com.SE.Vibe.Coding_Base.simulation;

/** A run request that breaks SIM-1 or I-9; the message names the problem. */
public class InvalidRequestException extends RuntimeException {

	public InvalidRequestException(String message) {
		super(message);
	}
}
