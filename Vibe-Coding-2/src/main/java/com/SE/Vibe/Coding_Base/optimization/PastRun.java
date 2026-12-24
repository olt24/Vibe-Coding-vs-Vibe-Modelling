package com.SE.Vibe.Coding_Base.optimization;

import java.math.BigDecimal;
import java.util.List;

/**
 * What predictions need of a stored run.
 *
 * @param vector          g and the six multipliers in tenths, in the order of SRS OPT-3
 * @param packagesPerHour generated packages per hour of the configured duration
 * @param energyPerHourWh total energy per hour of the configured duration
 */
public record PastRun(long id, int[] vector, double packagesPerHour, double energyPerHourWh) {

	/**
	 * @param vector          g and the six multipliers, in the order of SRS OPT-3
	 * @param generated       the generated packages, or null for a run without results
	 * @param totalEnergyWh   or null for a run without results
	 * @param durationMinutes T as configured, also for a run that was stopped early
	 */
	public static PastRun of(long id, List<BigDecimal> vector, Long generated, Double totalEnergyWh,
			int durationMinutes) {
		// What a run without results lacks counts as 0 (PLAN.md I-14).
		long packages = generated == null ? 0 : generated;
		double energy = totalEnergyWh == null ? 0 : totalEnergyWh;
		// Per T in hours; multiplied by 60 first, as the stored real throughput is.
		return new PastRun(id, Tenths.of(vector), packages * 60.0 / durationMinutes, energy * 60.0 / durationMinutes);
	}
}
