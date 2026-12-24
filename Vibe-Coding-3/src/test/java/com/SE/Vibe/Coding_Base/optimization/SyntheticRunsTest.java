package com.SE.Vibe.Coding_Base.optimization;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.annotation.DirtiesContext;

/** The run API reads synthetic runs as it reads real ones. */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
// Every test starts with an empty database: one of them expects the run IDs from 1.
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class SyntheticRunsTest {

	private static final ObjectMapper JSON = new ObjectMapper();

	@LocalServerPort
	private int port;

	@Autowired
	private Database database;

	private JsonNode read(String path) throws IOException, InterruptedException {
		HttpResponse<String> response = HttpClient.newHttpClient().send(
				HttpRequest.newBuilder(URI.create("http://localhost:" + port + path)).build(),
				HttpResponse.BodyHandlers.ofString());
		assertEquals(200, response.statusCode(), path + " answered " + response.body());
		return JSON.readTree(response.body());
	}

	private static double sum(JsonNode numbers) {
		double sum = 0;
		for (JsonNode number : numbers) {
			sum += number.asDouble();
		}
		return sum;
	}

	@Test
	void theYearLongRunIsReadWithAllItsPackagesAndSeries() throws Exception {
		long id = SyntheticRuns.insertYearLongRun(database);

		JsonNode run = read("/api/runs/" + id);

		assertEquals("Run " + id, run.get("name").asText());
		assertEquals("ENDED", run.get("status").asText());
		assertEquals(365, run.get("parameters").get("simulationDays").asInt());
		JsonNode results = run.get("results");
		assertEquals(525_600, results.get("generatedPackages").asInt());
		assertEquals(525_597, results.get("completedPackages").asInt());
		// Counted from the package records.
		for (JsonNode colour : results.get("packagesPerColour")) {
			assertEquals(175_200, colour.asInt());
		}
		assertEquals(180.0, results.get("averageLeadTimeSeconds").asDouble(), 1e-9);
		assertEquals(8_760, results.get("packagesPerHour").size());
		assertEquals(525_600, (long) sum(results.get("packagesPerHour")));
		assertEquals(8_760, results.get("energyPerHourWh").size());
		assertEquals(300, results.get("energyPerMinuteWh").size());
		assertEquals(results.get("totalEnergyWh").asDouble(), sum(results.get("energyPerHourWh")), 1e-3);
		assertEquals(6, results.get("machines").size());
	}

	@Test
	void everyRunIsCompleteAndItsNumbersAgree() throws Exception {
		// More than one batch.
		SyntheticRuns.insert(database, 1_050, 5);

		assertEquals(1_050, read("/api/runs").get("total").asInt());
		assertEquals(3, read("/api/runs/recent").size());
		for (long id : new long[] { 1, 500, 1_000, 1_001, 1_050 }) {
			JsonNode run = read("/api/runs/" + id);
			assertEquals("Run " + id, run.get("name").asText());
			assertEquals("ENDED", run.get("status").asText());
			JsonNode parameters = run.get("parameters");
			assertEquals(6, parameters.get("machinePowerMultipliers").size());
			int minutes = parameters.get("simulationHours").asInt() * 60 + parameters.get("simulationMinutes").asInt();
			JsonNode results = run.get("results");
			int generated = results.get("generatedPackages").asInt();
			assertTrue(generated >= 1 && generated <= SyntheticRuns.MOST_PACKAGES);
			assertTrue(generated <= results.get("expectedPackages").asInt());
			assertEquals(generated * 60.0 / minutes, results.get("realThroughput").asDouble(), 1e-9);
			// One record per generated package.
			assertEquals(generated, (int) sum(results.get("packagesPerColour")));
			assertEquals(generated, (int) sum(results.get("packagesPerHour")));
			assertEquals(Math.max(0, generated - 2), results.get("completedPackages").asInt());
			assertEquals(6, results.get("machines").size());
			double total = results.get("totalEnergyWh").asDouble();
			assertEquals(total, sum(results.get("energyPerHourWh")), 1e-6);
			double machines = 0;
			for (JsonNode machine : results.get("machines")) {
				machines += machine.get("energyWh").asDouble();
			}
			assertEquals(total, machines, 1e-6);
			assertEquals(Math.min(300, minutes), results.get("energyPerMinuteWh").size());
		}
	}
}
