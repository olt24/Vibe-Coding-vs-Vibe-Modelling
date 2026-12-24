package com.SE.Vibe.Coding_Base.live;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;
import java.util.function.Predicate;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.run.StoredRuns;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.web.server.LocalServerPort;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketHttpHeaders;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;
import org.springframework.web.socket.handler.TextWebSocketHandler;

/** The WebSocket of the running application, with a real client. */
@Timeout(60)
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT, properties = "ftdt.test.context=live-socket")
class LiveSocketTest {

	private static final List<String> PROCESS_ORDER = List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01",
			"VacuumGripper01", "MultiProcessing01", "HighBay01");

	@LocalServerPort
	private int port;

	@Autowired
	private MessageProcessor processor;

	@Autowired
	private TestRestTemplate http;

	@Autowired
	private Database database;

	private final ObjectMapper json = new ObjectMapper();
	private final List<WebSocketSession> sessions = new ArrayList<>();

	@AfterEach
	void closeSessions() throws Exception {
		for (WebSocketSession session : sessions) {
			session.close();
		}
	}

	@Test
	void sendsAllTwinsAndTheActivityOnConnect() throws Exception {
		Client client = connect();

		JsonNode twins = client.next("liveTwins", Duration.ofSeconds(5));
		// Exactly what the HTTP API says.
		assertEquals(json.readTree(http.getForObject("/api/twins", String.class)), twins);

		JsonNode activity = client.next("activity", Duration.ofSeconds(5));
		assertEquals(PROCESS_ORDER, texts(activity, "machineName"));
		assertTrue(activity.get(0).get("running").isArray());
	}

	@Test
	void pushesOnlyTheChangedTwinWithinASecond() throws Exception {
		Client client = connect();
		client.next("liveTwins", Duration.ofSeconds(5));

		long sentAt = System.nanoTime();
		send("VacuumGripper01", "vacuumSensRotEncoderCounter", "2690");
		JsonNode changed = client.next("liveTwins", Duration.ofSeconds(1));

		assertTrue(System.nanoTime() - sentAt < Duration.ofSeconds(1).toNanos());
		assertEquals(List.of("VacuumGripper01"), texts(changed, "machineName"));
		assertEquals(343.5294117647059, changed.get(0).get("attributes").get("rotation").asDouble(), 1e-12);
	}

	@Test
	void sendsNothingForAMessageThatOnlyRenewsTheTimestamp() throws Exception {
		send("HighBay01", "isExecuting", "true");
		Thread.sleep(400);
		Client client = connect();
		client.next("liveTwins", Duration.ofSeconds(5));

		send("HighBay01", "isExecuting", "true");
		send("HighBay01", "highbayActUp", "false");

		assertEquals(0, client.countDuring("liveTwins", Duration.ofMillis(800)));
	}

	@Test
	void sendsActivityEverySecondIncludingTheTimeBeforeAnyoneWasConnected() throws Exception {
		send("SortingLine01", "isExecuting", "true");
		Thread.sleep(2_300); // nobody is connected
		send("SortingLine01", "isExecuting", "false");
		Thread.sleep(1_100);

		Client client = connect();
		JsonNode history = client.next("activity", Duration.ofSeconds(5)).get(0).get("running");

		long running = 0;
		for (JsonNode sample : history) {
			running += sample.asBoolean() ? 1 : 0;
		}
		assertTrue(running >= 2 && running <= 3, "running samples: " + history);
		assertEquals(false, history.get(history.size() - 1).asBoolean());

		int updates = client.countDuring("activity", Duration.ofMillis(3_100));
		assertTrue(updates >= 2 && updates <= 4, updates + " activity messages in 3.1 s");
	}

	@Test
	void ignoresWhateverAClientSends() throws Exception {
		Client client = connect();
		client.next("liveTwins", Duration.ofSeconds(5));
		String twinsBefore = http.getForObject("/api/twins", String.class);

		client.session.sendMessage(new TextMessage("{\"type\":\"liveTwins\",\"data\":[]}"));
		client.session.sendMessage(new TextMessage("not even JSON"));

		assertTrue(client.countDuring("activity", Duration.ofMillis(2_200)) >= 1, "still served");
		assertTrue(client.session.isOpen());
		assertEquals(twinsBefore, http.getForObject("/api/twins", String.class));
		assertEquals(0, processor.counts().received());
	}

	@Test
	void sendsTheRunFirstOnConnectWithAndWithoutARun() throws Exception {
		List<String> expected = List.of("run", "liveTwins", "activity", "tracking");
		assertEquals(expected, firstTypes(connect(), 4));

		startRun(StoredRuns.json(600, 1, "1.0"));
		assertEquals(expected, firstTypes(connect(), 4));
		http.postForEntity("/api/simulation/stop", null, String.class);
	}

	private List<String> firstTypes(Client client, int count) throws Exception {
		List<String> types = new ArrayList<>();
		for (int i = 0; i < count; i++) {
			String text = client.received.poll(5, TimeUnit.SECONDS);
			assertNotNull(text, "only " + types);
			types.add(json.readTree(text).get("type").asText());
		}
		return types;
	}

	@Test
	void pushesTheRunStatusOfTheApiOnConnectAndWhileARunIsActive() throws Exception {
		Client before = connect();
		// Without a run: exactly what the API says, and once only.
		JsonNode idle = before.next("run", Duration.ofSeconds(5));
		JsonNode idleStatus = json.readTree(http.getForObject("/api/simulation", String.class));
		assertTrue(idle.get("machines").isNull(), idle.toString());
		assertEquals(null, idleStatus.get("machines"), "the API has no such field");
		assertEquals(idleStatus, ((ObjectNode) idle.deepCopy()).without("machines"));
		assertEquals(0, before.countDuring("run", Duration.ofMillis(700)));

		long id = startRun(StoredRuns.json(600, 1, "1.0"));
		assertEquals(id, before.next("run", Duration.ofSeconds(1)).get("runId").asLong(), "started elsewhere");
		int updates = before.countDuring("run", Duration.ofSeconds(2));
		assertTrue(updates >= 8 && updates <= 12, updates + " run messages in 2 s");

		Client during = connect();
		JsonNode pushed = during.next("run", Duration.ofSeconds(5));
		JsonNode asked = json.readTree(http.getForObject("/api/simulation", String.class));
		assertEquals(null, asked.get("machines"), "the API has no such field, also during a run");
		List<String> expected = new ArrayList<>(names(asked));
		expected.add("machines");
		assertEquals(expected, names(pushed));
		assertEquals(PROCESS_ORDER, texts(pushed.get("machines"), "machineName"));
		for (JsonNode machine : pushed.get("machines")) {
			assertEquals(List.of("machineName", "state", "stateName", "heldPackage", "heatLevel", "overloadPercent",
					"overheatingCounter"), names(machine));
		}
		for (String fixed : List.of("running", "runId", "parameters", "totalSimulatedSeconds", "expectedPackages")) {
			assertEquals(asked.get(fixed), pushed.get(fixed), fixed);
		}
		assertEquals(asked.get("elapsedSimulatedSeconds").asDouble(), pushed.get("elapsedSimulatedSeconds").asDouble(),
				1.0, "at s = 1 they are less than a second apart");
		http.postForEntity("/api/simulation/stop", null, String.class);
	}

	@Test
	void showsTheLineAtTheStartOfARunAndSendsItsActivityApartFromTheLiveOne() throws Exception {
		send("HighBay01", "isExecuting", "true");
		long id = startRun(StoredRuns.json(600, 1, "1.0"));

		Client client = connect();
		JsonNode machines = client.next("run", Duration.ofSeconds(5)).get("machines");
		// At s = 1 the sorting line is still in its first activity, of 5.28 s.
		assertEquals(json.readTree("{\"machineName\":\"SortingLine01\",\"state\":\"RUNNING\",\"stateName\":"
				+ "\"Running\",\"heldPackage\":{\"id\":0,\"colour\":"
				+ machines.get(0).get("heldPackage").get("colour") + "},\"heatLevel\":0,\"overloadPercent\":0.0,"
				+ "\"overheatingCounter\":0}"), machines.get(0));
		for (int i = 1; i < 6; i++) {
			assertEquals("IDLE", machines.get(i).get("state").asText(), machines.get(i).toString());
			assertTrue(machines.get(i).get("heldPackage").isNull(), machines.get(i).toString());
		}

		Thread.sleep(2_200);
		JsonNode activity = connect().next("activity", Duration.ofSeconds(5));
		JsonNode sorting = activity.get(0);
		assertEquals(id, sorting.get("simulated").get("runId").asLong());
		JsonNode samples = sorting.get("simulated").get("running");
		assertTrue(samples.size() >= 2 && samples.size() <= 3, samples.toString());
		assertEquals(true, samples.get(0).asBoolean());
		// Live: only the high bay has been running, before and during the run.
		assertEquals(false, sorting.get("running").get(sorting.get("running").size() - 1).asBoolean());
		JsonNode highBay = activity.get(5);
		assertEquals(true, highBay.get("running").get(highBay.get("running").size() - 1).asBoolean());
		assertEquals(false, highBay.get("simulated").get("running").get(0).asBoolean());

		http.postForEntity("/api/simulation/stop", null, String.class);
		assertTrue(connect().next("activity", Duration.ofSeconds(5)).get(0).get("simulated").isNull());
	}

	@Test
	void pushesThePackageTrackingOfAnActiveRunAndNullWithoutOne() throws Exception {
		Client before = connect();
		assertTrue(before.next("tracking", Duration.ofSeconds(5)).isNull());
		assertEquals(0, before.countDuring("tracking", Duration.ofMillis(700)));

		long id = startRun(StoredRuns.json(600, 500, "1.0"));
		Client during = connect();
		during.next("tracking", Duration.ofSeconds(5));
		JsonNode tracking = during.next("tracking", Duration.ofSeconds(2));
		assertEquals(List.of("runId", "packages", "packagesPerColour", "averageLeadTimeSeconds", "realThroughput"),
				names(tracking));
		assertEquals(id, tracking.get("runId").asLong());
		assertEquals(List.of("id", "colour", "machine", "progressPercent"), names(tracking.get("packages").get(0)));
		assertEquals(List.of("RED", "BLUE", "WHITE"), names(tracking.get("packagesPerColour")));
		int messages = during.countDuring("tracking", Duration.ofMillis(2_500));
		assertTrue(messages >= 4 && messages <= 6, messages + " tracking messages in 2.5 s");

		http.postForEntity("/api/simulation/stop", null, String.class);
		before.countDuring("tracking", Duration.ofMillis(600));
		assertEquals(0, before.countDuring("tracking", Duration.ofMillis(1_200)));
	}

	@Test
	void announcesAStoredRunAfterAStatusWithoutItWhetherStoppedOrEndingByItself() throws Exception {
		Client client = connect();
		client.next("run", Duration.ofSeconds(5));

		long stopped = startRun(StoredRuns.json(600, 1, "1.0"));
		client.next("run", Duration.ofSeconds(1));
		http.postForEntity("/api/simulation/stop", null, String.class);
		assertAnnounced(client, stopped);

		// 1 simulated minute at s = 100 are 0.6 s.
		long byItself = startRun(StoredRuns.json(1, 100, "1.0"));
		assertAnnounced(client, byItself);
		assertEquals(0, client.countDuring("run", Duration.ofMillis(700)), "nothing more after the end");
		assertEquals(0, connect().countDuring("runEnded", Duration.ofMillis(700)), "nor for a later client");
	}

	/** Reads up to the next runEnded: it is for this run, the status before it is idle, the results are there. */
	private void assertAnnounced(Client client, long runId) throws Exception {
		JsonNode lastStatus = null;
		JsonNode message;
		do {
			String text = client.received.poll(5, TimeUnit.SECONDS);
			assertNotNull(text, "no runEnded");
			message = json.readTree(text);
			if (message.get("type").asText().equals("run")) {
				lastStatus = message.get("data");
			}
		}
		while (!message.get("type").asText().equals("runEnded"));
		assertEquals(json.readTree("{\"runId\":" + runId + "}"), message.get("data"));
		assertEquals(6, StoredRuns.select(database, "SELECT * FROM machine_result WHERE run_id = ?", runId).size());
		assertNotNull(lastStatus);
		assertEquals(false, lastStatus.get("running").asBoolean(), "the status before it: " + lastStatus);
	}

	private long startRun(String parameters) throws Exception {
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.APPLICATION_JSON);
		String answer = http.postForObject("/api/simulation/start", new HttpEntity<>(parameters, headers), String.class);
		JsonNode id = json.readTree(answer).get("runId");
		assertNotNull(id, answer);
		return id.asLong();
	}

	private static List<String> names(JsonNode object) {
		List<String> names = new ArrayList<>();
		object.fieldNames().forEachRemaining(names::add);
		return names;
	}

	@Test
	void acceptsItsOwnOriginAndRefusesOthers() throws Exception {
		assertNotNull(connect("http://localhost:" + port).next("liveTwins", Duration.ofSeconds(5)));

		for (String foreign : List.of("http://evil.example", "http://localhost:" + (port + 1), "null")) {
			ExecutionException refused = assertThrows(ExecutionException.class, () -> connect(foreign), foreign);
			assertTrue(String.valueOf(refused.getCause()).contains("403"), refused.getCause().toString());
		}
	}

	private Client connect() throws Exception {
		return connect(null);
	}

	private Client connect(String origin) throws Exception {
		Client client = new Client();
		WebSocketHttpHeaders headers = new WebSocketHttpHeaders();
		if (origin != null) {
			headers.setOrigin(origin);
		}
		client.session = new StandardWebSocketClient()
				.doHandshake(client, headers, URI.create("ws://localhost:" + port + "/ws"))
				.get(10, TimeUnit.SECONDS);
		sessions.add(client.session);
		return client;
	}

	private void send(String machine, String signal, String value) {
		processor.process("PLC/Island 1/Station/" + machine + "/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}

	private static List<String> texts(JsonNode list, String field) {
		List<String> result = new ArrayList<>();
		list.forEach(element -> result.add(element.get(field).asText()));
		return result;
	}

	private final class Client extends TextWebSocketHandler {

		private final BlockingQueue<String> received = new LinkedBlockingQueue<>();
		private WebSocketSession session;

		@Override
		protected void handleTextMessage(WebSocketSession from, TextMessage message) {
			received.add(message.getPayload());
		}

		/** The data of the next message of this type; messages of other types are skipped. */
		JsonNode next(String type, Duration within) throws Exception {
			JsonNode found = poll(type, System.nanoTime() + within.toNanos(), message -> true);
			assertNotNull(found, "no " + type + " message within " + within);
			return found;
		}

		int countDuring(String type, Duration period) throws Exception {
			long end = System.nanoTime() + period.toNanos();
			int count = 0;
			while (poll(type, end, message -> true) != null) {
				count++;
			}
			return count;
		}

		private JsonNode poll(String type, long deadline, Predicate<JsonNode> accept) throws Exception {
			while (true) {
				String text = received.poll(deadline - System.nanoTime(), TimeUnit.NANOSECONDS);
				if (text == null) {
					return null;
				}
				JsonNode message = json.readTree(text);
				if (message.get("type").asText().equals(type) && accept.test(message.get("data"))) {
					return message.get("data");
				}
			}
		}
	}
}
