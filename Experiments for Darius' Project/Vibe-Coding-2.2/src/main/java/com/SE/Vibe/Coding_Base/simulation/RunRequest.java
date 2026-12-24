package com.SE.Vibe.Coding_Base.simulation;

import java.util.List;

/**
 * A validated request to start a run (Table 3.3). {@code machineKeys} is kept exactly as sent (I-10);
 * {@code slotKeys} are the selected slots of a partial run in line order (empty for a full run).
 */
public record RunRequest(String name, int speed, boolean full, String machineKeys, List<String> slotKeys,
		int errorChancePercent, int nonRecoverableErrorChancePercent, int maxRetries, int recoverySec, int red,
		int blue, PackageOrder order, long seed, boolean verbose) {
}
