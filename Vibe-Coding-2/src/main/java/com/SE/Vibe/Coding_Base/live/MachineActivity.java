package com.SE.Vibe.Coding_Base.live;

import java.util.List;

/**
 * @param runId   the run whose simulated twin was sampled, or null for the live twin
 * @param samples whether the machine was RUNNING, one sample per second, oldest first
 */
public record MachineActivity(String machineName, Long runId, List<Boolean> samples) {
}
