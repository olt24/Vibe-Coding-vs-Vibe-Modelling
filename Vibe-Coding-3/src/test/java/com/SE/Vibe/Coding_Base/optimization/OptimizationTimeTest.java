package com.SE.Vibe.Coding_Base.optimization;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;
import java.time.Duration;

import com.SE.Vibe.Coding_Base.VibeCodingBaseApplication;
import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import com.SE.Vibe.Coding_Base.persistence.Database;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.boot.SpringApplication;
import org.springframework.context.ConfigurableApplicationContext;

/**
 * PER-4: an optimization request completes within 10 s with 20,000 stored runs. The runs are written to
 * a database file, the database is closed, and only then is the application started on that file. So the
 * request that is measured is the application's first, with nothing of the runs in memory.
 */
class OptimizationTimeTest {

	private static final int STORED_RUNS = 20_000;

	private static final Duration LIMIT = Duration.ofSeconds(10);

	@TempDir
	private Path directory;

	@Test
	void aRequestOverTwentyThousandRunsCompletesWithinTenSeconds() throws Exception {
		String url = "jdbc:h2:file:" + directory.resolve("ftdt").toAbsolutePath().toString().replace('\\', '/')
				+ ";DB_CLOSE_ON_EXIT=FALSE";
		DatabaseProperties properties = new DatabaseProperties();
		properties.setUrl(url);
		try (Database database = new Database(properties)) {
			SyntheticRuns.insert(database, STORED_RUNS, 17);
		}

		// Arguments, which win over every other source of settings.
		try (ConfigurableApplicationContext application = SpringApplication.run(VibeCodingBaseApplication.class,
				"--server.port=0", "--ftdt.mqtt.enabled=false", "--ftdt.db.url=" + url)) {
			String base = "http://localhost:" + application.getEnvironment().getProperty("local.server.port");
			HttpClient http = HttpClient.newHttpClient();
			HttpRequest request = HttpRequest.newBuilder(URI.create(base + "/api/runs/1/optimize"))
					.header("Content-Type", "application/json")
					// Nothing fixed: every candidate differs in every part.
					.POST(HttpRequest.BodyPublishers.ofString("{\"fixG\":false,\"fixedMachines\":[]}"))
					.timeout(Duration.ofMinutes(2))
					.build();

			long started = System.nanoTime();
			HttpResponse<String> response = http.send(request, HttpResponse.BodyHandlers.ofString());
			Duration took = Duration.ofNanos(System.nanoTime() - started);

			System.out.println("PER-4: " + STORED_RUNS + " stored runs, first request " + took.toMillis() + " ms");
			assertEquals(200, response.statusCode(), response.body());
			JsonNode suggestions = new ObjectMapper().readTree(response.body()).get("suggestions");
			assertEquals(3, suggestions.size());
			// Predicted from runs, so the fixture's runs were really read.
			assertTrue(suggestions.get(0).get("predictions").get("packagesPerHour").asDouble() > 0, response.body());
			assertEquals(STORED_RUNS, new ObjectMapper().readTree(http
					.send(HttpRequest.newBuilder(URI.create(base + "/api/runs")).build(),
							HttpResponse.BodyHandlers.ofString())
					.body()).get("total").asInt());
			assertTrue(took.compareTo(LIMIT) <= 0, "the request took " + took.toMillis() + " ms");
		}
	}
}
