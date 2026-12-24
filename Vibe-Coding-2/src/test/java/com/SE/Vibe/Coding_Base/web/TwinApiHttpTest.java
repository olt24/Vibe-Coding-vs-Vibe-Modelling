package com.SE.Vibe.Coding_Base.web;

import static org.assertj.core.api.Assertions.assertThat;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.test.annotation.DirtiesContext;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
// Each test needs the twins as they are at start.
@DirtiesContext(classMode = DirtiesContext.ClassMode.BEFORE_EACH_TEST_METHOD)
class TwinApiHttpTest {

	private final ObjectMapper json = new ObjectMapper();

	@Autowired
	private TestRestTemplate http;

	@Autowired
	private MessageProcessor processor;

	@Test
	void returnsTheSixInitialTwinsInProcessOrder() throws JsonProcessingException {
		assertThat(twins()).isEqualTo(json.readTree("""
				[
				 {"machineName": "SortingLine01", "state": "IDLE", "timestamp": null, "attributes":
				  {"conveyorRunning": false, "colorPresent": null, "ejectedToBranch": null}},
				 {"machineName": "VacuumGripper02", "state": "IDLE", "timestamp": null, "attributes":
				  {"rotation": 0.0, "height": 0, "forward": 0}},
				 {"machineName": "ConveyorBelt01", "state": "IDLE", "timestamp": null, "attributes":
				  {"forward": false, "conveyorRunning": false}},
				 {"machineName": "VacuumGripper01", "state": "IDLE", "timestamp": null, "attributes":
				  {"rotation": 0.0, "height": 0, "forward": 0}},
				 {"machineName": "MultiProcessing01", "state": "IDLE", "timestamp": null, "attributes":
				  {"gripperPosition": null, "turntablePosVacuum": false, "turntablePosBelt": false,
				   "turntablePosSaw": false, "sensOven": false, "ovenLight": false, "compressorOn": false}},
				 {"machineName": "HighBay01", "state": "IDLE", "timestamp": null, "attributes":
				  {"cantileverForward": false, "cantileverBackward": false, "cantileverUp": false,
				   "cantileverDown": false, "conveyorForward": false, "conveyorBackward": false,
				   "horizontal": 0, "height": 0}}
				]
				"""));
	}

	@Test
	void keepsTheFieldAndAttributeOrder() throws JsonProcessingException {
		JsonNode multiProcessing = twins().get(4);

		assertThat(names(multiProcessing)).containsExactly("machineName", "state", "timestamp", "attributes");
		assertThat(names(multiProcessing.get("attributes"))).containsExactly("gripperPosition",
				"turntablePosVacuum", "turntablePosBelt", "turntablePosSaw", "sensOven", "ovenLight",
				"compressorOn");
	}

	@Test
	void showsAProcessedMessageWithItsArrivalTimeInUtc() throws JsonProcessingException {
		processor.process("PLC/Island 1/SortingLine/SortingLine01/measurements/internal/command",
				"{\"value\": \"<Color.WHITE: 3>\"}".getBytes(StandardCharsets.UTF_8),
				Instant.parse("2025-05-12T11:59:13.992112Z"));

		JsonNode sortingLine = twins().get(0);

		assertThat(sortingLine.get("timestamp").textValue()).isEqualTo("2025-05-12T11:59:13.992112Z");
		assertThat(sortingLine.get("attributes").get("colorPresent").textValue()).isEqualTo("WHITE");
	}

	private JsonNode twins() throws JsonProcessingException {
		ResponseEntity<String> response = http.getForEntity("/api/twins", String.class);
		assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
		return json.readTree(response.getBody());
	}

	private static List<String> names(JsonNode object) {
		List<String> names = new ArrayList<>();
		object.fieldNames().forEachRemaining(names::add);
		return names;
	}
}
