package com.SE.Vibe.Coding_Base;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.run.StoredRuns;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.context.ConfigurableApplicationContext;

/** SIM-11: with the same seed, two fresh applications give the same results over the same operations. */
@Timeout(180)
class SeededRunsTest {

	private final HttpClient http = HttpClient.newHttpClient();
	private final ObjectMapper json = new ObjectMapper();

	/** What the operations gave: the colours of each run's packages, in order, and each answer. */
	private record Outcome(List<String> colours, List<String> suggestions) {
	}

	@Test
	void theSameSeedGivesTheSameColoursAndSuggestionsAndAnotherSeedOthers() throws Exception {
		Outcome first = operate("42");
		Outcome second = operate("42");
		Outcome another = operate("43");

		assertEquals(3, first.colours().size());
		assertEquals(3, first.suggestions().size());
		assertEquals(first.colours(), second.colours());
		assertEquals(first.suggestions(), second.suggestions());
		for (int run = 0; run < 3; run++) {
			assertTrue(first.colours().get(run).split(",").length >= 10, first.colours().get(run));
			assertNotEquals(first.colours().get(run), another.colours().get(run), "run " + run);
		}
		for (int request = 0; request < 3; request++) {
			assertNotEquals(first.suggestions().get(request), another.suggestions().get(request));
		}
		// One generator goes on from run to run: the runs have not each their own, starting alike.
		assertNotEquals(first.colours().get(0), first.colours().get(1));
	}

	@Test
	void withoutASeedTwoApplicationsDiffer() throws Exception {
		assertNotEquals(operate(""), operate(""));
	}

	/**
	 * Runs and requests in turn, each run to its end at T and no request while one goes on: the conditions
	 * under which results can be repeated. Equal runs, so that only the generator can make them differ.
	 */
	private Outcome operate(String seed) throws Exception {
		try (ConfigurableApplicationContext application = new SpringApplicationBuilder(VibeCodingBaseApplication.class)
				.run("--server.port=0", "--ftdt.mqtt.enabled=false", "--ftdt.random.seed=" + seed,
						"--ftdt.db.url=jdbc:h2:mem:seeded-" + System.nanoTime())) {
			String base = "http://localhost:" + application.getEnvironment().getProperty("local.server.port");
			List<String> colours = new ArrayList<>();
			List<String> suggestions = new ArrayList<>();
			for (String request : List.of("{\"fixG\":false,\"fixedMachines\":[]}",
					"{\"fixG\":true,\"fixedMachines\":[]}", "{\"fixG\":false,\"fixedMachines\":[\"HighBay01\"]}")) {
				long id = json.readTree(post(base + "/api/simulation/start", StoredRuns.json(15, 500, "1.0")))
						.get("runId").asLong();
				waitUntilNoRunIsActive(base);
				colours.add(colours(application.getBean(Database.class), id));
				JsonNode answer = json.readTree(post(base + "/api/runs/" + id + "/optimize", request));
				suggestions.add(answer.toString());
			}
			return new Outcome(colours, suggestions);
		}
	}

	private static String colours(Database database, long runId) throws Exception {
		try (Connection connection = database.connection();
				PreparedStatement query = connection
						.prepareStatement("SELECT colour FROM run_package WHERE run_id = ? ORDER BY package_id")) {
			query.setLong(1, runId);
			try (ResultSet row = query.executeQuery()) {
				List<String> colours = new ArrayList<>();
				while (row.next()) {
					colours.add(row.getString(1));
				}
				return String.join(",", colours);
			}
		}
	}

	private void waitUntilNoRunIsActive(String base) throws Exception {
		long deadline = System.nanoTime() + Duration.ofSeconds(60).toNanos();
		while (json.readTree(http.send(HttpRequest.newBuilder(URI.create(base + "/api/simulation")).build(),
				HttpResponse.BodyHandlers.ofString()).body()).get("running").asBoolean()) {
			assertTrue(System.nanoTime() < deadline, "the run does not end");
			Thread.sleep(50);
		}
	}

	private String post(String address, String body) throws Exception {
		HttpResponse<String> answer = http.send(HttpRequest.newBuilder(URI.create(address))
				.header("Content-Type", "application/json").POST(HttpRequest.BodyPublishers.ofString(body)).build(),
				HttpResponse.BodyHandlers.ofString());
		assertTrue(answer.statusCode() < 300, answer.body());
		return answer.body();
	}
}
