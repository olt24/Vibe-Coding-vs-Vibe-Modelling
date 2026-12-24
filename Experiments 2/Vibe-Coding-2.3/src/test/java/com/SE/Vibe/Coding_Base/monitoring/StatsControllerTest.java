package com.SE.Vibe.Coding_Base.monitoring;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class StatsControllerTest {

	@Autowired
	private MockMvc mvc;

	@Test
	void statsAreInitialAndNeedNoCredentials() throws Exception {
		mvc.perform(get("/api/stats"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.healthScore").value(-1))
				.andExpect(jsonPath("$.totalCo2Emissions").value(0.0))
				.andExpect(jsonPath("$.totalEnergyConsumption").value(0.0));
	}
}
