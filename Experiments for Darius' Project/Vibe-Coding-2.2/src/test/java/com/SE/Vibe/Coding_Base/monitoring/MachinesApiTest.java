package com.SE.Vibe.Coding_Base.monitoring;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:apitest;DB_CLOSE_DELAY=-1")
@AutoConfigureMockMvc
class MachinesApiTest {

	@Autowired
	MockMvc mvc;

	@Test
	void machinesAreServedInLineOrder() throws Exception {
		mvc.perform(get("/api/machines"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.length()").value(6))
				.andExpect(jsonPath("$[0].machineId").value("SortingLine01"))
				.andExpect(jsonPath("$[1].machineId").value("VacuumGripper01"))
				.andExpect(jsonPath("$[2].machineId").value("ConveyorBelt01"))
				.andExpect(jsonPath("$[3].machineId").value("VacuumGripper02"))
				.andExpect(jsonPath("$[4].machineId").value("MultiProcessing01"))
				.andExpect(jsonPath("$[5].machineId").value("HighBay01"))
				.andExpect(jsonPath("$[0].lineIndex").value(0))
				.andExpect(jsonPath("$[5].lineIndex").value(5))
				.andExpect(jsonPath("$[0].registrationIndex").value(3))
				.andExpect(jsonPath("$[5].registrationIndex").value(1));
	}

	@Test
	void machineJsonUsesTheAttributeNamesOfTheSrs() throws Exception {
		mvc.perform(get("/api/machines"))
				.andExpect(jsonPath("$[1].name").value("VacuumGripper"))
				.andExpect(jsonPath("$[1].displayName").value("VacuumGripper #1"))
				.andExpect(jsonPath("$[1].mqttTopic").value("PLC/Island 1/VacuumGripper/VacuumGripper01"))
				.andExpect(jsonPath("$[1].state").value("STOPPED"))
				.andExpect(jsonPath("$[1].lastMaintenance").value("Never"))
				.andExpect(jsonPath("$[1].maintenanceDue").value("Unknown"))
				.andExpect(jsonPath("$[1].co2PerEvent").value(1.2))
				.andExpect(jsonPath("$[1].electricityKwhPerEvent").value(0.0012))
				.andExpect(jsonPath("$[1].forward").value(0))
				.andExpect(jsonPath("$[1].rotation").value(0.0))
				.andExpect(jsonPath("$[2].forward").value(false))
				.andExpect(jsonPath("$[2].conveyorRunning").value(false))
				.andExpect(jsonPath("$[4].displayName").value("MultiProcessingwithOven #1"))
				.andExpect(jsonPath("$[0].compressorRunning").value(false))
				.andExpect(jsonPath("$[5].actCantileverForward").value(false));
	}
}
