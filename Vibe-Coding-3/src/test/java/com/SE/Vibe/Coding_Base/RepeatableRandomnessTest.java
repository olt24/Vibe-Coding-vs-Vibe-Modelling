package com.SE.Vibe.Coding_Base;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import java.util.UUID;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.context.ConfigurableApplicationContext;

/**
 * SIM-11: two fresh applications with the same seed and the same sequence of operations give identical
 * colour sequences and optimization suggestions. The runs end by themselves: how many packages a run has
 * that is stopped by hand depends on when the stop arrives.
 */
class RepeatableRandomnessTest {

	/** What one application drew: the colour of every package, and the answers to the requests. */
	private record Outcome(List<String> colours, List<String> suggestions) {
	}

	private final HttpClient http = HttpClient.newHttpClient();

	@Test
	void theSameSeedAndTheSameOperationsGiveTheSameColoursAndSuggestions() throws Exception {
		Outcome first = outcome("42");
		Outcome second = outcome("42");

		// Two runs, of 30 and of 20 packages at most: enough that equal colours are no chance.
		assertTrue(first.colours().size() > 30, first.colours().toString());
		assertEquals(3, first.colours().stream().map(colour -> colour.substring(colour.indexOf(' ') + 1)).distinct()
				.count());
		assertEquals(first.colours(), second.colours());
		assertEquals(3, first.suggestions().size());
		assertEquals(first.suggestions(), second.suggestions());
	}

	@Test
	void anotherSeedAndNoSeedGiveOtherColours() throws Exception {
		Outcome seeded = outcome("42");
		Outcome other = outcome("43");
		Outcome unseeded = outcome("");
		Outcome again = outcome("");

		assertEquals(seeded.colours().size(), other.colours().size());
		assertNotEquals(seeded.colours(), other.colours());
		assertNotEquals(seeded.suggestions(), other.suggestions());
		assertNotEquals(unseeded.colours(), again.colours());
		assertNotEquals(unseeded.suggestions(), again.suggestions());
	}

	/** A fresh application with an empty database, and the sequence of operations. */
	private Outcome outcome(String seed) throws Exception {
		// Arguments, which win over every other source of settings.
		try (ConfigurableApplicationContext application = SpringApplication.run(VibeCodingBaseApplication.class,
				"--server.port=0", "--ftdt.mqtt.enabled=false",
				"--ftdt.db.url=jdbc:h2:mem:repeat-" + UUID.randomUUID(), "--ftdt.random.seed=" + seed)) {
			String origin = "http://localhost:" + application.getEnvironment().getProperty("local.server.port");
			// The application's own generator and no other, as it would run: none that a test brought along.
			assertArrayEquals(new String[] { "random" }, application.getBeanNamesForType(Random.class));
			List<String> suggestions = new ArrayList<>();

			long first = run(origin, 30, "1.0", "1.0");
			// A draw of candidates between the runs: the second run's colours come after it.
			suggestions.add(post(origin, "/api/runs/" + first + "/optimize",
					"{\"fixG\":false,\"fixedMachines\":[]}", 200));
			long second = run(origin, 20, "1.5", "1.4");
			suggestions.add(post(origin, "/api/runs/" + second + "/optimize",
					"{\"fixG\":true,\"fixedMachines\":[\"HighBay01\"]}", 200));
			suggestions.add(post(origin, "/api/runs/" + first + "/optimize",
					"{\"fixG\":false,\"fixedMachines\":[]}", 200));

			return new Outcome(colours(application.getBean(Database.class)), suggestions);
		}
	}

	/** Starts a run at speed 500 and waits for it to end by itself. */
	private long run(String origin, int minutes, String interval, String multiplier) throws Exception {
		StringBuilder multipliers = new StringBuilder();
		for (Machine machine : Machine.values()) {
			multipliers.append(multipliers.length() == 0 ? "" : ",").append('"').append(machine.machineName())
					.append("\":").append(multiplier);
		}
		String started = post(origin, "/api/simulation/start", "{\"simulationDays\":0,\"simulationHours\":0,"
				+ "\"simulationMinutes\":" + minutes + ",\"speedMultiplier\":500,\"packageGenerationInterval\":"
				+ interval + ",\"machinePowerMultipliers\":{" + multipliers + "}}", 201);
		long deadline = System.nanoTime() + 30_000_000_000L;
		while (send(HttpRequest.newBuilder(URI.create(origin + "/api/simulation")).build()).body()
				.contains("\"running\":true")) {
			assertTrue(System.nanoTime() < deadline, "the run did not end");
			Thread.sleep(100);
		}
		return new ObjectMapper().readTree(started).get("runId").asLong();
	}

	private static List<String> colours(Database database) throws SQLException {
		List<String> colours = new ArrayList<>();
		try (Connection connection = database.getConnection();
				PreparedStatement statement = connection
						.prepareStatement("SELECT run_id, colour FROM run_package ORDER BY run_id, package_id");
				ResultSet row = statement.executeQuery()) {
			while (row.next()) {
				colours.add(row.getLong(1) + " " + row.getString(2));
			}
		}
		return colours;
	}

	private String post(String origin, String path, String body, int status) throws Exception {
		HttpResponse<String> response = send(HttpRequest.newBuilder(URI.create(origin + path))
				.header("Content-Type", "application/json").POST(HttpRequest.BodyPublishers.ofString(body)).build());
		assertEquals(status, response.statusCode(), response.body());
		return response.body();
	}

	private HttpResponse<String> send(HttpRequest request) throws IOException, InterruptedException {
		return http.send(request, HttpResponse.BodyHandlers.ofString());
	}
}
