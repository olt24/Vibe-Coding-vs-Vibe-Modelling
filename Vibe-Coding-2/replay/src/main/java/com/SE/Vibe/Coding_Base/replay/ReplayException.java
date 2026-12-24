package com.SE.Vibe.Coding_Base.replay;

/** The replay cannot go on without leaving a gap. */
class ReplayException extends Exception {

	private static final long serialVersionUID = 1L;

	ReplayException(String message) {
		super(message);
	}
}
