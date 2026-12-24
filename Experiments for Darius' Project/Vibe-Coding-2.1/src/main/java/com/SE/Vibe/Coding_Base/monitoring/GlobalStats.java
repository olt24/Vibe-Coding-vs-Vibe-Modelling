package com.SE.Vibe.Coding_Base.monitoring;

/**
 * The global statistics of the production site. The component names are the JSON field names.
 *
 * @param healthScore            health score from 0 to 100, or -1 when unknown
 * @param totalCo2Emissions      total CO2 emissions in g
 * @param totalEnergyConsumption total energy consumption in kWh
 */
public record GlobalStats(int healthScore, double totalCo2Emissions, double totalEnergyConsumption) {
}
