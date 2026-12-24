package com.SE.Vibe.Coding_Base.monitoring;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;

/** MAI-1: another configuration file changes factors and instances without code. */
@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:customconfigtest;DB_CLOSE_DELAY=-1")
@AutoConfigureMockMvc
class CustomConfigTest {

	static Path file;

	@DynamicPropertySource
	static void config(DynamicPropertyRegistry registry) throws IOException {
		file = Files.createTempFile("machines", ".json");
		file.toFile().deleteOnExit();
		Files.writeString(file, """
				{ "baseTopic": "PLC/Island 9/",
				  "types": [
				    { "type": "VacuumGripper", "co2PerEvent": 9.5, "electricityKwhPerEvent": 0.5,
				      "instances": ["VacuumGripper/VacuumGripper03", "VacuumGripper/VacuumGripper01"] },
				    { "type": "HighBay", "co2PerEvent": 3, "electricityKwhPerEvent": 0.25,
				      "instances": ["HighBay/HighBay01"] } ] }
				""");
		registry.add("dtps.machines-file", () -> file.toString());
	}

	@Autowired
	MockMvc mvc;

	@Test
	void changedFactorsAndExtraMachineIdsAreServed() throws Exception {
		mvc.perform(get("/api/machines"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.length()").value(3))
				// known IDs first in line order, then other IDs in registration order
				.andExpect(jsonPath("$[0].machineId").value("VacuumGripper01"))
				.andExpect(jsonPath("$[0].co2PerEvent").value(9.5))
				.andExpect(jsonPath("$[0].mqttTopic").value("PLC/Island 9/VacuumGripper/VacuumGripper01"))
				.andExpect(jsonPath("$[1].machineId").value("HighBay01"))
				.andExpect(jsonPath("$[1].lineIndex").value(5))
				.andExpect(jsonPath("$[2].machineId").value("VacuumGripper03"))
				.andExpect(jsonPath("$[2].lineIndex").value(6))
				.andExpect(jsonPath("$[2].displayName").value("VacuumGripper #3"));
	}
}
