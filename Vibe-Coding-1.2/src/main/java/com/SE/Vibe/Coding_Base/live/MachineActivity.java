package com.SE.Vibe.Coding_Base.live;

import java.util.List;

/**
 * Recent activity of one machine: one sample per second of whether it was RUNNING.
 *
 * @param running the samples of the live twin, oldest first
 * @param simulated the samples of the simulated twin in the active run, or null if there are none
 */
public record MachineActivity(String machineName, List<Boolean> running, Simulated simulated) {

	/**
	 * @param runId the run the samples belong to
	 * @param running the samples, oldest first
	 */
	public record Simulated(long runId, List<Boolean> running) {
	}
}
