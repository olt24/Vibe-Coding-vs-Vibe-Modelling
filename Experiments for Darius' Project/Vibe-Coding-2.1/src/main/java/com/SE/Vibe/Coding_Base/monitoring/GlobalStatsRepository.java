package com.SE.Vibe.Coding_Base.monitoring;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

/** Access to the single row of the table {@code global_stats}. */
@Repository
public class GlobalStatsRepository {

	private final JdbcTemplate jdbc;

	public GlobalStatsRepository(JdbcTemplate jdbc) {
		this.jdbc = jdbc;
	}

	public GlobalStats get() {
		return jdbc.queryForObject(
				"SELECT health_score, total_co2_emissions, total_energy_consumption FROM global_stats",
				(row, rowNumber) -> new GlobalStats(
						row.getInt("health_score"),
						row.getDouble("total_co2_emissions"),
						row.getDouble("total_energy_consumption")));
	}

	public void update(GlobalStats stats) {
		jdbc.update("UPDATE global_stats SET health_score = ?, total_co2_emissions = ?, total_energy_consumption = ?",
				stats.healthScore(), stats.totalCo2Emissions(), stats.totalEnergyConsumption());
	}
}
