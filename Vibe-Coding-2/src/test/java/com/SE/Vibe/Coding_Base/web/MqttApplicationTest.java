package com.SE.Vibe.Coding_Base.web;

import static org.assertj.core.api.Assertions.assertThat;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.function.BooleanSupplier;

import com.SE.Vibe.Coding_Base.ingestion.FakeBroker;
import com.SE.Vibe.Coding_Base.ingestion.MqttSubscriber;
import com.SE.Vibe.Coding_Base.twin.LiveTwinStore;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.context.ApplicationContext;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;

/** The running application with MQTT: without a broker, with one, and switched off. */
class MqttApplicationTest {

	private static final String SORTING_LINE_EXECUTING =
			"PLC/Island 1/SortingLine/SortingLine01/measurements/internal/isExecuting";

	@Nested
	@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = "ftdt.mqtt.enabled=true")
	@DirtiesContext
	class WithoutABroker {

		@DynamicPropertySource
		static void closedPort(DynamicPropertyRegistry registry) {
			registry.add("ftdt.mqtt.url", () -> {
				try {
					return "tcp://127.0.0.1:" + FakeBroker.freePort();
				} catch (IOException failure) {
					throw new UncheckedIOException(failure);
				}
			});
		}

		@Autowired
		private TestRestTemplate http;

		@Test
		void startsAndServesRequests() {
			assertThat(http.getForObject("/api/status", String.class)).isEqualTo(
					"{\"status\":\"UP\",\"mqtt\":{\"connected\":false,\"received\":0,\"applied\":0,\"ignored\":0}}");
			assertThat(http.getForObject("/api/twins", String.class)).contains("SortingLine01", "HighBay01");
		}
	}

	@Nested
	@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = "ftdt.mqtt.enabled=true")
	@DirtiesContext
	class WithABroker {

		private static FakeBroker broker;

		@DynamicPropertySource
		static void fakeBroker(DynamicPropertyRegistry registry) throws IOException {
			broker = new FakeBroker();
			registry.add("ftdt.mqtt.url", broker::url);
		}

		@AfterAll
		static void closeBroker() throws IOException {
			broker.close();
		}

		@Autowired
		private TestRestTemplate http;

		@Autowired
		private LiveTwinStore twins;

		@Test
		void updatesTheTwinsWithoutAnyClientAndReportsTheCounts() throws Exception {
			await("subscription", () -> !broker.subscriptions.isEmpty());

			// No request has reached the application yet: ingestion does not depend on a client.
			broker.publish(SORTING_LINE_EXECUTING, "{\"value\": true}".getBytes(StandardCharsets.UTF_8));
			broker.publish(SORTING_LINE_EXECUTING, "not json".getBytes(StandardCharsets.UTF_8));
			await("both processed", () -> broker.acknowledged.size() == 2);

			assertThat(twins.get(Machine.SORTING_LINE_01).state()).isEqualTo(TwinState.RUNNING);
			assertThat(http.getForObject("/api/status", String.class)).isEqualTo(
					"{\"status\":\"UP\",\"mqtt\":{\"connected\":true,\"received\":2,\"applied\":1,\"ignored\":1}}");
			assertThat(http.getForObject("/api/twins", String.class))
					.contains("\"machineName\":\"SortingLine01\",\"state\":\"RUNNING\"");
			assertThat(broker.receivedPublish()).isFalse();
		}
	}

	@Nested
	@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = "ftdt.mqtt.enabled=false")
	@DirtiesContext
	class SwitchedOff {

		private static FakeBroker broker;

		@DynamicPropertySource
		static void fakeBroker(DynamicPropertyRegistry registry) throws IOException {
			broker = new FakeBroker();
			registry.add("ftdt.mqtt.url", broker::url);
		}

		@AfterAll
		static void closeBroker() throws IOException {
			broker.close();
		}

		@Autowired
		private ApplicationContext context;

		@Test
		void makesNoConnectionAlthoughABrokerIsReachable() throws InterruptedException {
			Thread.sleep(2_500);

			assertThat(context.getBeanNamesForType(MqttSubscriber.class)).isEmpty();
			assertThat(broker.packetTypes).isEmpty();
		}
	}

	private static void await(String what, BooleanSupplier condition) throws InterruptedException {
		Instant deadline = Instant.now().plus(Duration.ofSeconds(15));
		while (!condition.getAsBoolean()) {
			if (Instant.now().isAfter(deadline)) {
				throw new AssertionError("Timed out waiting for: " + what);
			}
			Thread.sleep(20);
		}
	}
}
