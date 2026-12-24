package com.SE.Vibe.Coding_Base.analysis;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.AdditionalAnswers.delegatesTo;
import static org.mockito.Mockito.doAnswer;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.mockingDetails;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.stream.IntStream;
import java.util.stream.LongStream;
import java.util.stream.StreamSupport;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunParametersParser;
import com.SE.Vibe.Coding_Base.simulation.run.RunService;
import com.SE.Vibe.Coding_Base.simulation.run.RunStore;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.SpyBean;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.annotation.DirtiesContext;

/** The API for stored runs on a real port. Runs are written through the store that writes them. */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
// Every test starts with an empty database.
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class RunsApiTest {

	private static final ObjectMapper JSON = new ObjectMapper();
	private static final Instant STARTED = Instant.parse("2026-05-06T07:08:09.123456Z");

	private static final List<String> LISTED = List.of("id", "name", "status", "timeStarted", "durationMillis",
			"speedMultiplier", "packageGenerationInterval", "changedMachines");

	private final HttpClient http = HttpClient.newHttpClient();

	@LocalServerPort
	private int port;

	@SpyBean
	private Database database;

	@Autowired
	private RunStore store;

	@Autowired
	private RunService runs;

	@AfterEach
	void stopWhatStillRuns() {
		if (runs.status().running()) {
			runs.stopRun();
		}
	}

	// ---- Helpers ----

	/** A body with T in minutes, s, g and the multipliers in process order, all as written. */
	private static String body(int minutes, int speed, String interval, String... multipliers) {
		StringBuilder byName = new StringBuilder();
		for (Machine machine : Machine.values()) {
			byName.append(byName.length() == 0 ? "" : ",").append('"').append(machine.machineName()).append("\":")
					.append(multipliers.length == 0 ? "1.0" : multipliers[machine.ordinal()]);
		}
		return "{\"simulationDays\":0,\"simulationHours\":0,\"simulationMinutes\":" + minutes
				+ ",\"speedMultiplier\":" + speed + ",\"packageGenerationInterval\":" + interval
				+ ",\"machinePowerMultipliers\":{" + byName + "}}";
	}

	/** Stores a run that has started and not ended, as one that a crash interrupted. */
	private long unended(String body) throws SQLException {
		return store.insertStarted(RunParametersParser.parse(body), STARTED);
	}

	/** The simulation of the run stored last by {@link #ended}. */
	private SimulationEngine simulated;

	/** Stores a whole run, simulated at once. */
	private long ended(String body, long durationMillis) throws SQLException {
		RunParameters parameters = RunParametersParser.parse(body);
		long id = store.insertStarted(parameters, STARTED);
		Map<Machine, Double> multipliers = new EnumMap<>(Machine.class);
		parameters.multiplierTenths().forEach((machine, tenths) -> multipliers.put(machine, tenths / 10.0));
		SimulationEngine engine = new SimulationEngine(new SimulationParameters(parameters.durationMinutes(),
				parameters.packageIntervalTenths(), multipliers), new Random(1));
		engine.advanceTo(engine.durationMicros());
		store.complete(id, STARTED.plusMillis(durationMillis), durationMillis, engine.results(), engine.packages());
		simulated = engine;
		return id;
	}

	private HttpResponse<String> send(String method, String path, String body)
			throws IOException, InterruptedException {
		HttpRequest.Builder request = HttpRequest.newBuilder(URI.create("http://localhost:" + port + path))
				.method(method, body == null ? HttpRequest.BodyPublishers.noBody()
						: HttpRequest.BodyPublishers.ofString(body));
		if (body != null) {
			request.header("Content-Type", "application/json");
		}
		return http.send(request.build(), HttpResponse.BodyHandlers.ofString());
	}

	private JsonNode read(String path, int status) throws IOException, InterruptedException {
		HttpResponse<String> response = send("GET", path, null);
		assertEquals(status, response.statusCode(), path + " answered " + response.body());
		return JSON.readTree(response.body());
	}

	private JsonNode read(String path) throws IOException, InterruptedException {
		return read(path, 200);
	}

	private static List<Long> ids(JsonNode runs) {
		return StreamSupport.stream(runs.spliterator(), false).map(run -> run.get("id").asLong()).toList();
	}

	private static List<String> fieldNames(JsonNode node) {
		List<String> names = new ArrayList<>();
		node.fieldNames().forEachRemaining(names::add);
		return names;
	}

	/** From the newest of the given IDs, which are in the order of creation. */
	private static List<Long> newestFirst(List<Long> created, int from, int to) {
		return IntStream.range(from, to).mapToObj(i -> created.get(created.size() - 1 - i)).toList();
	}

	// ---- The list ----

	@Test
	void theRunsAreListedNewestFirstInPagesOf50() throws Exception {
		List<Long> created = new ArrayList<>();
		for (int i = 0; i < 120; i++) {
			created.add(unended(body(10, 1, "3.0")));
		}

		JsonNode first = read("/api/runs");
		assertEquals(List.of("total", "page", "size", "runs"), fieldNames(first));
		assertEquals(120, first.get("total").asLong());
		assertEquals(0, first.get("page").asInt());
		assertEquals(50, first.get("size").asInt());
		assertEquals(newestFirst(created, 0, 50), ids(first.get("runs")));
		assertEquals(newestFirst(created, 50, 100), ids(read("/api/runs?page=1").get("runs")));
		assertEquals(newestFirst(created, 100, 120), ids(read("/api/runs?page=2&size=50").get("runs")));
		// By ID, which is the order of creation, although all started at the same time.
		assertEquals(LongStream.rangeClosed(0, 119).map(i -> created.get(119) - i).boxed().toList(),
				newestFirst(created, 0, 120));
		assertEquals(newestFirst(created, 7, 14), ids(read("/api/runs?page=1&size=7").get("runs")));

		for (String beyond : new String[] { "/api/runs?page=3", "/api/runs?page=999999999&size=100" }) {
			JsonNode empty = read(beyond);
			assertEquals(0, empty.get("runs").size(), beyond);
			assertEquals(120, empty.get("total").asLong());
		}
	}

	@Test
	void withoutRunsTheListIsEmpty() throws Exception {
		JsonNode page = read("/api/runs");

		assertEquals(0, page.get("total").asLong());
		assertEquals(0, page.get("runs").size());
		assertEquals(0, read("/api/runs/recent").size());
	}

	@Test
	void aListedRunHasItsSummaryAndCountsTheMachinesWhoseMultiplierIsNot1() throws Exception {
		long none = ended(body(10, 20, "3.0"), 30_500);
		long two = ended(body(10, 500, "1.5", "1.0", "0.9", "1.0", "1.0", "2.0", "1.0"), 1_234);
		long all = ended(body(10, 1, "5.0", "0.5", "0.5", "1.1", "0.9", "2.0", "1.1"), 1);

		JsonNode listed = read("/api/runs").get("runs");

		assertEquals(List.of(all, two, none), ids(listed));
		assertEquals(LISTED, fieldNames(listed.get(1)));
		JsonNode run = listed.get(1);
		assertEquals("Run " + two, run.get("name").asText());
		assertEquals("ENDED", run.get("status").asText());
		assertEquals("2026-05-06T07:08:09.123456Z", run.get("timeStarted").asText());
		assertEquals(1_234, run.get("durationMillis").asLong());
		assertEquals(500, run.get("speedMultiplier").asInt());
		assertEquals("1.5", run.get("packageGenerationInterval").asText());
		assertEquals(List.of(6, 2, 0),
				StreamSupport.stream(listed.spliterator(), false).map(one -> one.get("changedMachines").asInt())
						.toList());
	}

	@Test
	void unusablePagingAnswers400WithAMessage() throws Exception {
		for (String query : new String[] { "page=-1", "page=x", "page=1.5", "page=", "page=9999999999",
				"size=0", "size=101", "size=x", "size=-5" }) {
			JsonNode answer = read("/api/runs?" + query, 400);

			assertEquals(List.of("message"), fieldNames(answer), query);
			assertTrue(answer.get("message").asText().startsWith(query.substring(0, 4)), answer.toString());
		}
		assertEquals(0, read("/api/runs?size=1").get("runs").size());
		assertEquals(0, read("/api/runs?size=100").get("runs").size());
	}

	@Test
	void aPageAndTheRecentRunsTakeTheSameQueriesHoweverManyRunsTheyHold() throws Exception {
		for (int i = 0; i < 60; i++) {
			unended(body(10, 1, "3.0"));
		}
		List<Connection> used = new ArrayList<>();
		doAnswer(call -> {
			Connection counted = mock(Connection.class, delegatesTo((Connection) call.callRealMethod()));
			used.add(counted);
			return counted;
		}).when(database).getConnection();

		assertEquals(50, read("/api/runs").get("runs").size());
		assertEquals(2, prepared(used), "one query for the page, one for the total");
		used.clear();
		assertEquals(1, read("/api/runs?size=1").get("runs").size());
		assertEquals(2, prepared(used));
		used.clear();
		assertEquals(3, read("/api/runs/recent").size());
		assertEquals(1, prepared(used));
	}

	private static long prepared(List<Connection> connections) {
		return connections.stream()
				.flatMap(connection -> mockingDetails(connection).getInvocations().stream())
				.filter(call -> call.getMethod().getName().equals("prepareStatement")).count();
	}

	// ---- States ----

	@Test
	void anActiveRunIsRunningAndAnUnendedOneThatThisBackendDidNotStartIsInterrupted() throws Exception {
		long interrupted = unended(body(10, 1, "3.0"));
		long ended = ended(body(10, 20, "3.0"), 30_000);
		HttpResponse<String> started = send("POST", "/api/simulation/start", body(10, 1, "3.0"));
		assertEquals(201, started.statusCode());
		long active = JSON.readTree(started.body()).get("runId").asLong();

		for (String path : new String[] { "/api/runs", "/api/runs/recent" }) {
			JsonNode answer = read(path);
			JsonNode listed = answer.isArray() ? answer : answer.get("runs");

			assertEquals(List.of(active, ended, interrupted), ids(listed), path);
			assertEquals("RUNNING", listed.get(0).get("status").asText());
			assertEquals("ENDED", listed.get(1).get("status").asText());
			assertEquals("INTERRUPTED", listed.get(2).get("status").asText());
			assertTrue(listed.get(0).get("durationMillis").isNull());
			assertTrue(listed.get(2).get("durationMillis").isNull());
		}
		assertEquals("RUNNING", read("/api/runs/" + active).get("status").asText());
		assertEquals("INTERRUPTED", read("/api/runs/" + interrupted).get("status").asText());

		assertEquals(200, send("POST", "/api/simulation/stop", null).statusCode());

		assertEquals("ENDED", read("/api/runs/" + active).get("status").asText());
		assertTrue(read("/api/runs").get("runs").get(0).get("durationMillis").isIntegralNumber());
	}

	// ---- The comparison ----

	@Test
	void theThreeRunsCreatedLastAreComparedWithTheirResultsAndDifference() throws Exception {
		ended(body(10, 1, "3.0"), 1);
		// AC-3: 4 expected and 3 completed of 4 generated in 10 minutes.
		long asExpected = ended(body(10, 20, "3.0"), 30_000);
		// g = 1 asks for 60 packages an hour, more than the line can take.
		long behind = ended(body(60, 60, "1.0"), 60_000);
		long unfinished = unended(body(10, 1, "3.0"));

		JsonNode recent = read("/api/runs/recent");

		assertEquals(List.of(unfinished, behind, asExpected), ids(recent));
		List<String> fields = new ArrayList<>(LISTED);
		fields.addAll(List.of("packagesPerHour", "totalEnergyWh", "expectedPackages", "generatedPackages",
				"differencePercent"));
		assertEquals(fields, fieldNames(recent.get(0)));
		for (String result : fields.subList(LISTED.size(), fields.size())) {
			assertTrue(recent.get(0).get(result).isNull(), result);
		}
		JsonNode four = recent.get(2);
		assertEquals(4, four.get("expectedPackages").asInt());
		assertEquals(4, four.get("generatedPackages").asInt());
		assertEquals(0.0, four.get("differencePercent").asDouble());
		assertEquals(24.0, four.get("packagesPerHour").asDouble(), "4 packages in 10 minutes");
		assertEquals(39.78, four.get("totalEnergyWh").asDouble(), 39.78 * 0.05);
		JsonNode short_ = recent.get(1);
		int generated = short_.get("generatedPackages").asInt();
		assertEquals(60, short_.get("expectedPackages").asInt());
		assertTrue(generated < 60, "generated " + generated);
		assertEquals((generated - 60) * 100.0 / 60, short_.get("differencePercent").asDouble(), 1e-9);
		assertEquals(generated, short_.get("packagesPerHour").asDouble(), "N in one hour");
	}

	@Test
	void theDifferenceCanBeNegativeByAQuarter() throws Exception {
		long id = ended(body(10, 20, "3.0"), 30_000);
		// As if it had generated 3 of the 4 expected packages.
		try (Connection connection = database.getConnection();
				PreparedStatement change = connection
						.prepareStatement("UPDATE simulation_run SET generated_packages = 3 WHERE id = ?")) {
			change.setLong(1, id);
			change.executeUpdate();
		}

		assertEquals(-25.0, read("/api/runs/recent").get(0).get("differencePercent").asDouble());
	}

	@Test
	void withFewerThanThreeRunsAllOfThemAreCompared() throws Exception {
		long first = unended(body(10, 1, "3.0"));
		long second = ended(body(10, 20, "3.0"), 30_000);

		assertEquals(List.of(second, first), ids(read("/api/runs/recent")));
	}

	// ---- One run ----

	@Test
	void aRunIsReadWithTheParametersItWasStartedWith() throws Exception {
		String sent = body(10, 500, "1.5", "1.0", "0.9", "1.0", "1.0", "2.0", "0.5");
		long id = ended(sent, 4_321);

		JsonNode run = read("/api/runs/" + id);

		assertEquals(List.of("id", "name", "status", "timeStarted", "timeEnded", "durationMillis", "parameters",
				"results"),
				fieldNames(run));
		assertEquals("Run " + id, run.get("name").asText());
		assertEquals("2026-05-06T07:08:09.123456Z", run.get("timeStarted").asText());
		assertEquals("2026-05-06T07:08:13.444456Z", run.get("timeEnded").asText());
		assertEquals(4_321, run.get("durationMillis").asLong());
		assertEquals(JSON.readTree(sent), run.get("parameters"));
		assertEquals(List.of(Machine.values()).stream().map(Machine::machineName).toList(),
				fieldNames(run.get("parameters").get("machinePowerMultipliers")));
		assertTrue(send("GET", "/api/runs/" + id, null).body().contains("\"SortingLine01\":1.0,"),
				"decimals as they were sent");

		JsonNode interrupted = read("/api/runs/" + unended(sent));
		assertTrue(interrupted.get("timeEnded").isNull());
		assertTrue(interrupted.get("durationMillis").isNull());
		assertEquals(JSON.readTree(sent), interrupted.get("parameters"));
	}

	// ---- Results ----

	private static List<Double> doubles(JsonNode array) {
		return StreamSupport.stream(array.spliterator(), false).map(JsonNode::asDouble).toList();
	}

	/** The parameters of AC-5: T = 150 min and g = 1.0, where five of the machines overheat. */
	private long endedAc5() throws SQLException {
		return ended(body(150, 500, "1.0"), 18_000);
	}

	@Test
	void everyResultOfARunReadBackEqualsThatOfItsSimulation() throws Exception {
		// Over 300 minutes, so that the minute series is only the latest part; and past several hours.
		for (String parameters : new String[] { body(150, 500, "1.0"), body(400, 500, "2.5"), body(5, 1, "5.0") }) {
			long id = ended(parameters, 1_000);
			RunResults expected = simulated.results();

			JsonNode results = read("/api/runs/" + id).get("results");

			assertEquals(List.of("expectedPackages", "generatedPackages", "completedPackages", "estimatedThroughput",
					"realThroughput", "estimatedTimePerPackage", "realTimePerPackage", "packagesPerHour",
					"packagesPerColour", "averageLeadTimeSeconds", "totalEnergyWh", "energyPerPackageWh",
					"energyPerHourWh", "energyPerMinuteWh", "machines", "mostOverheated"), fieldNames(results));
			assertEquals(expected.expectedPackages(), results.get("expectedPackages").asLong());
			assertEquals(expected.generatedPackages(), results.get("generatedPackages").asInt());
			assertEquals(expected.completedPackages(), results.get("completedPackages").asInt());
			assertEquals(expected.estimatedThroughput(), results.get("estimatedThroughput").asLong());
			assertEquals(expected.realThroughput(), results.get("realThroughput").asDouble());
			assertEquals(expected.estimatedTimePerPackage(), results.get("estimatedTimePerPackage").asLong());
			assertEquals(expected.realTimePerPackage(), results.get("realTimePerPackage").asDouble());
			assertEquals(expected.packagesPerHour(), StreamSupport
					.stream(results.get("packagesPerHour").spliterator(), false).map(JsonNode::asInt).toList());
			assertEquals(List.of("RED", "BLUE", "WHITE"), fieldNames(results.get("packagesPerColour")));
			expected.packagesPerColour().forEach((colour, count) -> assertEquals(count.intValue(),
					results.get("packagesPerColour").get(colour.name()).asInt(), colour.name()));
			assertEquals(expected.averageLeadTimeSeconds().getAsDouble(),
					results.get("averageLeadTimeSeconds").asDouble(), 1e-9);
			assertEquals(expected.totalEnergyWh(), results.get("totalEnergyWh").asDouble());
			assertEquals(expected.energyPerPackageWh(), results.get("energyPerPackageWh").asDouble(), 1e-12);
			assertEquals(expected.energyPerHourWh(), doubles(results.get("energyPerHourWh")));
			assertEquals(expected.energyPerMinuteWh(), doubles(results.get("energyPerMinuteWh")));
			JsonNode machines = results.get("machines");
			assertEquals(6, machines.size());
			for (Machine machine : Machine.values()) {
				JsonNode one = machines.get(machine.ordinal());
				assertEquals(machine.machineName(), one.get("machineName").asText());
				assertEquals(expected.energyPerMachineWh().get(machine), one.get("energyWh").asDouble());
				assertEquals(expected.overheatingEvents().get(machine).intValue(),
						one.get("overheatingEvents").asInt());
				assertEquals(expected.processedSteps().get(machine).intValue(),
						one.get("processedPackages").asInt());
			}
		}
	}

	@Test
	void completedPackagesAndLeadTimeComeFromThePackageRecords() throws Exception {
		long id = endedAc5();
		// As if two more packages had never been completed. Nothing but the records says so.
		try (Connection connection = database.getConnection();
				PreparedStatement change = connection.prepareStatement("UPDATE run_package SET colour = 'BLUE', "
						+ "completed_at_micros = CASE WHEN package_id = 0 THEN created_at_micros + 1000000 END "
						+ "WHERE run_id = ?")) {
			change.setLong(1, id);
			change.executeUpdate();
		}

		JsonNode results = read("/api/runs/" + id).get("results");

		assertEquals(1, results.get("completedPackages").asInt());
		assertEquals(1.0, results.get("averageLeadTimeSeconds").asDouble());
		assertEquals(simulated.results().generatedPackages(), results.get("packagesPerColour").get("BLUE").asInt());
		assertEquals(0, results.get("packagesPerColour").get("RED").asInt());
	}

	@Test
	void withNothingCompletedThereIsNoLeadTime() throws Exception {
		long id = ended(body(1, 500, "1.0"), 120);

		JsonNode results = read("/api/runs/" + id).get("results");

		assertEquals(1, results.get("generatedPackages").asInt());
		assertEquals(0, results.get("completedPackages").asInt());
		assertTrue(results.get("averageLeadTimeSeconds").isNull());
	}

	@Test
	void anUnfinishedRunHasNoResults() throws Exception {
		assertTrue(read("/api/runs/" + unended(body(10, 1, "3.0"))).get("results").isNull());
		HttpResponse<String> started = send("POST", "/api/simulation/start", body(10, 1, "3.0"));
		long active = JSON.readTree(started.body()).get("runId").asLong();
		assertTrue(read("/api/runs/" + active).get("results").isNull());
	}

	@Test
	void theSharesAddUpAndTheEnergyPerPackageIsThatOfTheMachine() throws Exception {
		JsonNode results = read("/api/runs/" + endedAc5()).get("results");

		double shares = 0;
		for (JsonNode machine : results.get("machines")) {
			double energy = machine.get("energyWh").asDouble();
			shares += machine.get("energySharePercent").asDouble();
			assertEquals(100 * energy / results.get("totalEnergyWh").asDouble(),
					machine.get("energySharePercent").asDouble(), 1e-9);
			assertEquals(energy / results.get("generatedPackages").asInt(),
					machine.get("energyPerPackageWh").asDouble(), 1e-9);
		}
		assertEquals(100, shares, 1e-9);
	}

	@Test
	void aShareAndAnEnergyPerPackageAre0WhenThereIsNothingToDivideBy() {
		MachineFigures nothing = MachineFigures.of("HighBay01", 0, 0, 0, 0, 0);

		assertEquals(0.0, nothing.energySharePercent());
		assertEquals(0.0, nothing.energyPerPackageWh());
	}

	private List<String> mostOverheated(long id) throws Exception {
		return StreamSupport.stream(read("/api/runs/" + id).get("results").get("mostOverheated").spliterator(), false)
				.map(JsonNode::asText).toList();
	}

	private void overheated(long id, String machine, int times) throws SQLException {
		try (Connection connection = database.getConnection();
				PreparedStatement change = connection.prepareStatement(
						"UPDATE machine_result SET overheating_counter = ? WHERE run_id = ? AND machine_name = ?")) {
			change.setInt(1, times);
			change.setLong(2, id);
			change.setString(3, machine);
			change.executeUpdate();
		}
	}

	@Test
	void theMachineThatOverheatedMostIsNamedOrAllThatTieForItOrNone() throws Exception {
		// AC-5: 0, 1, 1, 5, 1 and 1 events.
		long id = endedAc5();
		assertEquals(List.of("VacuumGripper01"), mostOverheated(id));

		overheated(id, "HighBay01", 5);
		overheated(id, "VacuumGripper02", 5);
		assertEquals(List.of("VacuumGripper02", "VacuumGripper01", "HighBay01"), mostOverheated(id),
				"in process order");

		// AC-2: one package, nothing overheats.
		assertEquals(List.of(), mostOverheated(ended(body(5, 1, "5.0"), 1_000)));
	}

	@Test
	void anEndedRunTakesThreeQueriesAndAnUnendedOneOne() throws Exception {
		long unfinished = unended(body(10, 1, "3.0"));
		long id = endedAc5();
		List<Connection> used = new ArrayList<>();
		doAnswer(call -> {
			Connection counted = mock(Connection.class, delegatesTo((Connection) call.callRealMethod()));
			used.add(counted);
			return counted;
		}).when(database).getConnection();

		read("/api/runs/" + id);
		assertEquals(3, prepared(used));
		used.clear();
		read("/api/runs/" + unfinished);
		assertEquals(1, prepared(used));
	}

	@Test
	void anIdThatIsNoStoredRunsAnswers404() throws Exception {
		long id = unended(body(10, 1, "3.0"));

		for (String unknown : new String[] { "999999", "0", "-1", "abc", "+" + id, id + ".0", "1e3",
				"99999999999999999999", "9223372036854775807" }) {
			JsonNode answer = read("/api/runs/" + unknown, 404);

			assertEquals("{\"message\":\"Run not found\"}", answer.toString(), unknown);
		}
	}

	@Test
	void theRunsCannotBeChangedThroughTheApi() throws Exception {
		long id = unended(body(10, 1, "3.0"));

		for (String method : new String[] { "POST", "PUT", "DELETE", "PATCH" }) {
			for (String path : new String[] { "/api/runs", "/api/runs/" + id, "/api/runs/recent" }) {
				assertEquals(405, send(method, path, null).statusCode(), method + " " + path);
			}
		}
		assertEquals(1, read("/api/runs").get("total").asLong());
	}

	@Test
	void aDatabaseThatCannotBeReadAnswers500WithoutShowingAnythingOfIt() throws Exception {
		doAnswer(call -> {
			throw new SQLException("secret table detail");
		}).when(database).getConnection();

		for (String path : new String[] { "/api/runs", "/api/runs/recent", "/api/runs/1" }) {
			assertEquals("{\"message\":\"The runs could not be read\"}", read(path, 500).toString(), path);
		}
	}
}
