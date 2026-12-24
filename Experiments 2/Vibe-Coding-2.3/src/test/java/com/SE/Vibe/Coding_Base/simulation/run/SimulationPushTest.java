package com.SE.Vibe.Coding_Base.simulation.run;

import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimulationView;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.concurrent.TimeUnit;
import javax.websocket.ContainerProvider;
import javax.websocket.WebSocketContainer;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.web.server.LocalServerPort;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;
import org.springframework.web.socket.handler.TextWebSocketHandler;

/** `simulation` and `simulationLog` messages over /ws (PER-5, GEN-2). */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = "spring.datasource.url=jdbc:h2:mem:sim-push")
class SimulationPushTest {

	private record Received(long nanos, JsonNode json) {
		String type() {
			return json.get("type").asText();
		}

		JsonNode data() {
			return json.get("data");
		}
	}

	private static final class Client extends TextWebSocketHandler {
		final List<Received> messages = Collections.synchronizedList(new ArrayList<>());
		WebSocketSession session;
		private final ObjectMapper mapper = new ObjectMapper();

		@Override
		protected void handleTextMessage(WebSocketSession s, TextMessage m) throws Exception {
			messages.add(new Received(System.nanoTime(), mapper.readTree(m.getPayload())));
		}

		List<Received> ofType(String type, long simulationId) {
			synchronized (messages) {
				return messages.stream().filter(r -> r.type().equals(type) && r.data().get("simulationId").asLong() == simulationId).toList();
			}
		}
	}

	@LocalServerPort
	int port;
	@Autowired
	SimulationService service;

	private Client client;

	private Client connect() throws Exception {
		client = new Client();
		// the Tomcat client closes the session for text messages over 8 KB by default; log windows are bigger
		WebSocketContainer container = ContainerProvider.getWebSocketContainer();
		container.setDefaultMaxTextMessageBufferSize(2_000_000);
		client.session = new StandardWebSocketClient(container).doHandshake(client, "ws://localhost:" + port + "/ws").get(5, TimeUnit.SECONDS);
		return client;
	}

	@AfterEach
	void close() throws Exception {
		if (client != null && client.session != null && client.session.isOpen()) {
			client.session.close();
		}
	}

	private void awaitEnded(long id) throws Exception {
		long end = System.nanoTime() + 30_000_000_000L;
		while (System.nanoTime() < end) {
			if (!service.get(id).state().equals("RUNNING")) {
				Thread.sleep(300); // let the last pushes arrive
				return;
			}
			Thread.sleep(20);
		}
		throw new AssertionError("run did not end");
	}

	@Test
	void simulationMessagesArriveAtTheStartDuringTheRunAndAtTheEnd() throws Exception {
		Client c = connect();
		SimulationView started = RunTestSupport.start(service, RunTestSupport.AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":40"));
		long id = started.simulationId();
		awaitEnded(id);
		List<Received> runs = c.ofType("simulation", id);
		assertTrue(runs.size() >= 4, "start, ticks and end, got " + runs.size());
		assertEquals("RUNNING", runs.get(0).data().get("state").asText(), "the first message is the start");
		Received last = runs.get(runs.size() - 1);
		assertEquals("FINISHED", last.data().get("state").asText());
		assertEquals(144, last.data().get("totalConsumption").asLong());
		long running = runs.stream().filter(r -> r.data().get("state").asText().equals("RUNNING")).count();
		assertTrue(running >= 3, "messages during the run: " + running);
		// no logs inside the pushed run
		for (Received r : runs) {
			for (JsonNode slot : r.data().get("simMachines")) {
				assertFalse(slot.has("actionLog"), "the simulation message carries no log");
			}
			assertTrue(r.data().has("simConfig") && r.data().has("countMachines"));
		}
		// the ticks keep their pace: while running, messages come at most about a second apart
		for (int i = 1; i < runs.size(); i++) {
			double gap = (runs.get(i).nanos() - runs.get(i - 1).nanos()) / 1e9;
			assertTrue(gap < 1.0, "gap " + gap + " s between simulation messages");
		}
	}

	@Test
	void progressIsVisibleInTheMessagesWhileRunning() throws Exception {
		Client c = connect();
		long id = RunTestSupport.start(service, RunTestSupport.AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":40")).simulationId();
		awaitEnded(id);
		List<Integer> started = new ArrayList<>();
		for (Received r : c.ofType("simulation", id)) {
			int n = 0;
			for (JsonNode slot : r.data().get("simMachines")) {
				if (!slot.get("result").isNull()) {
					n++;
				}
			}
			started.add(n);
		}
		assertEquals(6, started.get(started.size() - 1).intValue());
		assertEquals(0, started.get(0).intValue());
		for (int i = 1; i < started.size(); i++) {
			assertTrue(started.get(i) >= started.get(i - 1), "started slots never go back: " + started);
		}
	}

	@Test
	void logWindowsArriveEverySecondAndOnceMoreAtTheSlotEnd() throws Exception {
		Client c = connect();
		String json = "{\"simulationName\":\"L\",\"allMachines\":false,\"machineKeys\":\"conveyorBelt\",\"simulationSpeed\":40,"
				+ "\"redPackagesCount\":30,\"bluePackagesCount\":30,\"verboseLog\":true}";
		long id = RunTestSupport.start(service, json).simulationId();
		awaitEnded(id);
		List<Received> logs = c.ofType("simulationLog", id);
		assertTrue(logs.size() >= 3, "log windows during and at the end of the slot: " + logs.size());
		int previous = 0;
		for (Received r : logs) {
			assertEquals("conveyorBelt", r.data().get("slotKey").asText());
			assertTrue(r.data().has("simMachineId"));
			int size = r.data().get("lines").size();
			assertTrue(size >= previous, "windows only grow until the cap: " + previous + " -> " + size);
			assertTrue(size <= 400);
			previous = size;
		}
		Received last = logs.get(logs.size() - 1);
		JsonNode lines = last.data().get("lines");
		assertTrue(lines.get(lines.size() - 1).asText().endsWith("Slot finished: 60/60 workpieces"), "the last window is complete");
		// never more than 5 s apart (in fact about 1 s) while new lines exist
		for (int i = 1; i < logs.size() - 1; i++) {
			double gap = (logs.get(i).nanos() - logs.get(i - 1).nanos()) / 1e9;
			assertTrue(gap < 2.5, "gap " + gap + " s between log messages");
			assertTrue(gap > 0.7, "log windows are sent about once a second, gap " + gap + " s");
		}
	}

	@Test
	void aQuietSlotSendsOnlyItsFinalWindow() throws Exception {
		Client c = connect();
		long id = RunTestSupport.start(service, RunTestSupport.AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":40")).simulationId();
		awaitEnded(id);
		for (String key : List.of("sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing", "highBay")) {
			List<Received> forSlot = c.ofType("simulationLog", id).stream().filter(r -> r.data().get("slotKey").asText().equals(key)).toList();
			assertFalse(forSlot.isEmpty(), key + " sends its window at its end");
			JsonNode lines = forSlot.get(forSlot.size() - 1).data().get("lines");
			assertTrue(lines.get(lines.size() - 1).asText().endsWith("Slot finished: 2/2 workpieces"), key);
		}
		// the conveyor belt logs nothing but its end (not verbose): nothing is sent while it works, so every window
		// it sends already holds its end line (a tick may repeat the complete window once, right at the end)
		List<Received> belt = c.ofType("simulationLog", id).stream().filter(r -> r.data().get("slotKey").asText().equals("conveyorBelt")).toList();
		assertTrue(belt.size() >= 1 && belt.size() <= 2, "messages " + belt.size());
		for (Received r : belt) {
			assertEquals(1, r.data().get("lines").size());
			assertTrue(r.data().get("lines").get(0).asText().endsWith("Slot finished: 2/2 workpieces"));
		}
	}

	@Test
	void aStopIsPushedAsAFailedRunWithTheStopLine() throws Exception {
		Client c = connect();
		long id = RunTestSupport.start(service, RunTestSupport.AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":1")).simulationId();
		Thread.sleep(700);
		service.stop(id);
		Thread.sleep(400);
		List<Received> runs = c.ofType("simulation", id);
		Received last = runs.get(runs.size() - 1);
		assertEquals("FAILED", last.data().get("state").asText());
		assertEquals("Stopped by user", last.data().get("failureReason").asText());
		List<Received> logs = c.ofType("simulationLog", id).stream().filter(r -> r.data().get("slotKey").asText().equals("sortingLine")).toList();
		JsonNode lines = logs.get(logs.size() - 1).data().get("lines");
		assertTrue(lines.get(lines.size() - 1).asText().endsWith("Stopped by user"));
	}

	@Test
	void runsWithoutConnectedClientsStillWork() throws Exception {
		long id = RunTestSupport.start(service, RunTestSupport.AC5.replace("\"simulationSpeed\":100", "\"simulationSpeed\":10000")).simulationId();
		awaitEnded(id);
		assertEquals("FINISHED", service.get(id).state());
	}
}
