package com.SE.Vibe.Coding_Base.web;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.twin.LiveTwins;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.SE.Vibe.Coding_Base.twin.TwinSnapshot;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.test.annotation.DirtiesContext;

// The test changes a twin, so its application context must not be reused by other tests.
@DirtiesContext
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT, properties = "ftdt.test.context=twin-api")
class TwinApiTest {

	private static final String INITIAL = """
			[
			 {"machineName":"SortingLine01","state":"IDLE","timestamp":null,"attributes":
			  {"conveyorRunning":false,"colorPresent":null,"ejectedToBranch":null}},
			 {"machineName":"VacuumGripper02","state":"IDLE","timestamp":null,"attributes":
			  {"rotation":0.0,"height":0,"forward":0}},
			 {"machineName":"ConveyorBelt01","state":"IDLE","timestamp":null,"attributes":
			  {"forward":false,"conveyorRunning":false}},
			 {"machineName":"VacuumGripper01","state":"IDLE","timestamp":null,"attributes":
			  {"rotation":0.0,"height":0,"forward":0}},
			 {"machineName":"MultiProcessing01","state":"IDLE","timestamp":null,"attributes":
			  {"turntablePosVacuum":false,"turntablePosBelt":false,"turntablePosSaw":false,"sensOven":false,
			   "ovenLight":false,"compressorOn":false,"gripperPosition":null}},
			 {"machineName":"HighBay01","state":"IDLE","timestamp":null,"attributes":
			  {"cantileverForward":false,"cantileverBackward":false,"cantileverUp":false,"cantileverDown":false,
			   "conveyorForward":false,"conveyorBackward":false,"horizontal":0,"height":0}}
			]
			""";

	@Autowired
	private TestRestTemplate http;

	@Autowired
	private LiveTwins liveTwins;

	@Autowired
	private MessageProcessor processor;

	private final ObjectMapper json = new ObjectMapper();

	@Test
	void returnsTheSixTwinsInProcessOrderAndShowsChanges() throws Exception {
		// Comparing trees covers array order, every field and the exact set of attributes.
		assertEquals(json.readTree(INITIAL), json.readTree(http.getForObject("/api/twins", String.class)));

		Map<String, Object> attributes = new LinkedHashMap<>(
				Machine.SORTING_LINE_01.type().initialAttributes());
		attributes.put("colorPresent", PackageColor.RED);
		liveTwins.replace(Machine.SORTING_LINE_01, new TwinSnapshot("SortingLine01", TwinState.RUNNING,
				Instant.parse("2025-05-12T11:59:14.042698Z"), attributes));

		var first = json.readTree(http.getForObject("/api/twins", String.class)).get(0);
		assertEquals("RUNNING", first.get("state").asText());
		assertEquals("2025-05-12T11:59:14.042698Z", first.get("timestamp").asText());
		assertEquals("RED", first.get("attributes").get("colorPresent").asText());

		// The application's own processor must feed the same twins that the API reads.
		processor.process(
				"PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumSensRotEncoderCounter",
				"{\"value\": 2690}".getBytes(StandardCharsets.UTF_8), Instant.parse("2025-05-12T12:00:00Z"));

		var gripper = json.readTree(http.getForObject("/api/twins", String.class)).get(3);
		assertEquals("VacuumGripper01", gripper.get("machineName").asText());
		assertEquals(343.5294117647059, gripper.get("attributes").get("rotation").asDouble(), 1e-12);
		assertEquals("2025-05-12T12:00:00Z", gripper.get("timestamp").asText());
	}
}
