package com.SE.Vibe.Coding_Base.monitoring;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class GlobalStatsRepository {

	private static final long ROW_ID = 1L;

	private final JdbcTemplate jdbc;

	public GlobalStatsRepository(JdbcTemplate jdbc) {
		this.jdbc = jdbc;
	}

	public GlobalStats load() {
		return jdbc.queryForObject(
				"SELECT health_score, total_co2_emissions, total_energy_consumption FROM global_stats WHERE id = ?",
				(rs, n) -> new GlobalStats(rs.getInt(1), rs.getDouble(2), rs.getDouble(3)), ROW_ID);
	}

	public void update(GlobalStats stats) {
		jdbc.update("UPDATE global_stats SET health_score = ?, total_co2_emissions = ?, total_energy_consumption = ? WHERE id = ?",
				stats.getHealthScore(), stats.getTotalCo2Emissions(), stats.getTotalEnergyConsumption(), ROW_ID);
	}
}
