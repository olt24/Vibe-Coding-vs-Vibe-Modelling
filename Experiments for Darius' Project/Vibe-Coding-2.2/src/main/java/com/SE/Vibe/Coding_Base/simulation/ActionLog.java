package com.SE.Vibe.Coding_Base.simulation;

/** Receives the log lines of a slot (without timestamps; the run service adds them). */
@FunctionalInterface
public interface ActionLog {

	ActionLog NONE = text -> { };

	void add(String text);
}
