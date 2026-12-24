package com.SE.Vibe.Coding_Base;

import static com.SE.Vibe.Coding_Base.ingestion.FakeBroker.await;
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;

import com.SE.Vibe.Coding_Base.ingestion.FakeBroker;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineState;
import com.SE.Vibe.Coding_Base.twin.TwinRegistry;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;

/** From the broker to the API, with the whole application. */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
// The context holds a connection to this class's broker.
@DirtiesContext
class MqttEndToEndTest {

	private static final String TOPIC =
			"PLC/Island 1/SortingLine/SortingLine01/measurements/internal/isExecuting";

	private static final FakeBroker BROKER = new FakeBroker();

	@Autowired
	private TwinRegistry registry;

	@Autowired
	private TestRestTemplate http;

	@DynamicPropertySource
	static void broker(DynamicPropertyRegistry properties) {
		properties.add("ftdt.mqtt.enabled", () -> true);
		properties.add("ftdt.mqtt.url", BROKER::url);
	}

	@AfterAll
	static void closeBroker() {
		BROKER.close();
	}

	@Test
	void ingestsWithoutAnyClientAndReportsItInStatusAndTwins() {
		// Ingestion starts with the backend: no HTTP request has been made yet (ING-9).
		BROKER.awaitSubscribe();
		BROKER.deliver(TOPIC, "{\"value\": true}".getBytes(StandardCharsets.UTF_8));
		BROKER.deliver(TOPIC, "not json".getBytes(StandardCharsets.UTF_8));
		await("the twin", () -> registry.get(Machine.SORTING_LINE_01).state() == MachineState.RUNNING);
		await("both messages", () -> status().get("mqtt").get("received").asLong() == 2);

		JsonNode mqtt = status().get("mqtt");
		assertEquals(true, mqtt.get("connected").asBoolean());
		assertEquals(1, mqtt.get("applied").asLong());
		assertEquals(1, mqtt.get("ignored").asLong());
		assertEquals("RUNNING", json("/api/twins").get(0).get("state").asText());

		BROKER.stop();
		await("the lost connection in the status", () -> !status().get("mqtt").get("connected").asBoolean());
		BROKER.start();
		await("the reconnect in the status", () -> status().get("mqtt").get("connected").asBoolean());
	}

	private JsonNode status() {
		return json("/api/status");
	}

	private JsonNode json(String path) {
		try {
			return new ObjectMapper().readTree(http.getForObject(path, String.class));
		}
		catch (JsonProcessingException ex) {
			throw new UncheckedIOException(ex);
		}
	}
}
