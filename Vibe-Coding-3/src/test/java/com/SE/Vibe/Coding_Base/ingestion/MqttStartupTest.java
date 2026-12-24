package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Duration;

import com.SE.Vibe.Coding_Base.VibeCodingBaseApplication;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.web.client.RestTemplateBuilder;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.http.HttpStatus;

/** The whole application with different MQTT settings; command-line arguments override the test file. */
class MqttStartupTest {

	@Test
	void startsAndServesRequestsWhileTheBrokerIsUnreachable() {
		String closed = "tcp://127.0.0.1:" + FakeBroker.freePort();

		assertTimeoutPreemptively(Duration.ofSeconds(30), () -> {
			try (ConfigurableApplicationContext context = run("true", closed)) {
				String port = context.getEnvironment().getProperty("local.server.port");
				var response = new RestTemplateBuilder().build()
						.getForEntity("http://localhost:" + port + "/api/status", String.class);

				assertTrue(response.getStatusCode() == HttpStatus.OK, response.toString());
				assertTrue(context.getBean(MqttSubscriber.class).isRunning());
				assertFalse(context.getBean(MqttSubscriber.class).isConnected());
			}
		});
	}

	@Test
	void switchedOffMeansNoConnectionAttempt() {
		try (FakeBroker broker = new FakeBroker();
				ConfigurableApplicationContext context = run("false", broker.url())) {
			assertTrue(broker.noConnectWithin(Duration.ofSeconds(3)), "it connected");
			assertFalse(context.getBean(MqttSubscriber.class).isConnected());
		}
	}

	@ParameterizedTest
	@ValueSource(strings = { "", "localhost:1883", "localhost", "http://localhost:1883", "tcp://bad host" })
	void anUnusableUrlStopsTheStartAndNamesTheSetting(String url) {
		Exception failure = assertThrows(Exception.class, () -> run("true", url).close());

		Throwable root = failure;
		StringBuilder messages = new StringBuilder();
		while (root != null) {
			messages.append(root.getMessage()).append('\n');
			root = root.getCause();
		}
		assertTrue(messages.toString().contains("ftdt.mqtt.url"), messages.toString());
	}

	private static ConfigurableApplicationContext run(String enabled, String url) {
		return new SpringApplication(VibeCodingBaseApplication.class)
				.run("--server.port=0", "--ftdt.mqtt.enabled=" + enabled, "--ftdt.mqtt.url=" + url);
	}
}
