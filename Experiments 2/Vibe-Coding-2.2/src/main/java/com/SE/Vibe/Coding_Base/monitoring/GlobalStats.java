package com.SE.Vibe.Coding_Base.monitoring;

/** Global statistics of the production line (single row). JSON names follow SRS Table 5.1. */
public class GlobalStats {

	private final int healthScore;
	private final double totalCo2Emissions;
	private final double totalEnergyConsumption;

	public GlobalStats(int healthScore, double totalCo2Emissions, double totalEnergyConsumption) {
		this.healthScore = healthScore;
		this.totalCo2Emissions = totalCo2Emissions;
		this.totalEnergyConsumption = totalEnergyConsumption;
	}

	public int getHealthScore() {
		return healthScore;
	}

	public double getTotalCo2Emissions() {
		return totalCo2Emissions;
	}

	public double getTotalEnergyConsumption() {
		return totalEnergyConsumption;
	}
}
