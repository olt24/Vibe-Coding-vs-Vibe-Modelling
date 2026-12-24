package com.SE.Vibe.Coding_Base.web;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Path;
import java.time.Duration;
import java.util.List;
import java.util.Locale;

import com.SE.Vibe.Coding_Base.VibeCodingBaseApplication;
import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import com.SE.Vibe.Coding_Base.fixtures.SyntheticRunFixture;
import com.SE.Vibe.Coding_Base.persistence.Database;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.context.ConfigurableApplicationContext;

/** PER-4: a request for suggestions completes within 10 s with 20,000 stored runs. */
@Timeout(300)
class OptimizationTimeTest {

	private static final int RUNS = 20_000;

	@TempDir
	Path directory;

	@Test
	void aRequestWith20000StoredRunsCompletesWithin10Seconds() throws Exception {
		String url = "jdbc:h2:file:" + directory.resolve("runs").toAbsolutePath().toString().replace('\\', '/')
				+ ";DB_CLOSE_ON_EXIT=FALSE";
		long id;
		try (Database database = new Database(new DatabaseProperties(url, "sa", ""))) {
			List<Long> ids = SyntheticRunFixture.insert(database, RUNS, 20);
			id = ids.get(ids.size() / 2);
		}
		// Started on the filled database, so that nothing of it is in memory when the first request comes.
		try (ConfigurableApplicationContext application = new SpringApplicationBuilder(VibeCodingBaseApplication.class)
				.run("--server.port=0", "--ftdt.mqtt.enabled=false", "--ftdt.db.url=" + url)) {
			String port = application.getEnvironment().getProperty("local.server.port");
			HttpRequest request = HttpRequest
					.newBuilder(URI.create("http://localhost:" + port + "/api/runs/" + id + "/optimize"))
					.header("Content-Type", "application/json")
					.timeout(Duration.ofSeconds(60))
					.POST(HttpRequest.BodyPublishers.ofString("{\"fixG\":false,\"fixedMachines\":[]}"))
					.build();
			HttpClient client = HttpClient.newHttpClient();
			assertEquals(RUNS, new ObjectMapper().readTree(client.send(HttpRequest
					.newBuilder(URI.create("http://localhost:" + port + "/api/runs?size=1")).build(),
					HttpResponse.BodyHandlers.ofString()).body()).get("total").asInt());

			for (String which : List.of("first", "second")) {
				long begin = System.nanoTime();
				HttpResponse<String> answer = client.send(request, HttpResponse.BodyHandlers.ofString());
				double seconds = (System.nanoTime() - begin) / 1e9;

				System.out.printf(Locale.ROOT, "PER4 %s request with %d stored runs: %.2f s%n", which, RUNS, seconds);
				assertEquals(200, answer.statusCode(), answer.body());
				assertEquals(3, new ObjectMapper().readTree(answer.body()).get("suggestions").size());
				assertTrue(seconds <= 10, which + " request: " + seconds + " s");
			}
		}
	}
}
