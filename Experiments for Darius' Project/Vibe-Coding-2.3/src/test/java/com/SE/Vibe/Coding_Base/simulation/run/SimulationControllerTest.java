package com.SE.Vibe.Coding_Base.simulation.run;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.SE.Vibe.Coding_Base.monitoring.MachineRegistry;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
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
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

/** The REST contract, with its own database so that runs of other tests do not show up. */
@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:sim-api")
@AutoConfigureMockMvc
class SimulationControllerTest {

	private static final String AC5 = "{\"simulationName\":\"AC-5\",\"simulationSpeed\":100,\"allMachines\":true,\"machineKeys\":\"\","
			+ "\"errorChancePercent\":0,\"nonRecoverableErrorChancePercent\":0,\"maxRetriesPerPackage\":2,\"errorRecoveryTimeSec\":10,"
			+ "\"redPackagesCount\":1,\"bluePackagesCount\":1,\"packageOrder\":\"COLOR_SORTED\",\"randomSeed\":0,\"verboseLog\":false}";

	@Autowired
	MockMvc mvc;
	@Autowired
	SimulationService service;
	@Autowired
	MachineRegistry machines;

	private static final ObjectMapper M = new ObjectMapper();

	private JsonNode postOk(String body) throws Exception {
		MvcResult r = mvc.perform(post("/api/simulations").contentType(MediaType.APPLICATION_JSON).content(body))
				.andExpect(status().isCreated()).andReturn();
		return M.readTree(r.getResponse().getContentAsString());
	}

	private JsonNode getRun(long id) throws Exception {
		return M.readTree(mvc.perform(get("/api/simulations/" + id)).andExpect(status().isOk()).andReturn().getResponse().getContentAsString());
	}

	private JsonNode awaitEnd(long id) throws Exception {
		long end = System.nanoTime() + 20_000_000_000L;
		while (System.nanoTime() < end) {
			JsonNode run = getRun(id);
			if (!run.get("state").asText().equals("RUNNING")) {
				return run;
			}
			Thread.sleep(10);
		}
		throw new AssertionError("run did not end");
	}

	private int runCount() throws Exception {
		return M.readTree(mvc.perform(get("/api/simulations")).andReturn().getResponse().getContentAsString()).size();
	}

	private String badRequest(String body) throws Exception {
		int before = runCount();
		MvcResult r = mvc.perform(post("/api/simulations").contentType(MediaType.APPLICATION_JSON).content(body))
				.andExpect(status().isBadRequest()).andReturn();
		assertEquals(before, runCount(), "no run may be created");
		return M.readTree(r.getResponse().getContentAsString()).get("message").asText();
	}

	@Test
	void postStartsARunAndAnswers201WithStateRunning() throws Exception {
		JsonNode run = postOk(AC5);
		assertEquals("RUNNING", run.get("state").asText());
		assertTrue(run.get("simulationId").asLong() > 0);
		assertEquals("AC-5", run.get("name").asText());
		assertTrue(run.get("fullSimulation").asBoolean());
		assertEquals(6, run.get("simMachines").size());
		assertEquals(6, run.get("countMachines").asInt());
		assertEquals(100, run.get("simConfig").get("speedModifier").asInt());
		awaitEnd(run.get("simulationId").asLong());
	}

	@Test
	void getByIdReturnsTheFinishedRunWithTheNamesOfTable51() throws Exception {
		long id = postOk(AC5).get("simulationId").asLong();
		JsonNode run = awaitEnd(id);
		assertEquals("FINISHED", run.get("state").asText());
		assertEquals("", run.get("failureReason").asText());
		assertEquals(144, run.get("totalConsumption").asLong());
		assertEquals(24, run.get("avgConsumption").asLong());
		assertEquals(6, run.get("countMachines").asInt());
		assertTrue(run.get("startTime").asText().matches("\\d{4}-\\d\\d-\\d\\dT.*"));
		assertTrue(run.get("duration").asInt() >= 1);
		JsonNode slot = run.get("simMachines").get(0);
		assertEquals("sortingLine", slot.get("slotKey").asText());
		assertEquals("sortingLine", slot.get("name").asText());
		assertTrue(slot.has("simMachineId"));
		assertTrue(slot.has("currentState") && slot.has("running") && slot.has("internal"));
		assertEquals("sortItem", slot.get("simConfig").get("processName").asText());
		JsonNode r = slot.get("result");
		for (String name : List.of("simMachineResultId", "machineName", "processedPackagesCount", "totalPackagesCount", "errorCount",
				"downtimeMs", "simulatedDurationMs", "realDurationMs", "consumption", "throughput", "duration")) {
			assertTrue(r.has(name), name);
		}
		assertEquals(2, r.get("processedPackagesCount").asInt());
		assertEquals(9000, r.get("simulatedDurationMs").asLong());
		assertEquals(16, r.get("consumption").asLong());
		assertEquals(800.0, r.get("throughput").asDouble(), 0.05);
		assertEquals(2, run.get("simMachines").get(5).get("internal").get("storedItems").asInt());
	}

	@Test
	void chancesAreFractionsAndRecoveryIsInMilliseconds() throws Exception {
		String json = "{\"simulationName\":\"C\",\"allMachines\":false,\"machineKeys\":\"highBay\",\"simulationSpeed\":10000,"
				+ "\"errorChancePercent\":30,\"nonRecoverableErrorChancePercent\":10,\"errorRecoveryTimeSec\":10,\"randomSeed\":5}";
		JsonNode run = postOk(json);
		JsonNode c = run.get("simConfig");
		assertEquals(0.3, c.get("errorChance").asDouble(), 1e-9);
		assertEquals(0.1, c.get("nonRecoverableErrorChance").asDouble(), 1e-9);
		assertEquals(10_000, c.get("errorRecoveryTimeMs").asInt());
		assertEquals(5, c.get("randomSeed").asLong());
		assertFalse(c.has("processName"), "the run's own configuration has no process name");
		assertEquals("highBay", run.get("machineKeys").asText());
		awaitEnd(run.get("simulationId").asLong());
	}

	@Test
	void machineKeysAreReturnedExactlyAsSent() throws Exception {
		JsonNode run = postOk("{\"simulationName\":\"K\",\"machineKeys\":\"highBay,sortingLine\",\"simulationSpeed\":10000}");
		assertEquals("highBay,sortingLine", run.get("machineKeys").asText());
		assertEquals("sortingLine", run.get("simMachines").get(0).get("slotKey").asText());
		assertEquals("highBay", run.get("simMachines").get(1).get("slotKey").asText());
		awaitEnd(run.get("simulationId").asLong());
	}

	@Test
	void missingKeysTakeTheDefaults() throws Exception {
		JsonNode run = postOk("{\"simulationName\":\"D\",\"allMachines\":true}");
		JsonNode c = run.get("simConfig");
		assertEquals(1, c.get("speedModifier").asInt());
		assertEquals(2, c.get("maxRetriesPerPackage").asInt());
		assertEquals(1, c.get("redPackagesCount").asInt());
		assertEquals(1, c.get("bluePackagesCount").asInt());
		assertEquals("COLOR_SORTED", c.get("packageOrder").asText());
		assertEquals(0.0, c.get("errorChance").asDouble());
		assertEquals(0, c.get("errorRecoveryTimeMs").asInt());
		assertFalse(c.get("verboseLog").asBoolean());
		long id = run.get("simulationId").asLong();
		service.activeRun(id).requestStop();
		awaitEnd(id);
	}

	@Test
	void everyRefusalAnswers400WithAMessageAndCreatesNoRun() throws Exception {
		assertTrue(badRequest("{\"simulationName\":\"\",\"allMachines\":true}").contains("simulationName"));
		assertTrue(badRequest("{\"simulationName\":\"X\",\"allMachines\":false,\"machineKeys\":\"\"}").contains("at least one machine"));
		assertTrue(badRequest("{\"simulationName\":\"X\",\"machineKeys\":\"sortingLine,sortingLine\"}").contains("twice"));
		assertTrue(badRequest("{\"simulationName\":\"X\",\"machineKeys\":\"robotArm\"}").contains("robotArm"));
		assertTrue(badRequest("{\"simulationName\":\"X\",\"allMachines\":true,\"errorChancePercent\":101}").contains("errorChancePercent"));
		assertTrue(badRequest("{\"simulationName\":\"X\",\"allMachines\":true,\"redPackagesCount\":-1}").contains("redPackagesCount"));
		assertTrue(badRequest("{\"simulationName\":\"X\",\"allMachines\":true,\"redPackagesCount\":0,\"bluePackagesCount\":0}").contains("workpiece"));
		assertTrue(badRequest("{\"simulationName\":\"X\",\"allMachines\":true,\"simulationSpeed\":0}").contains("simulationSpeed"));
		assertTrue(badRequest("{\"simulationName\":\"X\",\"allMachines\":true,\"simulationSpeed\":1.5}").contains("whole number"));
		assertTrue(badRequest("{\"simulationName\":\"X\",\"allMachines\":true,\"packageOrder\":\"MIXED\"}").contains("packageOrder"));
		assertTrue(badRequest("{\"simulationName\":\"X\",\"allMachines\":true,\"randomSeed\":2147483648}").contains("randomSeed"));
		assertTrue(badRequest("{\"simulationName\":\"X\",\"allMachines\":true,\"errorChancePercent\":\"5\"}").contains("whole number"));
		assertTrue(badRequest("not json").contains("JSON"));
		assertTrue(badRequest("[1,2,3]").contains("JSON object"));
		assertTrue(badRequest("").contains("JSON"));
	}

	@Test
	void anyIntegerSpeedIsAccepted() throws Exception {
		JsonNode run = postOk("{\"simulationName\":\"7\",\"allMachines\":false,\"machineKeys\":\"conveyorBelt\",\"simulationSpeed\":7}");
		assertEquals(7, run.get("simConfig").get("speedModifier").asInt());
		long id = run.get("simulationId").asLong();
		service.activeRun(id).requestStop();
		awaitEnd(id);
	}

	@Test
	void listReturnsAllRunsInAnyStateWithoutTheirSlots() throws Exception {
		long finished = postOk(AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":10000")).get("simulationId").asLong();
		awaitEnd(finished);
		long failed = postOk(AC5.replace("\"errorChancePercent\":0", "\"errorChancePercent\":100")
				.replace("\"nonRecoverableErrorChancePercent\":0", "\"nonRecoverableErrorChancePercent\":100")).get("simulationId").asLong();
		awaitEnd(failed);
		long running = postOk(AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":2")).get("simulationId").asLong();
		JsonNode list = M.readTree(mvc.perform(get("/api/simulations")).andExpect(status().isOk()).andReturn().getResponse().getContentAsString());
		Map<Long, String> states = new java.util.HashMap<>();
		for (JsonNode run : list) {
			states.put(run.get("simulationId").asLong(), run.get("state").asText());
			assertFalse(run.has("simMachines"), "the list has no slots");
			assertTrue(run.has("simConfig") && run.has("totalConsumption") && run.has("countMachines") && run.has("avgConsumption"));
			assertTrue(run.has("startTime") && run.has("duration") && run.has("fullSimulation") && run.has("machineKeys"));
		}
		assertEquals("FINISHED", states.get(finished));
		assertEquals("FAILED", states.get(failed));
		assertEquals("RUNNING", states.get(running));
		service.activeRun(running).requestStop();
		awaitEnd(running);
	}

	@Test
	void unknownIdsAnswer404() throws Exception {
		mvc.perform(get("/api/simulations/987654")).andExpect(status().isNotFound()).andExpect(jsonPath("$.message").exists());
		mvc.perform(get("/api/simulations/abc")).andExpect(status().isNotFound());
	}

	@Test
	void aRunNeverChangesTheMonitoredMachines() throws Exception {
		List<Object> before = snapshot();
		long id = postOk(AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":10000")).get("simulationId").asLong();
		awaitEnd(id);
		assertEquals(before, snapshot());
		String[] states = machines.findAllInLineOrder().stream().map(m -> m.getState().name()).toArray(String[]::new);
		assertEquals(6, states.length);
	}

	private List<Object> snapshot() {
		List<Object> list = new ArrayList<>();
		for (MonitoringMachine m : machines.findAllInLineOrder()) {
			list.add(List.of(m.getState(), m.typeColumns(), m.getTemperature(), m.getRpm(), m.getLastMaintenance()));
		}
		return list;
	}
}
