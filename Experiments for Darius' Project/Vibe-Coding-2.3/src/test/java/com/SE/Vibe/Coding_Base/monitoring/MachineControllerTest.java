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
class MachineControllerTest {

	@Autowired
	private MockMvc mvc;

	@Test
	void listsSixMachinesInLineOrder() throws Exception {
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
				.andExpect(jsonPath("$[0].registrationIndex").value(3))
				.andExpect(jsonPath("$[4].displayName").value("MultiProcessingwithOven #1"))
				.andExpect(jsonPath("$[4].mqttTopic").value("PLC/Island 1/MultiProcessing/MultiProcessing01"))
				.andExpect(jsonPath("$[4].co2PerEvent").value(2.2))
				.andExpect(jsonPath("$[4].electricityKwhPerEvent").value(0.015))
				.andExpect(jsonPath("$[0].state").value("STOPPED"))
				.andExpect(jsonPath("$[0].lastMaintenance").value("Never"))
				.andExpect(jsonPath("$[0].maintenanceDue").value("Unknown"))
				.andExpect(jsonPath("$[0].id").isNumber())
				.andExpect(jsonPath("$[0].temperature").isNumber())
				.andExpect(jsonPath("$[0].rpm").isNumber());
	}

	@Test
	void typeAttributesAreServed() throws Exception {
		mvc.perform(get("/api/machines"))
				.andExpect(jsonPath("$[0].conveyorRunning").value(false))
				.andExpect(jsonPath("$[0].compressorRunning").value(false))
				.andExpect(jsonPath("$[0].actRedEjector").value(false))
				.andExpect(jsonPath("$[1].rotation").value(0.0))
				.andExpect(jsonPath("$[1].height").value(0))
				.andExpect(jsonPath("$[1].forward").value(0))
				.andExpect(jsonPath("$[1].valve").value(false))
				.andExpect(jsonPath("$[2].forward").value(false))
				.andExpect(jsonPath("$[4].ovenLight").value(false))
				.andExpect(jsonPath("$[5].actCantileverBackward").value(false));
	}
}
