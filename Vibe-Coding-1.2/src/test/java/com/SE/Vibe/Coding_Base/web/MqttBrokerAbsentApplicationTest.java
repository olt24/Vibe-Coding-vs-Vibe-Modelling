package com.SE.Vibe.Coding_Base.web;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.SE.Vibe.Coding_Base.ingestion.FakeMqttBroker;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;

/** MQTT switched on, but nothing listens at the configured address. */
@DirtiesContext
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT)
class MqttBrokerAbsentApplicationTest {

	@DynamicPropertySource
	static void mqtt(DynamicPropertyRegistry registry) {
		registry.add("ftdt.mqtt.enabled", () -> "true");
		int closedPort = FakeMqttBroker.freePort();
		registry.add("ftdt.mqtt.url", () -> "tcp://127.0.0.1:" + closedPort);
	}

	@Autowired
	private TestRestTemplate http;

	@Test
	void startsServesRequestsAndReportsNoConnection() {
		assertEquals("{\"status\":\"UP\",\"mqtt\":{\"connected\":false,\"received\":0,\"applied\":0,\"ignored\":0}}",
				http.getForObject("/api/status", String.class));
		assertEquals(HttpStatus.OK, http.getForEntity("/api/twins", String.class).getStatusCode());
		assertEquals(HttpStatus.OK, http.getForEntity("/", String.class).getStatusCode());
	}
}
