package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;

/** The run service through its REST API, with the real pacing of the acceptance criteria AC-5 to AC-8. */
@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:simservicetest;DB_CLOSE_DELAY=-1")
@AutoConfigureMockMvc
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_CLASS)
class SimulationServiceTest {

	static final ObjectMapper MAPPER = new ObjectMapper();

	@Autowired
	MockMvc mvc;
	@Autowired
	SimulationService service;
	@Autowired
	JdbcTemplate jdbc;
	@Autowired
	SimulationRepository repository;

	// ---- helpers ----

	private static String body(String name, int speed, String mode, int red, int blue, int errorPct, int nonRecPct, int retries,
			int recoverySec, String order, long seed) {
		String modePart = mode.equals("full") ? "\"allMachines\":true" : "\"allMachines\":false,\"machineKeys\":\"" + mode + "\"";
		return "{\"simulationName\":\"" + name + "\",\"simulationSpeed\":" + speed + "," + modePart
				+ ",\"redPackagesCount\":" + red + ",\"bluePackagesCount\":" + blue + ",\"errorChancePercent\":" + errorPct
				+ ",\"nonRecoverableErrorChancePercent\":" + nonRecPct + ",\"maxRetriesPerPackage\":" + retries
				+ ",\"errorRecoveryTimeSec\":" + recoverySec + ",\"packageOrder\":\"" + order + "\",\"randomSeed\":" + seed
				+ ",\"verboseLog\":false}";
	}

	/** The AC-5 configuration: full run, 1 red and 1 blue workpiece, COLOR_SORTED. */
	private static String ac5(int speed) {
		return body("AC-5", speed, "full", 1, 1, 0, 0, 2, 0, "COLOR_SORTED", 0);
	}

	private JsonNode postOk(String json) throws Exception {
		String response = mvc.perform(post("/api/simulations").contentType(MediaType.APPLICATION_JSON).content(json))
				.andExpect(status().isCreated()).andReturn().getResponse().getContentAsString();
		return MAPPER.readTree(response);
	}

	private JsonNode getRun(long id) throws Exception {
		return MAPPER.readTree(mvc.perform(get("/api/simulations/" + id)).andExpect(status().isOk()).andReturn().getResponse().getContentAsString());
	}

	private JsonNode awaitEnd(long id, long timeoutMs) throws Exception {
		long deadline = System.currentTimeMillis() + timeoutMs;
		while (true) {
			JsonNode run = getRun(id);
			if (!run.get("state").asText().equals("RUNNING")) {
				return run;
			}
			assertTrue(System.currentTimeMillis() < deadline, "run " + id + " still RUNNING after " + timeoutMs + " ms");
			Thread.sleep(15);
		}
	}

	private static JsonNode machine(JsonNode run, String slotKey) {
		for (JsonNode m : run.get("machines")) {
			if (m.get("slotKey").asText().equals(slotKey)) {
				return m;
			}
		}
		throw new AssertionError("no slot " + slotKey);
	}

	private static List<String> slotKeys(JsonNode run) {
		List<String> keys = new ArrayList<>();
		run.get("machines").forEach(m -> keys.add(m.get("slotKey").asText()));
		return keys;
	}

	private static List<Integer> ints(JsonNode run, String field) {
		List<Integer> values = new ArrayList<>();
		run.get("machines").forEach(m -> values.add(m.get("result").get(field).asInt()));
		return values;
	}

	// ---- AC-5 ----

	@Test
	void ac5AFullRunFinishesAboutOneSecondLaterWithTheResultsOfTable72() throws Exception {
		long start = System.nanoTime();
		JsonNode created = postOk(ac5(100));
		assertEquals("RUNNING", created.get("state").asText());
		assertEquals("", created.get("failureReason").asText());
		assertEquals(6, created.get("machines").size());
		assertTrue(created.get("fullSimulation").asBoolean());
		long id = created.get("simulationId").asLong();

		JsonNode run = awaitEnd(id, 10_000);
		long elapsedMs = (System.nanoTime() - start) / 1_000_000;
		assertTrue(elapsedMs >= 400 && elapsedMs < 5000, "finished after " + elapsedMs + " ms");
		assertEquals("FINISHED", run.get("state").asText());
		assertEquals("", run.get("failureReason").asText());
		assertEquals(144, run.get("totalConsumption").asLong());
		assertEquals(24, run.get("avgConsumption").asLong());
		assertEquals(6, run.get("countMachines").asInt());
		assertTrue(run.get("duration").asLong() >= 1, "at least 1 s at the end");

		assertEquals(List.of("sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing", "highBay"), slotKeys(run));
		assertEquals(List.of(2, 2, 2, 2, 2, 2), ints(run, "processedPackagesCount"));
		assertEquals(List.of(9000, 14000, 8000, 14000, 28500, 23200), ints(run, "simulatedDurationMs"));
		assertEquals(List.of(16, 24, 12, 24, 36, 32), ints(run, "consumption"));
		double[] throughput = { 800.0, 514.3, 900.0, 514.3, 252.6, 310.3 };
		double sum = 0;
		int i = 0;
		for (JsonNode m : run.get("machines")) {
			JsonNode r = m.get("result");
			assertEquals(throughput[i], r.get("throughput").asDouble(), 0.1, m.get("slotKey").asText());
			assertEquals(0, r.get("errorCount").asInt());
			assertEquals(0, r.get("downtimeMs").asLong());
			assertTrue(r.get("duration").asLong() >= 1, "slot duration is at least 1");
			long expectedReal = r.get("simulatedDurationMs").asLong() / 100;
			assertTrue(Math.abs(r.get("realDurationMs").asLong() - expectedReal) <= 1000, "real duration of " + m.get("slotKey"));
			assertEquals("FINALIZING", m.get("currentState").asText());
			assertFalse(m.get("running").asBoolean());
			sum += r.get("throughput").asDouble();
			i++;
		}
		assertEquals(548.6, sum / 6, 0.1, "average throughput computed from the results");
		assertEquals(12, ints(run, "processedPackagesCount").stream().mapToInt(Integer::intValue).sum());
	}

	// ---- AC-6 ----

	@Test
	void ac6APartialRunOfTwoSlotsFinishesAboutSixSecondsLater() throws Exception {
		long start = System.nanoTime();
		JsonNode created = postOk(body("AC-6", 10, "sortingLine,highBay", 2, 3, 0, 0, 2, 0, "COLOR_SORTED", 0));
		assertFalse(created.get("fullSimulation").asBoolean());
		long id = created.get("simulationId").asLong();
		JsonNode run = awaitEnd(id, 20_000);
		long elapsedMs = (System.nanoTime() - start) / 1_000_000;
		assertTrue(elapsedMs >= 5000 && elapsedMs <= 8000, "finished after " + elapsedMs + " ms");
		assertEquals("FINISHED", run.get("state").asText());
		assertEquals(List.of("sortingLine", "highBay"), slotKeys(run));
		JsonNode sorting = machine(run, "sortingLine").get("result");
		assertEquals(5, sorting.get("processedPackagesCount").asInt());
		assertEquals(21_000, sorting.get("simulatedDurationMs").asLong());
		assertEquals(40, sorting.get("consumption").asLong());
		assertEquals(857.1, sorting.get("throughput").asDouble(), 0.1);
		JsonNode bay = machine(run, "highBay").get("result");
		assertEquals(5, bay.get("processedPackagesCount").asInt());
		assertEquals(59_600, bay.get("simulatedDurationMs").asLong());
		assertEquals(80, bay.get("consumption").asLong());
		assertEquals(302.0, bay.get("throughput").asDouble(), 0.1);
		assertEquals(120, run.get("totalConsumption").asLong());
		assertEquals(60, run.get("avgConsumption").asLong());
		assertEquals(2, run.get("countMachines").asInt());
		assertEquals(579.6, (sorting.get("throughput").asDouble() + bay.get("throughput").asDouble()) / 2, 0.1);
		// both slots worked in parallel: the run took about the longer slot, not the sum (59.6 s / 10 + 21 s / 10 = 8 s)
		assertTrue(run.get("duration").asLong() >= 5 && run.get("duration").asLong() <= 8);
		// slot durations: whole seconds of real time (21 s / 10 and 59.6 s / 10), set when the slot ended
		assertTrue(sorting.get("duration").asLong() >= 2 && sorting.get("duration").asLong() <= 3, "sorting line duration " + sorting.get("duration"));
		assertTrue(bay.get("duration").asLong() >= 5 && bay.get("duration").asLong() <= 7, "high bay duration " + bay.get("duration"));
		assertTrue(Math.abs(sorting.get("realDurationMs").asLong() - 2100) <= 1000);
		assertTrue(Math.abs(bay.get("realDurationMs").asLong() - 5960) <= 1000);
	}

	// ---- AC-7 ----

	@Test
	void ac7AFullRunThatFailsInTheFirstSlotLeavesTheOthersInInit() throws Exception {
		JsonNode created = postOk(body("AC-7", 100, "full", 1, 0, 100, 100, 2, 10, "COLOR_SORTED", 0));
		JsonNode run = awaitEnd(created.get("simulationId").asLong(), 10_000);
		assertEquals("FAILED", run.get("state").asText());
		assertTrue(List.of("sortingLine: Component broke down, maintenance required", "sortingLine: Not enough power")
				.contains(run.get("failureReason").asText()), run.get("failureReason").asText());
		assertEquals(6, run.get("machines").size());
		JsonNode sorting = machine(run, "sortingLine");
		JsonNode r = sorting.get("result");
		assertEquals(0, r.get("processedPackagesCount").asInt());
		assertEquals(0, r.get("errorCount").asInt());
		assertEquals(500, r.get("simulatedDurationMs").asLong());
		assertEquals(2, r.get("consumption").asLong());
		assertEquals(0.0, r.get("throughput").asDouble());
		assertEquals("ERROR", sorting.get("currentState").asText());
		assertFalse(sorting.get("running").asBoolean());
		for (String key : List.of("vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing", "highBay")) {
			JsonNode m = machine(run, key);
			assertEquals("INIT", m.get("currentState").asText(), key);
			assertTrue(m.get("result").isNull(), key);
			assertFalse(m.get("running").asBoolean(), key);
		}
		assertEquals(2, run.get("totalConsumption").asLong());
		assertEquals(1, run.get("countMachines").asInt());
		assertEquals(2, run.get("avgConsumption").asLong());
	}

	// ---- AC-8 ----

	@Test
	void ac8AConveyorBeltWithRecoverableErrorsFailsAfterAboutAThirdOfASecond() throws Exception {
		long start = System.nanoTime();
		JsonNode created = postOk(body("AC-8", 100, "conveyorBelt", 1, 0, 100, 0, 2, 10, "COLOR_SORTED", 0));
		JsonNode run = awaitEnd(created.get("simulationId").asLong(), 10_000);
		long elapsedMs = (System.nanoTime() - start) / 1_000_000;
		assertTrue(elapsedMs >= 200 && elapsedMs < 3000, "failed after " + elapsedMs + " ms");
		assertEquals("FAILED", run.get("state").asText());
		assertTrue(List.of("conveyorBelt: Recalibration needed", "conveyorBelt: Overheated").contains(run.get("failureReason").asText()));
		JsonNode r = machine(run, "conveyorBelt").get("result");
		assertEquals(3, r.get("errorCount").asInt());
		assertEquals(30_000, r.get("downtimeMs").asLong());
		assertEquals(1_500, r.get("simulatedDurationMs").asLong());
		assertEquals(12, r.get("consumption").asLong());
		assertEquals(0, r.get("processedPackagesCount").asInt());
		assertEquals(0.0, r.get("throughput").asDouble());
		assertTrue(Math.abs(r.get("realDurationMs").asLong() - 315) <= 1000);
	}

	// ---- PER-3, agreement with the model ----

	private static final String NOISY = "sortingLine,vacuumGripper-1,multiProcessing";

	@Test
	void resultsExceptRealDurationsDoNotDependOnTheSpeed() throws Exception {
		JsonNode slow = awaitEnd(postOk(body("slow", 500, NOISY, 5, 5, 30, 10, 2, 1, "RANDOM", 42)).get("simulationId").asLong(), 30_000);
		JsonNode fast = awaitEnd(postOk(body("fast", 5000, NOISY, 5, 5, 30, 10, 2, 1, "RANDOM", 42)).get("simulationId").asLong(), 30_000);
		assertEquals(slow.get("state"), fast.get("state"));
		assertEquals(slow.get("failureReason"), fast.get("failureReason"));
		assertEquals(slow.get("totalConsumption"), fast.get("totalConsumption"));
		assertEquals(slow.get("avgConsumption"), fast.get("avgConsumption"));
		assertEquals(slow.get("countMachines"), fast.get("countMachines"));
		for (JsonNode m : slow.get("machines")) {
			JsonNode a = m.get("result");
			JsonNode b = machine(fast, m.get("slotKey").asText()).get("result");
			for (String field : List.of("processedPackagesCount", "errorCount", "downtimeMs", "simulatedDurationMs", "consumption", "throughput")) {
				assertEquals(a.get(field), b.get(field), m.get("slotKey").asText() + "." + field);
			}
			assertEquals(m.get("currentState"), machine(fast, m.get("slotKey").asText()).get("currentState"));
		}
	}

	private void assertAgrees(JsonNode run, RunResult oracle) {
		assertEquals(oracle.status().name(), run.get("state").asText());
		assertEquals(oracle.failureReason(), run.get("failureReason").asText());
		assertEquals(oracle.totalConsumption(), run.get("totalConsumption").asLong());
		assertEquals(oracle.countMachines(), run.get("countMachines").asInt());
		assertEquals(oracle.avgConsumption(), run.get("avgConsumption").asLong());
		for (SlotResult expected : oracle.results()) {
			JsonNode m = machine(run, expected.slotKey());
			JsonNode r = m.get("result");
			String at = expected.slotKey();
			assertEquals(expected.processed(), r.get("processedPackagesCount").asInt(), at);
			assertEquals(expected.errorCount(), r.get("errorCount").asInt(), at);
			assertEquals(expected.downtimeMs(), r.get("downtimeMs").asLong(), at);
			assertEquals(expected.plantDurationMs(), r.get("simulatedDurationMs").asLong(), at);
			assertEquals(expected.consumptionWh(), r.get("consumption").asLong(), at);
			assertEquals(expected.throughput(), r.get("throughput").asDouble(), 1e-9, at);
			assertEquals(expected.currentState(), m.get("currentState").asText(), at);
		}
	}

	@Test
	void aThreadedPartialRunAgreesWithTheReferenceRunner() throws Exception {
		SimConfig cfg = SimConfig.defaults().withSpeed(2000).withWorkpieces(5, 5).withOrder(PackageOrder.RANDOM).withErrors(30, 10)
				.withRetries(2, 1).withSeed(42);
		JsonNode run = awaitEnd(postOk(body("oracle partial", 2000, NOISY, 5, 5, 30, 10, 2, 1, "RANDOM", 42)).get("simulationId").asLong(), 30_000);
		assertAgrees(run, ModelRunner.runPartial(cfg, List.of("sortingLine", "vacuumGripper-1", "multiProcessing")));
	}

	@Test
	void aThreadedFullRunAgreesWithTheReferenceRunnerAlsoWhenItFailsEarly() throws Exception {
		SimConfig failing = SimConfig.defaults().withWorkpieces(5, 5).withOrder(PackageOrder.RANDOM).withErrors(30, 10).withRetries(2, 1).withSeed(42);
		JsonNode run = awaitEnd(postOk(body("oracle full", 3000, "full", 5, 5, 30, 10, 2, 1, "RANDOM", 42)).get("simulationId").asLong(), 30_000);
		assertAgrees(run, ModelRunner.runFull(failing));
		// and one that runs through all six slots
		SimConfig calm = SimConfig.defaults().withWorkpieces(4, 4).withOrder(PackageOrder.RANDOM).withErrors(5, 0).withRetries(8, 1).withSeed(7);
		JsonNode full = awaitEnd(postOk(body("oracle calm", 3000, "full", 4, 4, 5, 0, 8, 1, "RANDOM", 7)).get("simulationId").asLong(), 30_000);
		RunResult oracle = ModelRunner.runFull(calm);
		assertEquals(RunResult.Status.FINISHED, oracle.status(), "the calm configuration should finish");
		assertAgrees(full, oracle);
		assertEquals(6, full.get("countMachines").asInt());
	}

	// ---- seeds ----

	@Test
	void aSeedOfZeroDrawsARandomSeedAndAGivenSeedIsKept() throws Exception {
		JsonNode a = postOk(body("seed a", 100000, "highBay", 1, 1, 0, 0, 2, 0, "COLOR_SORTED", 0));
		JsonNode b = postOk(body("seed b", 100000, "highBay", 1, 1, 0, 0, 2, 0, "COLOR_SORTED", 0));
		long seedA = a.get("config").get("randomSeed").asLong();
		long seedB = b.get("config").get("randomSeed").asLong();
		assertTrue(seedA >= 1 && seedA <= Integer.MAX_VALUE, "seed " + seedA);
		assertTrue(seedB >= 1 && seedB <= Integer.MAX_VALUE);
		assertNotEquals(seedA, seedB, "two drawn seeds are not equal (probability 1 in 2^31)");
		for (JsonNode m : a.get("machines")) {
			assertEquals(seedA, m.get("config").get("randomSeed").asLong(), "the slot copies hold the run's seed");
		}
		JsonNode given = postOk(body("seed c", 100000, "highBay", 1, 1, 0, 0, 2, 0, "COLOR_SORTED", 777));
		assertEquals(777, given.get("config").get("randomSeed").asLong());
		assertEquals(777, given.get("machines").get(0).get("config").get("randomSeed").asLong());
		awaitEnd(a.get("simulationId").asLong(), 10_000);
		awaitEnd(b.get("simulationId").asLong(), 10_000);
		awaitEnd(given.get("simulationId").asLong(), 10_000);
	}

	// ---- several runs, mid-run view ----

	@Test
	void severalRunsCanBeActiveAtTheSameTime() throws Exception {
		List<Long> ids = new ArrayList<>();
		for (int i = 0; i < 3; i++) {
			ids.add(postOk(ac5(20)).get("simulationId").asLong());
		}
		int maxRunning = 0;
		long deadline = System.currentTimeMillis() + 2000;
		while (System.currentTimeMillis() < deadline) {
			int running = 0;
			for (long id : ids) {
				running += getRun(id).get("state").asText().equals("RUNNING") ? 1 : 0;
			}
			maxRunning = Math.max(maxRunning, running);
			Thread.sleep(20);
		}
		assertTrue(maxRunning >= 2, "at most " + maxRunning + " runs were RUNNING at once");
		for (long id : ids) {
			JsonNode run = awaitEnd(id, 30_000);
			assertEquals("FINISHED", run.get("state").asText());
			assertEquals(144, run.get("totalConsumption").asLong());
		}
	}

	@Test
	void aFullRunStartsItsSlotsOneAfterAnother() throws Exception {
		long id = postOk(ac5(20)).get("simulationId").asLong();
		boolean sawOnlyFirst = false;
		boolean sawSecondRunning = false;
		long deadline = System.currentTimeMillis() + 20_000;
		JsonNode run;
		while (!(run = getRun(id)).get("state").asText().equals("FINISHED")) {
			assertTrue(System.currentTimeMillis() < deadline);
			JsonNode first = run.get("machines").get(0);
			JsonNode second = run.get("machines").get(1);
			if (first.get("running").asBoolean() && !first.get("result").isNull() && second.get("result").isNull()) {
				sawOnlyFirst = true;
				for (int i = 1; i < 6; i++) {
					assertEquals("INIT", run.get("machines").get(i).get("currentState").asText());
					assertTrue(run.get("machines").get(i).get("result").isNull());
				}
				assertEquals(6, run.get("countMachines").asInt(), "the slot count while running");
			}
			if (second.get("running").asBoolean()) {
				sawSecondRunning = true;
				assertFalse(first.get("running").asBoolean(), "the first slot has ended when the second runs");
				assertEquals(2, first.get("result").get("processedPackagesCount").asInt(), "the first slot processed both workpieces");
			}
			Thread.sleep(10);
		}
		assertTrue(sawOnlyFirst, "never saw the first slot alone");
		assertTrue(sawSecondRunning, "never saw the second slot run");
		assertEquals(6, run.get("countMachines").asInt());
	}

	// ---- API behaviour ----

	@Test
	void theListHoldsAllRunsInIdOrderAndAnUnknownIdIs404() throws Exception {
		long a = postOk(body("list a", 100000, "highBay", 1, 0, 0, 0, 2, 0, "COLOR_SORTED", 1)).get("simulationId").asLong();
		long b = postOk(body("list b", 100000, "highBay", 1, 0, 0, 0, 2, 0, "COLOR_SORTED", 1)).get("simulationId").asLong();
		awaitEnd(a, 10_000);
		awaitEnd(b, 10_000);
		JsonNode list = MAPPER.readTree(mvc.perform(get("/api/simulations")).andExpect(status().isOk()).andReturn().getResponse().getContentAsString());
		List<Long> ids = new ArrayList<>();
		list.forEach(r -> ids.add(r.get("simulationId").asLong()));
		assertTrue(ids.contains(a) && ids.contains(b));
		assertEquals(ids.stream().sorted().toList(), ids, "ascending by id");
		assertTrue(ids.indexOf(a) < ids.indexOf(b));
		JsonNode summary = list.get(ids.indexOf(a));
		assertEquals(List.of("simulationId", "name", "state", "failureReason", "fullSimulation", "machineKeys", "startTime",
				"duration", "totalConsumption", "avgConsumption", "countMachines"), fieldNames(summary));
		mvc.perform(get("/api/simulations/9999999")).andExpect(status().isNotFound());
		mvc.perform(get("/api/simulations/abc")).andExpect(status().isNotFound());
	}

	private static List<String> fieldNames(JsonNode node) {
		List<String> names = new ArrayList<>();
		node.fieldNames().forEachRemaining(names::add);
		return names;
	}

	@Test
	void anInvalidRequestGives400WithAMessageAndCreatesNoRun() throws Exception {
		int before = jdbc.queryForObject("SELECT COUNT(*) FROM simulation", Integer.class);
		for (String bad : List.of("{\"simulationName\":\"\",\"simulationSpeed\":1,\"allMachines\":true}",
				"{\"simulationName\":\"A\",\"simulationSpeed\":1,\"allMachines\":false}",
				"{\"simulationName\":\"A\",\"simulationSpeed\":1,\"allMachines\":true,\"errorChancePercent\":101}",
				"{\"simulationName\":\"A\",\"simulationSpeed\":1,\"allMachines\":true,\"redPackagesCount\":0,\"bluePackagesCount\":0}",
				"not json", "[]", "")) {
			String response = mvc.perform(post("/api/simulations").contentType(MediaType.APPLICATION_JSON).content(bad))
					.andExpect(status().isBadRequest()).andReturn().getResponse().getContentAsString();
			assertFalse(MAPPER.readTree(response).get("message").asText().isBlank(), bad);
		}
		assertEquals(before, jdbc.queryForObject("SELECT COUNT(*) FROM simulation", Integer.class));
	}

	@Test
	void machineKeysAreStoredExactlyAsSentAndIgnoredForAFullRun() throws Exception {
		JsonNode partial = postOk(body("keys", 100000, " highBay, sortingLine ", 1, 1, 0, 0, 2, 0, "COLOR_SORTED", 5));
		assertEquals(" highBay, sortingLine ", partial.get("machineKeys").asText());
		assertEquals(List.of("sortingLine", "highBay"), slotKeys(partial));
		String fullJson = "{\"simulationName\":\"F\",\"simulationSpeed\":100000,\"allMachines\":true,\"machineKeys\":\"anything, goes\"}";
		JsonNode full = postOk(fullJson);
		assertEquals("anything, goes", full.get("machineKeys").asText());
		assertEquals(6, full.get("machines").size());
		awaitEnd(partial.get("simulationId").asLong(), 10_000);
		awaitEnd(full.get("simulationId").asLong(), 20_000);
	}

	// ---- ING-7, persistence ----

	@Test
	void aRunNeverChangesAMonitoredMachine() throws Exception {
		String before = mvc.perform(get("/api/machines")).andReturn().getResponse().getContentAsString();
		awaitEnd(postOk(ac5(1000)).get("simulationId").asLong(), 20_000);
		String after = mvc.perform(get("/api/machines")).andReturn().getResponse().getContentAsString();
		assertEquals(before, after);
	}

	@Test
	void everythingOfARunIsPersistedAndStaysAfterTheRun() throws Exception {
		long id = postOk(ac5(1000)).get("simulationId").asLong();
		JsonNode run = awaitEnd(id, 20_000);
		assertEquals(1, jdbc.queryForObject("SELECT COUNT(*) FROM sim_config WHERE simulation_id = ?", Integer.class, id));
		assertEquals(6, jdbc.queryForObject("SELECT COUNT(*) FROM sim_machine WHERE simulation_id = ?", Integer.class, id));
		assertEquals(6, jdbc.queryForObject("SELECT COUNT(*) FROM sim_config c JOIN sim_machine m ON c.sim_machine_id = m.id "
				+ "WHERE m.simulation_id = ? AND c.process_name IS NOT NULL", Integer.class, id));
		assertEquals(List.of("sortItem", "takeItemOffSortingLine", "transportItem", "takeItemOffConveyorBelt", "handleItem", "insertItem"),
				jdbc.queryForList("SELECT c.process_name FROM sim_config c JOIN sim_machine m ON c.sim_machine_id = m.id "
						+ "WHERE m.simulation_id = ? ORDER BY m.slot_index", String.class, id));
		assertEquals(6, jdbc.queryForObject("SELECT COUNT(*) FROM sim_machine_result r JOIN sim_machine m ON r.sim_machine_id = m.id "
				+ "WHERE m.simulation_id = ?", Integer.class, id));
		Map<String, Object> row = jdbc.queryForMap("SELECT * FROM simulation WHERE simulation_id = ?", id);
		assertEquals("FINISHED", row.get("STATE"));
		assertEquals(144L, ((Number) row.get("TOTAL_CONSUMPTION")).longValue());
		assertEquals(6, ((Number) row.get("COUNT_MACHINES")).intValue());
		assertEquals(0.01, jdbc.queryForObject("SELECT error_chance + 0.01 FROM sim_config WHERE simulation_id = ?", Double.class, id), 1e-9);
		// the API shows what the database holds, and the run is still listed
		assertEquals(run, getRun(id));
		JsonNode list = MAPPER.readTree(mvc.perform(get("/api/simulations")).andReturn().getResponse().getContentAsString());
		boolean listed = false;
		for (JsonNode s : list) {
			listed |= s.get("simulationId").asLong() == id;
		}
		assertTrue(listed);
	}

	@Test
	void theConfigurationIsStoredWithChancesAsFractionsAndTheRecoveryTimeInMilliseconds() throws Exception {
		JsonNode run = postOk(body("config", 100000, "conveyorBelt", 3, 4, 25, 50, 6, 7, "RANDOM", 99));
		JsonNode c = run.get("config");
		assertEquals(100000, c.get("speedModifier").asInt());
		assertEquals(0.25, c.get("errorChance").asDouble(), 1e-9);
		assertEquals(0.5, c.get("nonRecoverableErrorChance").asDouble(), 1e-9);
		assertEquals(6, c.get("maxRetriesPerPackage").asInt());
		assertEquals(7000, c.get("errorRecoveryTimeMs").asLong());
		assertEquals(3, c.get("redPackagesCount").asInt());
		assertEquals(4, c.get("bluePackagesCount").asInt());
		assertEquals("RANDOM", c.get("packageOrder").asText());
		assertEquals("transportItem", run.get("machines").get(0).get("config").get("processName").asText());
		assertTrue(c.get("processName").isNull());
		awaitEnd(run.get("simulationId").asLong(), 30_000);
	}

	@Test
	void internalAttributesAreServedPerSlotType() throws Exception {
		JsonNode run = awaitEnd(postOk(ac5(1000)).get("simulationId").asLong(), 20_000);
		assertTrue(machine(run, "sortingLine").get("attributes").isEmpty());
		assertTrue(machine(run, "conveyorBelt").get("attributes").isEmpty());
		assertEquals(List.of("itemGrabbed"), fieldNames(machine(run, "vacuumGripper-1").get("attributes")));
		assertEquals(List.of("ovenLight", "itemInOven", "sawRunning", "turntablePosition"), fieldNames(machine(run, "multiProcessing").get("attributes")));
		JsonNode bay = machine(run, "highBay").get("attributes");
		assertEquals(List.of("itemOnCantilever", "cranePosition", "storedItems"), fieldNames(bay));
		assertEquals(2, bay.get("storedItems").asInt());
		assertEquals("HOME", bay.get("cranePosition").asText());
		assertFalse(machine(run, "vacuumGripper-2").get("attributes").get("itemGrabbed").asBoolean());
	}

	// ---- PER-4 ----

	@Test
	void perFourAGripperProcessesAThousandWorkpiecesInUnderThreeSecondsAtSpeed10000() throws Exception {
		long start = System.nanoTime();
		JsonNode created = postOk(body("PER-4", 10000, "vacuumGripper-1", 500, 500, 0, 0, 2, 0, "COLOR_SORTED", 0));
		JsonNode run = awaitEnd(created.get("simulationId").asLong(), 10_000);
		long wallMs = (System.nanoTime() - start) / 1_000_000;
		JsonNode r = machine(run, "vacuumGripper-1").get("result");
		assertEquals("FINISHED", run.get("state").asText());
		assertEquals(1000, r.get("processedPackagesCount").asInt());
		assertEquals(7_000_000, r.get("simulatedDurationMs").asLong());
		assertTrue(r.get("realDurationMs").asLong() < 3000, "the slot took " + r.get("realDurationMs").asLong() + " ms");
		assertTrue(wallMs < 4000, "the run took " + wallMs + " ms");
		System.out.println("PER-4: 1000 workpieces (7,000 s plant time) in " + r.get("realDurationMs").asLong() + " ms at speed 10000");
	}

	// ---- shutdown ----

	@Test
	void shuttingTheServiceDownReleasesRunsThatAreWaiting() throws Exception {
		SimulationService own = new SimulationService(repository);
		own.start();
		RunRequest slow = RunRequestParser.parse(MAPPER.readTree(ac5(1))); // would take about 97 s
		long id = own.create(slow).simulationId();
		Thread.sleep(300);
		assertEquals("RUNNING", repository.findSummary(id).orElseThrow().state());
		long start = System.nanoTime();
		own.stop();
		assertTrue((System.nanoTime() - start) / 1_000_000 < 2500, "stop returns within the join time of 2 s");
		long deadline = System.currentTimeMillis() + 3000;
		while (repository.findSummary(id).orElseThrow().state().equals("RUNNING") && System.currentTimeMillis() < deadline) {
			Thread.sleep(20);
		}
		assertNotEquals("RUNNING", repository.findSummary(id).orElseThrow().state(), "the released run must not stay RUNNING");
	}

	// ---- robustness ----

	@Test
	void anExceptionInARunEndsItAsFailedAndNeverLeavesItRunning() throws Exception {
		service.setPacerFactory((startNanos, speed, stop) -> new Pacer() {
			@Override
			public boolean advanceTo(long modelTimeMs) {
				throw new IllegalStateException("boom");
			}

			@Override
			public boolean stopped() {
				return false;
			}
		});
		try {
			JsonNode full = awaitEnd(postOk(ac5(100)).get("simulationId").asLong(), 10_000);
			assertEquals("FAILED", full.get("state").asText());
			assertEquals("Internal error: boom", full.get("failureReason").asText());
			JsonNode partial = awaitEnd(postOk(body("boom", 100, "sortingLine,highBay", 1, 1, 0, 0, 2, 0, "COLOR_SORTED", 0)).get("simulationId").asLong(), 10_000);
			assertEquals("FAILED", partial.get("state").asText());
			assertTrue(partial.get("failureReason").asText().startsWith("Internal error: "));
		} finally {
			service.setPacerFactory(PacerFactory.REAL);
		}
		// the service still works afterwards
		assertEquals("FINISHED", awaitEnd(postOk(ac5(100000)).get("simulationId").asLong(), 20_000).get("state").asText());
	}
}
