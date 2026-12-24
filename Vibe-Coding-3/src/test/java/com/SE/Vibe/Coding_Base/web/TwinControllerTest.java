package com.SE.Vibe.Coding_Base.web;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.time.Instant;

import com.SE.Vibe.Coding_Base.twin.ColorPresent;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineState;
import com.SE.Vibe.Coding_Base.twin.Twin;
import com.SE.Vibe.Coding_Base.twin.TwinRegistry;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.test.annotation.DirtiesContext;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
// These tests need untouched twins and change them.
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class TwinControllerTest {

	private static final ObjectMapper JSON = new ObjectMapper();

	@Autowired
	private TestRestTemplate http;

	@Autowired
	private TwinRegistry registry;

	@Test
	void initialResponseHoldsSixIdleTwinsInProcessOrder() throws JsonProcessingException {
		String gripper = "'state':'IDLE','timestamp':null,'attributes':{'rotation':0.0,'height':0,'forward':0}}";
		String expected = "["
				+ "{'machineName':'SortingLine01','state':'IDLE','timestamp':null,'attributes':"
				+ "{'conveyorRunning':false,'colorPresent':null,'ejectedToBranch':null}},"
				+ "{'machineName':'VacuumGripper02'," + gripper + ","
				+ "{'machineName':'ConveyorBelt01','state':'IDLE','timestamp':null,'attributes':"
				+ "{'forward':false,'conveyorRunning':false}},"
				+ "{'machineName':'VacuumGripper01'," + gripper + ","
				+ "{'machineName':'MultiProcessing01','state':'IDLE','timestamp':null,'attributes':"
				+ "{'gripperPosition':null,'turntablePosVacuum':false,'turntablePosBelt':false,"
				+ "'turntablePosSaw':false,'sensOven':false,'ovenLight':false,'compressorOn':false}},"
				+ "{'machineName':'HighBay01','state':'IDLE','timestamp':null,'attributes':"
				+ "{'cantileverForward':false,'cantileverBackward':false,'cantileverUp':false,"
				+ "'cantileverDown':false,'conveyorForward':false,'conveyorBackward':false,"
				+ "'horizontal':0,'height':0}}]";

		assertEquals(JSON.readTree(expected.replace('\'', '"')), requestTwins());
	}

	@Test
	void timestampIsIsoUtcAndEnumerationsAreNames() throws JsonProcessingException {
		registry.put(Twin.initial(Machine.SORTING_LINE_01)
				.withState(MachineState.RUNNING)
				.withTimestamp(Instant.parse("2026-01-02T03:04:05.678Z"))
				.withAttribute("colorPresent", ColorPresent.BLUE));

		JsonNode sortingLine = requestTwins().get(0);

		assertEquals("RUNNING", sortingLine.get("state").textValue());
		assertEquals("2026-01-02T03:04:05.678Z", sortingLine.get("timestamp").textValue());
		assertEquals("BLUE", sortingLine.get("attributes").get("colorPresent").textValue());
	}

	private JsonNode requestTwins() throws JsonProcessingException {
		return JSON.readTree(http.getForObject("/api/twins", String.class));
	}
}
