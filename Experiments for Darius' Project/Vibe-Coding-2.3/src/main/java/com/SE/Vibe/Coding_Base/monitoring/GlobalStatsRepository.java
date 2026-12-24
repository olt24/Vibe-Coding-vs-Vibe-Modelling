package com.SE.Vibe.Coding_Base.monitoring;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class GlobalStatsRepository {

	private final JdbcTemplate jdbc;

	public GlobalStatsRepository(JdbcTemplate jdbc) {
		this.jdbc = jdbc;
	}

	public GlobalStats find() {
		return jdbc.queryForObject(
				"SELECT health_score, total_co2_emissions, total_energy_consumption "
						+ "FROM global_stats ORDER BY id LIMIT 1",
				(rs, row) -> new GlobalStats(rs.getInt(1), rs.getDouble(2), rs.getDouble(3)));
	}

	/** Writes the single statistics record. */
	public void update(GlobalStats stats) {
		jdbc.update("UPDATE global_stats SET health_score = ?, total_co2_emissions = ?, "
				+ "total_energy_consumption = ? WHERE id = (SELECT MIN(id) FROM global_stats)",
				stats.getHealthScore(), stats.getTotalCo2Emissions(), stats.getTotalEnergyConsumption());
	}
}
