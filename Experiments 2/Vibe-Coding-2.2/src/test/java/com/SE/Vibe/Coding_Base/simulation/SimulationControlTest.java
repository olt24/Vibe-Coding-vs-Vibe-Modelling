package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;

/** Stop, restart and action logs (SIM-6, SIM-7, MOD-7, PER-5, AC-6, AC-9, AC-10) through the REST API. */
@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:simcontroltest;DB_CLOSE_DELAY=-1")
@AutoConfigureMockMvc
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_CLASS)
class SimulationControlTest {

	static final ObjectMapper MAPPER = new ObjectMapper();
	static final String STAMP = "\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}\\.\\d{3} .+";

	@Autowired
	MockMvc mvc;

	// ---- helpers ----

	private static String body(String name, int speed, String mode, int red, int blue, int errorPct, int nonRecPct, int retries,
			int recoverySec, String order, long seed, boolean verbose) {
		String modePart = mode.equals("full") ? "\"allMachines\":true" : "\"allMachines\":false,\"machineKeys\":\"" + mode + "\"";
		return "{\"simulationName\":\"" + name + "\",\"simulationSpeed\":" + speed + "," + modePart
				+ ",\"redPackagesCount\":" + red + ",\"bluePackagesCount\":" + blue + ",\"errorChancePercent\":" + errorPct
				+ ",\"nonRecoverableErrorChancePercent\":" + nonRecPct + ",\"maxRetriesPerPackage\":" + retries
				+ ",\"errorRecoveryTimeSec\":" + recoverySec + ",\"packageOrder\":\"" + order + "\",\"randomSeed\":" + seed
				+ ",\"verboseLog\":" + verbose + "}";
	}

	private JsonNode postOk(String json) throws Exception {
		return MAPPER.readTree(mvc.perform(post("/api/simulations").contentType(MediaType.APPLICATION_JSON).content(json))
				.andExpect(status().isCreated()).andReturn().getResponse().getContentAsString());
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

	private JsonNode stopOk(long id) throws Exception {
		return MAPPER.readTree(mvc.perform(post("/api/simulations/" + id + "/stop")).andExpect(status().isOk())
				.andReturn().getResponse().getContentAsString());
	}

	private static JsonNode machine(JsonNode run, String slotKey) {
		for (JsonNode m : run.get("machines")) {
			if (m.get("slotKey").asText().equals(slotKey)) {
				return m;
			}
		}
		throw new AssertionError("no slot " + slotKey);
	}

	private static List<String> log(JsonNode run, String slotKey) {
		List<String> lines = new ArrayList<>();
		machine(run, slotKey).get("actionLog").forEach(l -> lines.add(l.asText()));
		return lines;
	}

	private static long count(List<String> lines, String contains) {
		return lines.stream().filter(l -> l.contains(contains)).count();
	}

	private static long stopLines(JsonNode run) {
		long n = 0;
		for (JsonNode m : run.get("machines")) {
			for (JsonNode l : m.get("actionLog")) {
				if (l.asText().endsWith(" Stopped by user")) {
					n++;
				}
			}
		}
		return n;
	}

	// ---- logs ----

	@Test
	void ac6HasExactlyTwoToolSwapLinesAndTimestampedLines() throws Exception {
		JsonNode created = postOk(body("AC-6", 100, "sortingLine,highBay", 2, 3, 0, 0, 2, 0, "COLOR_SORTED", 0, false));
		JsonNode run = awaitEnd(created.get("simulationId").asLong(), 20_000);
		assertEquals("FINISHED", run.get("state").asText());
		List<String> sorting = log(run, "sortingLine");
		assertEquals(2, count(sorting, "Tool swap to"));
		assertTrue(sorting.get(0).endsWith("Tool swap to red for workpiece 1 (+500 ms)"), sorting.get(0));
		assertEquals(2, count(sorting, "Tool swap to blue for workpiece 3 (+500 ms)") + count(sorting, "Tool swap to red"));
		assertTrue(sorting.get(sorting.size() - 1).endsWith(" Slot finished: 5/5 workpieces"));
		for (String line : sorting) {
			assertTrue(line.matches(STAMP), line);
		}
		List<String> highBay = log(run, "highBay");
		assertEquals(3, count(highBay, "Colour surcharge for blue workpiece"));
		assertEquals(0, count(highBay, "started") + count(highBay, " State "));
		assertTrue(highBay.get(highBay.size() - 1).endsWith(" Slot finished: 5/5 workpieces"));
	}

	@Test
	void verboseLogsAddOneLinePerWorkpieceAndPerState() throws Exception {
		JsonNode created = postOk(body("verbose", 1000, "conveyorBelt", 1, 1, 0, 0, 2, 0, "COLOR_SORTED", 0, true));
		List<String> lines = log(awaitEnd(created.get("simulationId").asLong(), 20_000), "conveyorBelt");
		assertEquals(2, count(lines, "started"));
		assertTrue(lines.get(0).endsWith(" Workpiece 1 (red) started"), lines.get(0));
		assertEquals(6, count(lines, " State "));
		assertEquals(9, lines.size());
	}

	@Test
	void errorsRetriesAndFatalErrorsAreAlwaysLogged() throws Exception {
		JsonNode created = postOk(body("errors", 1000, "conveyorBelt", 1, 0, 100, 0, 1, 1, "COLOR_SORTED", 5, false));
		JsonNode run = awaitEnd(created.get("simulationId").asLong(), 20_000);
		assertEquals("FAILED", run.get("state").asText());
		List<String> lines = log(run, "conveyorBelt");
		assertEquals(2, count(lines, "Error on workpiece 1: "));
		assertEquals(1, count(lines, "Retry 1 of 1 for workpiece 1"));
		assertEquals(1, count(lines, "Fatal error: "));
		assertTrue(lines.get(lines.size() - 1).endsWith(" Slot ended: 0/1 workpieces"));
	}

	@Test
	void aLongLogIsCutToFourHundredLinesWithOneCorrectSkippedLine() throws Exception {
		JsonNode created = postOk(body("long", 10000, "multiProcessing,highBay", 500, 500, 0, 0, 2, 0, "COLOR_SORTED", 0, true));
		JsonNode run = awaitEnd(created.get("simulationId").asLong(), 20_000);
		assertEquals("FINISHED", run.get("state").asText());
		// multiProcessing: red 1 + 9 + surcharge, blue 1 + 9; highBay: red 1 + 8, blue 1 + 8 + surcharge; plus the end line
		long multiTotal = 500 * 11 + 500 * 10 + 1;
		long highTotal = 500 * 9 + 500 * 10 + 1;
		List<String> multi = log(run, "multiProcessing");
		List<String> high = log(run, "highBay");
		assertEquals(400, multi.size());
		assertEquals(400, high.size());
		assertEquals((multiTotal - 399) + " lines skipped", multi.get(0));
		assertEquals((highTotal - 399) + " lines skipped", high.get(0));
		assertEquals(1, count(multi, "lines skipped"));
		assertTrue(multi.get(399).endsWith(" Slot finished: 1000/1000 workpieces"));
		assertTrue(high.get(399).endsWith(" Slot finished: 1000/1000 workpieces"));
	}

	@Test
	void perFourStaysUnderThreeSecondsWithVerboseLogging() throws Exception {
		JsonNode created = postOk(body("PER-4 verbose", 10000, "vacuumGripper-1", 500, 500, 0, 0, 2, 0, "COLOR_SORTED", 0, true));
		JsonNode run = awaitEnd(created.get("simulationId").asLong(), 10_000);
		JsonNode r = machine(run, "vacuumGripper-1").get("result");
		assertEquals(1000, r.get("processedPackagesCount").asInt());
		assertTrue(r.get("realDurationMs").asLong() < 3000, "the slot took " + r.get("realDurationMs").asLong() + " ms");
		assertEquals(400, log(run, "vacuumGripper-1").size());
		System.out.println("PER-4 verbose: 1000 workpieces in " + r.get("realDurationMs").asLong() + " ms");
	}

	@Test
	void aSlotThatHasNotStartedHasAnEmptyLog() throws Exception {
		JsonNode created = postOk(body("empty", 1, "full", 1, 1, 0, 0, 2, 0, "COLOR_SORTED", 0, false));
		long id = created.get("simulationId").asLong();
		for (JsonNode m : created.get("machines")) {
			assertEquals(0, m.get("actionLog").size());
		}
		stopOk(id);
	}

	// ---- stop ----

	@Test
	void ac10AStopAfterFiveSecondsEndsTheRunWithinASecond() throws Exception {
		JsonNode created = postOk(body("AC-10", 1, "full", 1, 1, 0, 0, 2, 0, "COLOR_SORTED", 0, false));
		long id = created.get("simulationId").asLong();
		Thread.sleep(5000);
		long t0 = System.nanoTime();
		JsonNode stopped = stopOk(id);
		long ms = (System.nanoTime() - t0) / 1_000_000;
		assertTrue(ms < 1000, "the stop took " + ms + " ms");
		assertEquals("FAILED", stopped.get("state").asText());
		assertEquals("Stopped by user", stopped.get("failureReason").asText());
		JsonNode sorting = machine(stopped, "sortingLine");
		assertEquals("ERROR", sorting.get("currentState").asText());
		assertFalse(sorting.get("running").asBoolean());
		assertEquals(0, sorting.get("result").get("duration").asLong());
		assertTrue(sorting.get("result").get("simulatedDurationMs").asLong() > 0);
		for (String key : List.of("vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing", "highBay")) {
			assertEquals("INIT", machine(stopped, key).get("currentState").asText());
			assertTrue(machine(stopped, key).get("result").isNull());
		}
		assertEquals(1, stopped.get("countMachines").asInt());
		List<String> lines = log(stopped, "sortingLine");
		assertTrue(lines.get(lines.size() - 1).endsWith(" Stopped by user"));
		assertTrue(lines.get(lines.size() - 2).matches(".* Slot ended: \\d/2 workpieces"), lines.get(lines.size() - 2));
		assertEquals(1, stopLines(stopped));
		// what GET shows later is the same, and the run stays listed
		JsonNode later = getRun(id);
		assertEquals("Stopped by user", later.get("failureReason").asText());
		assertEquals(lines, log(later, "sortingLine"));
		assertTrue(later.get("duration").asLong() >= 5);
	}

	@Test
	void aStopEndsAWaitForErrorRecoveryWithinASecond() throws Exception {
		JsonNode created = postOk(body("recovery", 1, "conveyorBelt", 1, 0, 100, 0, 5, 60, "COLOR_SORTED", 0, false));
		long id = created.get("simulationId").asLong();
		Thread.sleep(1200);
		long t0 = System.nanoTime();
		JsonNode stopped = stopOk(id);
		assertTrue((System.nanoTime() - t0) / 1_000_000 < 1000);
		assertEquals("Stopped by user", stopped.get("failureReason").asText());
		assertEquals(1, machine(stopped, "conveyorBelt").get("result").get("errorCount").asInt());
		assertEquals(1, stopLines(stopped));
	}

	@Test
	void aStoppedPartialRunLogsTheStopOnlyInTheLastRunningSlotInLineOrder() throws Exception {
		JsonNode created = postOk(body("partial stop", 1, "highBay,multiProcessing", 1, 1, 0, 0, 2, 0, "COLOR_SORTED", 0, false));
		long id = created.get("simulationId").asLong();
		Thread.sleep(800);
		JsonNode stopped = stopOk(id);
		assertEquals("FAILED", stopped.get("state").asText());
		assertEquals("Stopped by user", stopped.get("failureReason").asText());
		List<String> multi = log(stopped, "multiProcessing");
		List<String> high = log(stopped, "highBay");
		assertTrue(multi.get(multi.size() - 1).contains(" Slot ended: "), multi.toString());
		assertTrue(high.get(high.size() - 1).endsWith(" Stopped by user"), high.toString());
		assertTrue(high.get(high.size() - 2).contains(" Slot ended: "), high.toString());
		assertEquals(1, stopLines(stopped));
		assertEquals("ERROR", machine(stopped, "multiProcessing").get("currentState").asText());
		assertEquals("ERROR", machine(stopped, "highBay").get("currentState").asText());
	}

	@Test
	void aStopOverridesTheReasonOfAnEarlierSlotFailure() throws Exception {
		// find a seed where the conveyor belt fails permanently soon and the high bay would work on for seconds
		int seed = 0;
		for (int s = 1; s < 5000 && seed == 0; s++) {
			RunResult r = ModelRunner.runPartial(new SimConfig(1, 20, 100, 0, 0, 1, 0, PackageOrder.COLOR_SORTED, s, false),
					List.of("conveyorBelt", "highBay"));
			SlotResult belt = r.results().get(0);
			SlotResult bay = r.results().get(1);
			if (belt.outcome() == SlotOutcome.FAILED && belt.modelTimeMs() < 3000 && bay.outcome() == SlotOutcome.COMPLETED) {
				seed = s;
			}
		}
		assertNotEquals(0, seed, "no suitable seed");
		long id = postOk(body("override", 5, "conveyorBelt,highBay", 1, 0, 20, 100, 0, 0, "COLOR_SORTED", seed, false))
				.get("simulationId").asLong();
		Thread.sleep(1000);
		JsonNode before = getRun(id);
		assertEquals("RUNNING", before.get("state").asText());
		assertEquals("ERROR", machine(before, "conveyorBelt").get("currentState").asText());
		assertTrue(machine(before, "highBay").get("running").asBoolean());
		JsonNode stopped = stopOk(id);
		assertEquals("FAILED", stopped.get("state").asText());
		assertEquals("Stopped by user", stopped.get("failureReason").asText());
		assertEquals(1, stopLines(stopped));
		List<String> high = log(stopped, "highBay");
		assertTrue(high.get(high.size() - 1).endsWith(" Stopped by user"));
		assertFalse(log(stopped, "conveyorBelt").stream().anyMatch(l -> l.endsWith(" Stopped by user")));
	}

	@Test
	void stoppingAnEndedRunIs409AndChangesNothingAndAnUnknownRunIs404() throws Exception {
		JsonNode created = postOk(body("ended", 1000, "conveyorBelt", 1, 1, 0, 0, 2, 0, "COLOR_SORTED", 0, false));
		long id = created.get("simulationId").asLong();
		JsonNode run = awaitEnd(id, 10_000);
		mvc.perform(post("/api/simulations/" + id + "/stop")).andExpect(status().isConflict())
				.andExpect(jsonPath("$.message").isNotEmpty());
		JsonNode after = getRun(id);
		assertEquals("FINISHED", after.get("state").asText());
		assertEquals(run, after);
		mvc.perform(post("/api/simulations/987654/stop")).andExpect(status().isNotFound())
				.andExpect(jsonPath("$.message").isNotEmpty());
		mvc.perform(post("/api/simulations/abc/stop")).andExpect(status().isNotFound());
	}

	// ---- restart ----

	@Test
	void ac9TwoRunsWithSeed42AndARestartAgree() throws Exception {
		String json = body("AC-9", 10000, "full", 4, 4, 15, 20, 2, 5, "RANDOM", 42, false);
		JsonNode a = awaitEnd(postOk(json).get("simulationId").asLong(), 30_000);
		JsonNode b = awaitEnd(postOk(json).get("simulationId").asLong(), 30_000);
		JsonNode restartResponse = MAPPER.readTree(mvc.perform(post("/api/simulations/" + a.get("simulationId").asLong() + "/restart"))
				.andExpect(status().isCreated()).andReturn().getResponse().getContentAsString());
		assertEquals("RUNNING", restartResponse.get("state").asText());
		JsonNode c = awaitEnd(restartResponse.get("simulationId").asLong(), 30_000);
		assertNotEquals(a.get("simulationId"), c.get("simulationId"));
		assertEquals("AC-9", c.get("name").asText());
		assertEquals(42, c.get("config").get("randomSeed").asLong());
		assertTrue(c.get("fullSimulation").asBoolean());
		assertSameOutcome(a, b);
		assertSameOutcome(a, c);
		// the old run is kept
		assertEquals(a.get("state"), getRun(a.get("simulationId").asLong()).get("state"));
	}

	private static void assertSameOutcome(JsonNode x, JsonNode y) {
		assertEquals(x.get("state"), y.get("state"));
		assertEquals(x.get("failureReason"), y.get("failureReason"));
		assertEquals(x.get("totalConsumption"), y.get("totalConsumption"));
		assertEquals(x.get("countMachines"), y.get("countMachines"));
		for (JsonNode m : x.get("machines")) {
			JsonNode other = machine(y, m.get("slotKey").asText());
			assertEquals(m.get("currentState"), other.get("currentState"));
			if (m.get("result").isNull()) {
				assertTrue(other.get("result").isNull());
				continue;
			}
			for (String f : List.of("processedPackagesCount", "errorCount", "downtimeMs", "simulatedDurationMs", "consumption")) {
				assertEquals(m.get("result").get(f), other.get("result").get(f), m.get("slotKey").asText() + " " + f);
			}
		}
	}

	@Test
	void aRestartOfAPartialRunKeepsTheModeTheMachineKeysAsSentAndTheRandomSeed() throws Exception {
		JsonNode first = awaitEnd(postOk(body("partial", 10000, " highBay , conveyorBelt", 2, 2, 10, 0, 2, 1, "COLOR_SORTED", 0, true))
				.get("simulationId").asLong(), 20_000);
		long seed = first.get("config").get("randomSeed").asLong();
		assertTrue(seed >= 1);
		JsonNode second = MAPPER.readTree(mvc.perform(post("/api/simulations/" + first.get("simulationId").asLong() + "/restart"))
				.andExpect(status().isCreated()).andReturn().getResponse().getContentAsString());
		JsonNode ended = awaitEnd(second.get("simulationId").asLong(), 20_000);
		assertFalse(ended.get("fullSimulation").asBoolean());
		assertEquals(first.get("machineKeys"), ended.get("machineKeys"));
		assertEquals(seed, ended.get("config").get("randomSeed").asLong());
		assertTrue(ended.get("config").get("verboseLog").asBoolean());
		assertEquals(0.1, ended.get("config").get("errorChance").asDouble(), 1e-9);
		assertEquals(1000, ended.get("config").get("errorRecoveryTimeMs").asLong());
		assertSameOutcome(first, ended);
		assertEquals(log(first, "highBay").size(), log(ended, "highBay").size());
	}

	@Test
	void restartingARunningRunIs409AndCreatesNothingAndAnUnknownRunIs404() throws Exception {
		JsonNode created = postOk(body("busy", 1, "conveyorBelt", 1, 1, 0, 0, 2, 0, "COLOR_SORTED", 0, false));
		long id = created.get("simulationId").asLong();
		int before = MAPPER.readTree(mvc.perform(get("/api/simulations")).andReturn().getResponse().getContentAsString()).size();
		mvc.perform(post("/api/simulations/" + id + "/restart")).andExpect(status().isConflict())
				.andExpect(jsonPath("$.message").isNotEmpty());
		int after = MAPPER.readTree(mvc.perform(get("/api/simulations")).andReturn().getResponse().getContentAsString()).size();
		assertEquals(before, after);
		mvc.perform(post("/api/simulations/987654/restart")).andExpect(status().isNotFound());
		stopOk(id);
		// a stopped run can be restarted
		mvc.perform(post("/api/simulations/" + id + "/restart")).andExpect(status().isCreated());
	}

	@Test
	void aRestartOfAStoppedRunStartsFromTheBeginningWithoutOldLogLines() throws Exception {
		long id = postOk(body("again", 1, "conveyorBelt", 1, 0, 0, 0, 2, 0, "COLOR_SORTED", 0, false)).get("simulationId").asLong();
		Thread.sleep(300);
		stopOk(id);
		JsonNode second = MAPPER.readTree(mvc.perform(post("/api/simulations/" + id + "/restart"))
				.andExpect(status().isCreated()).andReturn().getResponse().getContentAsString());
		assertEquals(0, machine(second, "conveyorBelt").get("actionLog").size());
		assertEquals(0, stopLines(second));
		stopOk(second.get("simulationId").asLong());
	}
}
