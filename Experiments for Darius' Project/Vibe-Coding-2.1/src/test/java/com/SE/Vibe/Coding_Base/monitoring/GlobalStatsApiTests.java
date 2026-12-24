package com.SE.Vibe.Coding_Base.monitoring;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.Map;
import java.util.Set;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;

@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT)
class GlobalStatsApiTests {

	@Autowired
	private TestRestTemplate rest;

	@Autowired
	private JdbcTemplate jdbc;

	/** The context and its database are shared between tests, so the initial values are restored. */
	@AfterEach
	void restoreInitialValues() {
		store(-1, 0, 0);
	}

	@Test
	void servesInitialValuesWithoutCredentials() {
		assertStats(-1, 0, 0);
	}

	@Test
	void servesStoredValues() {
		store(87, 12.5, 0.75);

		assertStats(87, 12.5, 0.75);
	}

	@Test
	void holdsExactlyOneRecord() {
		assertEquals(1, jdbc.queryForObject("SELECT COUNT(*) FROM global_stats", Integer.class));
	}

	private void store(int healthScore, double co2, double energy) {
		jdbc.update("UPDATE global_stats SET health_score = ?, total_co2_emissions = ?, total_energy_consumption = ?",
				healthScore, co2, energy);
	}

	private void assertStats(int healthScore, double co2, double energy) {
		ResponseEntity<Map> response = rest.getForEntity("/api/stats", Map.class);

		assertEquals(HttpStatus.OK, response.getStatusCode());
		Map<?, ?> body = response.getBody();
		assertEquals(Set.of("healthScore", "totalCo2Emissions", "totalEnergyConsumption"), body.keySet());
		assertEquals(healthScore, ((Number) body.get("healthScore")).intValue());
		assertEquals(co2, ((Number) body.get("totalCo2Emissions")).doubleValue());
		assertEquals(energy, ((Number) body.get("totalEnergyConsumption")).doubleValue());
	}
}
