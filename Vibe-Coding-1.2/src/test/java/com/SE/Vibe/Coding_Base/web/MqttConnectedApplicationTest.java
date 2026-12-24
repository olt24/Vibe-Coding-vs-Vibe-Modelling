package com.SE.Vibe.Coding_Base.web;

import static com.SE.Vibe.Coding_Base.ingestion.FakeMqttBroker.await;
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.time.Duration;
import java.util.List;

import com.SE.Vibe.Coding_Base.ingestion.FakeMqttBroker;
import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;

/** The whole application, configured only through properties, against the stand-in broker. */
@DirtiesContext // closes the application, which ends its connection to this class's broker
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT)
class MqttConnectedApplicationTest {

	private static final Duration SOON = Duration.ofSeconds(20);
	private static final FakeMqttBroker broker = new FakeMqttBroker();

	@DynamicPropertySource
	static void mqtt(DynamicPropertyRegistry registry) {
		registry.add("ftdt.mqtt.enabled", () -> "true");
		registry.add("ftdt.mqtt.url", broker::url);
		registry.add("ftdt.mqtt.username", () -> "reader");
		registry.add("ftdt.mqtt.password", () -> "s3cret");
	}

	@AfterAll
	static void closeBroker() {
		broker.close();
	}

	@Autowired
	private TestRestTemplate http;

	@Autowired
	private MessageProcessor processor;

	@Test
	void ingestsWithoutAnyClientAndReportsItInTheStatus() throws Exception {
		await("subscribed", SOON, () -> !broker.subscriptions.isEmpty());

		// No UI or API client has made a request when these arrive.
		broker.deliver("PLC/Island 1/PunchingMachine/PunchingMachine01/measurements/internal/isExecuting",
				"{\"value\": true}");
		int last = broker.deliver("PLC/Island 1/SortingLine/SortingLine01/measurements/internal/isExecuting",
				"{\"value\": true}");
		await("acknowledged", SOON, () -> broker.acknowledged.contains(last));
		assertEquals(2, processor.counts().received());

		ObjectMapper json = new ObjectMapper();
		assertEquals(json.readTree(
				"{\"status\":\"UP\",\"mqtt\":{\"connected\":true,\"received\":2,\"applied\":1,\"ignored\":1}}"),
				json.readTree(http.getForObject("/api/status", String.class)));
		JsonNode sortingLine = json.readTree(http.getForObject("/api/twins", String.class)).get(0);
		assertEquals("RUNNING", sortingLine.get("state").asText());

		assertEquals("reader", broker.connects.get(0).username());
		assertEquals("s3cret", broker.connects.get(0).password());
		assertEquals(List.of(), broker.publicationsAndOtherPackets);
	}
}
