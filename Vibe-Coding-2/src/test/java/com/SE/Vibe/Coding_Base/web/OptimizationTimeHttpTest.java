package com.SE.Vibe.Coding_Base.web;

import static org.assertj.core.api.Assertions.assertThat;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.time.Duration;

import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import com.SE.Vibe.Coding_Base.persistence.SyntheticRuns;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;

/** PER-4: suggestions with 20,000 stored runs, from a database in a file as in use. */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT,
		properties = "ftdt.test.context=optimization-time")
// The database closes with the context, so that its directory can be removed.
@DirtiesContext
class OptimizationTimeHttpTest {

	private static final Logger log = LoggerFactory.getLogger(OptimizationTimeHttpTest.class);

	private static final int RUNS = 20_000;

	/** Removed after the context, and with it the database, has closed. */
	@TempDir
	static Path directory;

	@LocalServerPort
	private int port;

	@Autowired
	private DatabaseProperties database;

	private final HttpClient client = HttpClient.newHttpClient();
	private final ObjectMapper json = new ObjectMapper();

	@DynamicPropertySource
	static void databaseInAFile(DynamicPropertyRegistry registry) {
		registry.add("ftdt.db.url", () -> "jdbc:h2:file:" + directory.toAbsolutePath().toString().replace('\\', '/') + "/ftdt"
				+ ";DB_CLOSE_ON_EXIT=FALSE");
	}

	private HttpResponse<String> send(String method, String path, String body) throws Exception {
		HttpRequest request = HttpRequest.newBuilder(URI.create("http://localhost:" + port + path))
				.method(method, body == null ? HttpRequest.BodyPublishers.noBody()
						: HttpRequest.BodyPublishers.ofString(body))
				.header("Content-Type", "application/json")
				.timeout(Duration.ofSeconds(60))
				.build();
		return client.send(request, HttpResponse.BodyHandlers.ofString());
	}

	@Test
	void answersARequestWith20000StoredRunsWithin10Seconds() throws Exception {
		try (Connection connection = DriverManager.getConnection(database.getUrl(), database.getUsername(),
				database.getPassword())) {
			SyntheticRuns.insert(connection, RUNS, 17);
		}
		JsonNode stored = json.readTree(send("GET", "/api/runs?size=1", null).body());
		assertThat(stored.get("total").longValue()).isEqualTo(RUNS);
		long id = stored.get("runs").get(0).get("id").longValue();
		// The synthetic runs are complete ones, which the application reads like its own.
		JsonNode run = json.readTree(send("GET", "/api/runs/" + id, null).body());
		assertThat(run.get("state").textValue()).isEqualTo("ENDED");
		assertThat(run.get("results").get("machines")).hasSize(6);

		long begun = System.nanoTime();
		// Nothing fixed: all seven values of every candidate vary.
		HttpResponse<String> response =
				send("POST", "/api/runs/" + id + "/optimize", "{\"fixG\":false,\"fixedMachines\":[]}");
		Duration taken = Duration.ofNanos(System.nanoTime() - begun);

		log.info("Suggestions from {} stored runs took {} ms", RUNS, taken.toMillis());
		assertThat(response.statusCode()).isEqualTo(200);
		JsonNode suggestions = json.readTree(response.body()).get("suggestions");
		assertThat(suggestions).hasSize(3);
		suggestions.forEach(
				suggestion -> assertThat(suggestion.get("predictions").get("energyPerHourWh").doubleValue())
						.isPositive());
		assertThat(taken).isLessThan(Duration.ofSeconds(10));
	}
}
