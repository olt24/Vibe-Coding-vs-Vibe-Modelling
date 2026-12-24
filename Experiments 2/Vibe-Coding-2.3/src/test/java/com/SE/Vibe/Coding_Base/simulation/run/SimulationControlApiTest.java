package com.SE.Vibe.Coding_Base.simulation.run;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

/** The stop and restart endpoints and the action log in the details. */
@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:sim-control-api")
@AutoConfigureMockMvc
class SimulationControlApiTest {

	private static final String SLOW = "{\"simulationName\":\"Slow\",\"allMachines\":true,\"simulationSpeed\":1,\"redPackagesCount\":3,\"bluePackagesCount\":3}";
	private static final String FAST = "{\"simulationName\":\"Fast\",\"allMachines\":true,\"simulationSpeed\":10000,\"redPackagesCount\":1,\"bluePackagesCount\":1}";
	private static final ObjectMapper M = new ObjectMapper();

	@Autowired
	MockMvc mvc;

	private JsonNode postJson(String url, String body, int expectedStatus) throws Exception {
		MvcResult r = mvc.perform(post(url).contentType(MediaType.APPLICATION_JSON).content(body))
				.andExpect(status().is(expectedStatus)).andReturn();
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

	@Test
	void stopOfARunningRunAnswers200WithTheStoppedRun() throws Exception {
		long id = postJson("/api/simulations", SLOW, 201).get("simulationId").asLong();
		Thread.sleep(300);
		long t0 = System.nanoTime();
		JsonNode run = postJson("/api/simulations/" + id + "/stop", "", 200);
		assertTrue((System.nanoTime() - t0) / 1e9 < 1.5);
		assertEquals("FAILED", run.get("state").asText());
		assertEquals("Stopped by user", run.get("failureReason").asText());
		assertEquals(id, run.get("simulationId").asLong());
		JsonNode first = run.get("simMachines").get(0);
		assertEquals("ERROR", first.get("currentState").asText());
		assertEquals(0, first.get("result").get("duration").asInt());
		JsonNode log = first.get("actionLog");
		assertTrue(log.isArray());
		assertTrue(log.get(log.size() - 1).asText().endsWith(" Stopped by user"));
		assertEquals(1, run.get("countMachines").asInt());
		assertEquals(0, run.get("simMachines").get(5).get("actionLog").size());
	}

	@Test
	void stopOfAnEndedRunAnswers409WithAMessageAndChangesNothing() throws Exception {
		long id = postJson("/api/simulations", FAST, 201).get("simulationId").asLong();
		JsonNode before = awaitEnd(id);
		JsonNode answer = postJson("/api/simulations/" + id + "/stop", "", 409);
		assertTrue(answer.get("message").asText().contains("already ended"));
		assertEquals(before, getRun(id));
	}

	@Test
	void stopOfAnUnknownRunAnswers404() throws Exception {
		mvc.perform(post("/api/simulations/987654/stop")).andExpect(status().isNotFound()).andExpect(jsonPath("$.message").exists());
		mvc.perform(post("/api/simulations/987654/restart")).andExpect(status().isNotFound());
	}

	@Test
	void restartAnswers201WithANewRunAndTheSameConfiguration() throws Exception {
		long id = postJson("/api/simulations", FAST.replace("\"allMachines\":true", "\"allMachines\":true,\"errorChancePercent\":25"), 201)
				.get("simulationId").asLong();
		JsonNode old = awaitEnd(id);
		JsonNode again = postJson("/api/simulations/" + id + "/restart", "", 201);
		assertNotEquals(id, again.get("simulationId").asLong());
		assertEquals("RUNNING", again.get("state").asText());
		assertEquals(old.get("name"), again.get("name"));
		assertEquals(old.get("simConfig"), again.get("simConfig"));
		assertEquals(old.get("machineKeys"), again.get("machineKeys"));
		assertEquals(old.get("fullSimulation"), again.get("fullSimulation"));
		JsonNode second = awaitEnd(again.get("simulationId").asLong());
		assertEquals(old.get("state"), second.get("state"));
		assertEquals(old.get("failureReason"), second.get("failureReason"));
		assertEquals(old.get("totalConsumption"), second.get("totalConsumption"));
		assertEquals(old, getRun(id), "the old run stays");
	}

	@Test
	void restartOfARunningRunAnswers409AndCreatesNoRun() throws Exception {
		long id = postJson("/api/simulations", SLOW, 201).get("simulationId").asLong();
		int before = M.readTree(mvc.perform(get("/api/simulations")).andReturn().getResponse().getContentAsString()).size();
		JsonNode answer = postJson("/api/simulations/" + id + "/restart", "", 409);
		assertTrue(answer.get("message").asText().contains("still running"));
		int after = M.readTree(mvc.perform(get("/api/simulations")).andReturn().getResponse().getContentAsString()).size();
		assertEquals(before, after);
		postJson("/api/simulations/" + id + "/stop", "", 200);
	}

	@Test
	void theDetailsHaveActionLogArraysAndTheListHasNoSlots() throws Exception {
		long id = postJson("/api/simulations", FAST, 201).get("simulationId").asLong();
		JsonNode run = awaitEnd(id);
		for (JsonNode slot : run.get("simMachines")) {
			assertTrue(slot.get("actionLog").isArray());
			assertTrue(slot.get("actionLog").size() >= 1);
			String last = slot.get("actionLog").get(slot.get("actionLog").size() - 1).asText();
			assertTrue(last.endsWith("Slot finished: 2/2 workpieces"), last);
		}
		JsonNode list = M.readTree(mvc.perform(get("/api/simulations")).andReturn().getResponse().getContentAsString());
		for (JsonNode summary : list) {
			assertFalse(summary.has("simMachines"));
		}
	}

	@Test
	void aVerboseRunOverFourHundredLinesReturnsExactlyTheWindow() throws Exception {
		String json = "{\"simulationName\":\"Verbose\",\"allMachines\":false,\"machineKeys\":\"vacuumGripper-2\",\"simulationSpeed\":10000,"
				+ "\"redPackagesCount\":100,\"bluePackagesCount\":0,\"verboseLog\":true}";
		long id = postJson("/api/simulations", json, 201).get("simulationId").asLong();
		JsonNode log = awaitEnd(id).get("simMachines").get(0).get("actionLog");
		assertEquals(400, log.size());
		// 100 x (1 + 6) + 1 = 701 lines in total, 701 - 399 = 302 skipped
		assertEquals("302 lines skipped", log.get(0).asText());
	}
}
