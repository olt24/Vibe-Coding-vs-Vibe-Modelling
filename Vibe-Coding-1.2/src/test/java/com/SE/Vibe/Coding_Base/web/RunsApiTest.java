package com.SE.Vibe.Coding_Base.web;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.sql.SQLException;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;

import com.SE.Vibe.Coding_Base.analysis.SyntheticRuns;
import com.SE.Vibe.Coding_Base.simulation.engine.PackageView;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.SE.Vibe.Coding_Base.simulation.run.RunRepository;
import com.SE.Vibe.Coding_Base.simulation.run.StoredRuns;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.test.annotation.DirtiesContext;

/** The requests that read stored runs, on the running application. */
@Timeout(120)
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT, properties = "ftdt.test.context=runs-api")
class RunsApiTest {

	@Autowired
	private TestRestTemplate http;

	@Autowired
	private RunRepository store;

	private final ObjectMapper json = new ObjectMapper();

	@Test
	void listsTheRunsNewestFirstByPagesWithTheTotal() throws Exception {
		List<Long> newestFirst = new ArrayList<>();
		for (int i = 0; i < 120; i++) {
			newestFirst.add(0, SyntheticRuns.ended(store, SyntheticRuns.parameters(2, "1.0"), 1_000, 150, 150, 60, 1));
		}

		// Without parameters: the first page of 50.
		JsonNode first = ok("/api/runs");
		assertEquals(120, first.get("total").asInt());
		assertEquals(List.of(0, 50), List.of(first.get("page").asInt(), first.get("size").asInt()));
		assertEquals(newestFirst.subList(0, 50), ids(first.get("runs")));
		assertEquals(newestFirst.subList(50, 100), ids(ok("/api/runs?page=1&size=50").get("runs")));
		assertEquals(newestFirst.subList(100, 120), ids(ok("/api/runs?page=2&size=50").get("runs")));
		JsonNode beyond = ok("/api/runs?page=3&size=50");
		assertEquals(120, beyond.get("total").asInt());
		assertEquals(0, beyond.get("runs").size());
	}

	@Test
	void givesEachRunInTheListItsSummaryWithTheCountOfMachinesWithAnotherSpeed() throws Exception {
		long id = SyntheticRuns.ended(store,
				SyntheticRuns.parameters(500, "3.0", "SortingLine01", "0.5", "HighBay01", "2.0"), 4_500_000, 50, 49,
				19.6, 812.5);

		JsonNode run = ok("/api/runs").get("runs").get(0);

		assertEquals(json.readTree("{\"id\":" + id + ",\"name\":\"Run " + id + "\",\"state\":\"ENDED\","
				+ "\"timeCreated\":\"2026-11-27T10:00:00Z\",\"durationMillis\":4500000,\"speedMultiplier\":500,"
				+ "\"packageGenerationInterval\":3.0,\"adjustedMachines\":2}"), run);
	}

	@Test
	void comparesTheThreeMostRecentRunsWithTheDifferenceInPercent() throws Exception {
		assertEquals(0, ok("/api/runs/recent").size());
		SyntheticRuns.ended(store, SyntheticRuns.parameters(2, "1.0"), 1, 100, 100, 40, 1);
		long fewer = SyntheticRuns.ended(store, SyntheticRuns.parameters(2, "1.0"), 4_500_000, 150, 147, 58.8, 812.5);
		long more = SyntheticRuns.ended(store, SyntheticRuns.parameters(2, "1.0"), 1, 2, 3, 1.2, 1);
		long without = SyntheticRuns.started(store, SyntheticRuns.parameters(2, "1.0"));

		JsonNode recent = ok("/api/runs/recent");

		assertEquals(List.of(without, more, fewer), ids(recent));
		assertEquals(json.readTree("{\"id\":" + fewer + ",\"name\":\"Run " + fewer + "\",\"state\":\"ENDED\","
				+ "\"timeCreated\":\"2026-11-27T10:00:00Z\",\"durationMillis\":4500000,\"packagesPerHour\":58.8,"
				+ "\"totalEnergy\":812.5,\"expectedPackages\":150,\"generatedPackages\":147,"
				+ "\"differencePercent\":-2.0}"), recent.get(2));
		assertEquals(50.0, recent.get(1).get("differencePercent").asDouble());
		for (String missing : List.of("durationMillis", "packagesPerHour", "totalEnergy", "expectedPackages",
				"generatedPackages", "differencePercent")) {
			assertTrue(recent.get(0).get(missing).isNull(), missing);
		}
	}

	@Test
	void givesARunWithItsParametersAndItsStateWhileItGoesOnAndAfterwards() throws Exception {
		String parameters = StoredRuns.json(600, 1, "2.5");
		long id = start(parameters);

		JsonNode going = ok("/api/runs/" + id);
		assertEquals("ACTIVE", going.get("state").asText());
		assertTrue(going.get("timeEnded").isNull() && going.get("durationMillis").isNull(), going.toString());
		assertTrue(going.get("results").isNull(), going.toString());
		assertEquals(json.readTree(parameters), going.get("parameters"));
		assertEquals("ACTIVE", ok("/api/runs").get("runs").get(0).get("state").asText());
		assertEquals("ACTIVE", ok("/api/runs/recent").get(0).get("state").asText());

		assertEquals(HttpStatus.OK, http.postForEntity("/api/simulation/stop", null, String.class).getStatusCode());

		JsonNode ended = ok("/api/runs/" + id);
		assertEquals("ENDED", ended.get("state").asText());
		assertEquals("Run " + id, ended.get("name").asText());
		assertTrue(ended.get("timeEnded").asText().endsWith("Z"), ended.toString());
		assertTrue(ended.get("durationMillis").asLong() >= 0);
		assertEquals(json.readTree(parameters), ended.get("parameters"));
		assertTrue(ended.get("results").get("generatedPackages").asInt() >= 1, ended.toString());
		assertTrue(ok("/api/runs/recent").get(0).get("generatedPackages").asInt() >= 1);
	}

	/** However a run is caught while it starts or ends, it must never be called interrupted. */
	@Test
	void neverCallsARunInterruptedThatIsStartingOrEnding() throws Exception {
		List<String> seen = java.util.Collections.synchronizedList(new ArrayList<>());
		java.util.concurrent.atomic.AtomicBoolean done = new java.util.concurrent.atomic.AtomicBoolean();
		Thread reading = new Thread(() -> {
			while (!done.get()) {
				try {
					ok("/api/runs").get("runs").forEach(run -> seen.add(run.get("state").asText()));
				}
				catch (Exception e) {
					seen.add(e.toString());
				}
			}
		});
		reading.start();
		for (int i = 0; i < 40; i++) {
			start(StoredRuns.json(600, 1, "1.0"));
			http.postForEntity("/api/simulation/stop", null, String.class);
		}
		done.set(true);
		reading.join(Duration.ofSeconds(20).toMillis());

		assertTrue(seen.size() > 100, "read only " + seen.size());
		assertEquals(List.of(), seen.stream().filter(s -> !s.equals("ENDED") && !s.equals("ACTIVE")).distinct().toList());
	}

	@Test
	void givesAnEndedRunEveryResultWithTheAnalysisPerMachine() throws Exception {
		long id = SyntheticRuns.endedWith(store, List.of(
				new PackageView(0, PackageColor.RED, 0, 100_000_000L, 6),
				new PackageView(1, PackageColor.BLUE, 60_000_000L, null, 3)),
				2, new double[] { 10, 20, 30, 40, 50, 50 }, new int[] { 0, 3, 0, 1, 3, 0 });

		JsonNode results = ok("/api/runs/" + id).get("results");

		assertEquals(List.of("expectedPackages", "generatedPackages", "completedPackages", "estimatedThroughput",
				"realThroughput", "estimatedTimePerPackage", "realTimePerPackage", "packagesPerHour",
				"packagesPerColour", "averageLeadTimeSeconds", "totalEnergy", "energyPerPackage", "hourlyEnergy",
				"minuteEnergy", "machines", "mostOverheated"), names(results));
		assertEquals(json.readTree("{\"RED\":1,\"BLUE\":1,\"WHITE\":0}"), results.get("packagesPerColour"));
		assertEquals(1, results.get("completedPackages").asInt());
		assertEquals(100.0, results.get("averageLeadTimeSeconds").asDouble());
		assertEquals(200.0, results.get("totalEnergy").asDouble());
		assertEquals(100.0, results.get("energyPerPackage").asDouble());
		assertEquals(json.readTree("{\"machineName\":\"SortingLine01\",\"energy\":10.0,\"energyShare\":5.0,"
				+ "\"energyPerPackage\":5.0,\"overheatingEvents\":0,\"processedPackages\":10}"),
				results.get("machines").get(0));
		assertEquals("HighBay01", results.get("machines").get(5).get("machineName").asText());
		assertEquals(json.readTree("[\"VacuumGripper02\",\"MultiProcessing01\"]"), results.get("mostOverheated"));
	}

	@Test
	void givesNoResultsForARunThatHasNoneAndNoMachineWhereNoneOverheated() throws Exception {
		long quiet = SyntheticRuns.endedWith(store, List.of(), 1, new double[6], new int[6]);
		long without = SyntheticRuns.started(store, SyntheticRuns.parameters(2, "1.0"));

		assertEquals(json.readTree("[]"), ok("/api/runs/" + quiet).get("results").get("mostOverheated"));
		assertTrue(ok("/api/runs/" + quiet).get("results").get("averageLeadTimeSeconds").isNull());
		JsonNode run = ok("/api/runs/" + without);
		assertTrue(run.has("results") && run.get("results").isNull(), run.toString());
	}

	private static List<String> names(JsonNode object) {
		List<String> names = new ArrayList<>();
		object.fieldNames().forEachRemaining(names::add);
		return names;
	}

	@ParameterizedTest
	@ValueSource(strings = { "999999", "abc", "-1", "0", "1.5", "99999999999999999999", "1%20", "+1" })
	void answersAnIdThatNoRunHasWithNotFound(String id) throws Exception {
		SyntheticRuns.ended(store, SyntheticRuns.parameters(2, "1.0"), 1, 1, 1, 1, 1);

		ResponseEntity<String> answer = http.getForEntity(java.net.URI.create(http.getRootUri() + "/api/runs/" + id),
				String.class);

		assertEquals(HttpStatus.NOT_FOUND, answer.getStatusCode(), id);
		assertEquals(json.readTree("{\"message\":\"Run not found\"}"), json.readTree(answer.getBody()));
	}

	@ParameterizedTest
	@ValueSource(strings = { "page=-1", "page=x", "page=1.5", "page=2147483648", "page=", "size=0", "size=101",
			"size=-5", "size=all", "size=99999999999999999999" })
	void refusesAPageOrSizeThatIsNone(String query) throws Exception {
		ResponseEntity<String> answer = http.getForEntity("/api/runs?" + query, String.class);

		assertEquals(HttpStatus.BAD_REQUEST, answer.getStatusCode(), query);
		String message = json.readTree(answer.getBody()).get("message").asText();
		assertTrue(message.startsWith(query.substring(0, 4)), message);
	}

	@Test
	void changesNothingAndHasNoOtherMethods() throws Exception {
		long id = SyntheticRuns.ended(store, SyntheticRuns.parameters(2, "1.0"), 1, 1, 1, 1, 1);

		for (String path : List.of("/api/runs", "/api/runs/" + id)) {
			assertEquals(HttpStatus.NOT_FOUND, http.postForEntity(path, null, String.class).getStatusCode(), path);
		}

		assertEquals(1, ok("/api/runs").get("total").asInt());
	}

	private long start(String parameters) throws Exception {
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.APPLICATION_JSON);
		ResponseEntity<String> answer = http.postForEntity("/api/simulation/start",
				new HttpEntity<>(parameters, headers), String.class);
		assertEquals(HttpStatus.CREATED, answer.getStatusCode(), answer.getBody());
		return json.readTree(answer.getBody()).get("runId").asLong();
	}

	private JsonNode ok(String path) throws Exception {
		ResponseEntity<String> answer = http.getForEntity(path, String.class);
		assertEquals(HttpStatus.OK, answer.getStatusCode(), path + " " + answer.getBody());
		return json.readTree(answer.getBody());
	}

	private static List<Long> ids(JsonNode runs) throws SQLException {
		List<Long> ids = new ArrayList<>();
		runs.forEach(run -> ids.add(run.get("id").asLong()));
		return ids;
	}
}
