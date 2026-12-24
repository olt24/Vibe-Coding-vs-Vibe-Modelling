package com.SE.Vibe.Coding_Base.monitoring;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

/** Own database (own context) because this test changes the statistics. */
@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:stats-live")
@AutoConfigureMockMvc
class StatsApiLiveTest {

	@Autowired
	MockMvc mvc;
	@Autowired
	MessageProcessor processor;
	@Autowired
	HealthScoreService health;

	@Test
	void apiShowsLiveTotalsAndHealthScore() throws Exception {
		mvc.perform(get("/api/stats")).andExpect(status().isOk())
				.andExpect(jsonPath("$.healthScore").value(-1))
				.andExpect(jsonPath("$.totalCo2Emissions").value(0.0));

		byte[] on = "{\"value\": true}".getBytes(StandardCharsets.UTF_8);
		for (int i = 0; i < 100; i++) {
			processor.process("PLC/Island 1/HighBay/HighBay01/measurements/input/highbayActUp", on);
		}
		mvc.perform(get("/api/stats"))
				.andExpect(jsonPath("$.totalCo2Emissions").value(140.0))
				.andExpect(jsonPath("$.totalEnergyConsumption").value(0.6));

		LocalDate today = LocalDate.now();
		health.applyMaintenanceDates("HighBay01", today.minusDays(10), today.plusDays(10));
		mvc.perform(get("/api/stats")).andExpect(jsonPath("$.healthScore").value(50));
	}
}
