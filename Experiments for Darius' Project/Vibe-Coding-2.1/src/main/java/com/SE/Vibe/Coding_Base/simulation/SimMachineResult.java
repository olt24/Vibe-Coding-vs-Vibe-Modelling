package com.SE.Vibe.Coding_Base.simulation;

/** The results of a slot that started (SRS Table 4.3). */
public record SimMachineResult(Long simMachineResultId, String machineName, int processedPackagesCount,
		int errorCount, long downtimeMs, long simulatedDurationMs, long realDurationMs, long duration,
		long consumption, double throughput) {
}
