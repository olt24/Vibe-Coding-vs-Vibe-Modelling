package com.SE.Vibe.Coding_Base.live;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.io.UncheckedIOException;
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
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketHttpHeaders;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;
import org.springframework.web.socket.handler.AbstractWebSocketHandler;

/** Runs started through the API, as they arrive over the real WebSocket with the production timing. */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@DirtiesContext
class RunPushWebSocketTest {

	private static final ObjectMapper JSON = new ObjectMapper();

	@LocalServerPort
	private int port;

	@Autowired
	private Database database;

	/**
	 * A message about a run.
	 *
	 * @param storedWhenReceived for a {@code runEnded}: whether the database already had the run's end at the
	 * moment the message arrived
	 */
	private record Message(String type, JsonNode data, long atNanos, boolean storedWhenReceived) {
	}

	@Test
	void aShortAndALongerRunArriveAsRunMessagesAndRunEndedOnlyOnceStored() throws Exception {
		BlockingQueue<Message> messages = new LinkedBlockingQueue<>();
		List<JsonNode> activities = new CopyOnWriteArrayList<>();
		List<JsonNode> trackings = new CopyOnWriteArrayList<>();
		WebSocketSession session = new StandardWebSocketClient().doHandshake(new AbstractWebSocketHandler() {

			@Override
			public void afterConnectionEstablished(WebSocketSession established) {
				established.setTextMessageSizeLimit(1 << 20);
			}

			@Override
			protected void handleTextMessage(WebSocketSession from, TextMessage text) {
				long now = System.nanoTime();
				JsonNode message = parse(text.getPayload());
				String type = message.get("type").asText();
				if (type.equals("tracking")) {
					trackings.add(message.get("data"));
				}
				if (type.equals("activity")) {
					activities.add(message.get("data"));
				}
				if (type.startsWith("run")) {
					boolean stored = type.equals("runEnded") && hasEnd(message.get("data").get("runId").asLong());
					messages.add(new Message(type, message.get("data"), now, stored));
				}
			}
		}, new WebSocketHttpHeaders(), URI.create("ws://localhost:" + port + "/ws")).get(10, TimeUnit.SECONDS);
		try {
			Message first = next(messages);
			assertEquals("run", first.type());
			assertEquals(false, first.data().get("running").asBoolean());

			// One simulated minute at speed 500 takes 0.12 s: less than the 200 ms between two sends.
			long shortRun = start(1);
			List<Message> ofShortRun = untilEnded(messages, shortRun);
			assertEnd(ofShortRun, shortRun, 60);

			// Ten minutes take 1.2 s: several sends while it is active.
			long longer = start(10);
			List<Message> ofLongerRun = untilEnded(messages, longer);
			assertEnd(ofLongerRun, longer, 600);
			for (Message message : ofLongerRun) {
				if (message.type().equals("run")) {
					assertSimulatedMachines(message.data());
				}
			}
			List<Message> active = ofLongerRun.stream()
					.filter(message -> message.type().equals("run") && message.data().get("running").asBoolean())
					.toList();
			assertTrue(active.size() >= 3, "only " + active.size() + " messages during 1.2 s");
			for (int i = 1; i < active.size(); i++) {
				assertTrue(active.get(i).data().get("elapsedSimulatedSeconds").asDouble() >= active.get(i - 1).data()
						.get("elapsedSimulatedSeconds").asDouble());
				long apart = (active.get(i).atNanos() - active.get(i - 1).atNanos()) / 1_000_000;
				assertTrue(apart < 600, "two status messages " + apart + " ms apart");
			}
			// And nothing about runs afterwards.
			int trackingsAtTheEnd = trackings.size();
			assertEquals(null, messages.poll(700, TimeUnit.MILLISECONDS));
			assertEquals(trackingsAtTheEnd, trackings.size(), "tracking after the run");
			// The 1.2 s of the longer run hold at least one of the sends every 500 ms.
			List<JsonNode> ofRun = trackings.stream().filter(tracking -> tracking.get("runId").asLong() == longer)
					.toList();
			assertTrue(!ofRun.isEmpty(), "no tracking of the run: " + trackings);
			JsonNode tracking = ofRun.get(ofRun.size() - 1);
			assertTrue(tracking.get("packages").size() >= 1);
			assertEquals(0, tracking.get("packages").get(0).get("id").asInt());
			assertTrue(tracking.has("packagesPerColour") && tracking.has("averageLeadTimeSeconds")
					&& tracking.has("realThroughput"), tracking.toString());
			// Sent when the run started: six entries of that run. After it, the live ones again.
			assertTrue(activities.stream().anyMatch(activity -> activity.size() == 6
					&& activity.findValues("runId").size() == 6 && activity.get(0).get("runId").asLong() == longer),
					"no activity of the run: " + activities);
			assertTrue(activities.get(activities.size() - 1).findValues("runId").isEmpty(),
					"the latest activity is not the live one: " + activities.get(activities.size() - 1));
			assertTrue(activities.get(0).findValues("runId").isEmpty(), "the activity before any run");
		}
		finally {
			session.close();
		}
	}

	private static void assertSimulatedMachines(JsonNode status) {
		JsonNode machines = status.get("machines");
		assertEquals(6, machines.size(), status.toString());
		for (int i = 0; i < machines.size(); i++) {
			JsonNode machine = machines.get(i);
			assertEquals(Machine.values()[i].machineName(), machine.get("machineName").asText());
			assertTrue(machine.has("state") && machine.has("stateName") && machine.has("heldPackage")
					&& machine.has("heatLevel") && machine.has("overloadPercentage")
					&& machine.has("overheatingCounter"), machine.toString());
		}
	}

	/** The last two: the end as a status, then runEnded, which came after the end was stored. */
	private static void assertEnd(List<Message> messages, long runId, double totalSeconds) {
		Message end = messages.get(messages.size() - 2);
		assertEquals("run", end.type());
		assertEquals(false, end.data().get("running").asBoolean());
		assertEquals(runId, end.data().get("runId").asLong());
		assertEquals(totalSeconds, end.data().get("elapsedSimulatedSeconds").asDouble());
		Message ended = messages.get(messages.size() - 1);
		assertEquals(runId, ended.data().get("runId").asLong());
		assertTrue(ended.storedWhenReceived(), "runEnded came before the run was stored");
		assertEquals(1, messages.stream().filter(message -> message.type().equals("run")
				&& !message.data().get("running").asBoolean()).count(), "the end more than once");
	}

	private static List<Message> untilEnded(BlockingQueue<Message> messages, long runId) throws InterruptedException {
		List<Message> received = new ArrayList<>();
		Message message;
		do {
			message = next(messages);
			received.add(message);
		}
		while (!message.type().equals("runEnded"));
		assertEquals(runId, message.data().get("runId").asLong());
		return received;
	}

	private static Message next(BlockingQueue<Message> messages) throws InterruptedException {
		Message message = messages.poll(20, TimeUnit.SECONDS);
		assertNotNull(message, "no message about a run arrived");
		return message;
	}

	private long start(int minutes) throws IOException, InterruptedException {
		StringBuilder multipliers = new StringBuilder();
		for (Machine machine : Machine.values()) {
			multipliers.append(multipliers.length() == 0 ? "" : ",").append('"').append(machine.machineName())
					.append("\":1.0");
		}
		String body = "{\"simulationDays\":0,\"simulationHours\":0,\"simulationMinutes\":" + minutes
				+ ",\"speedMultiplier\":500,\"packageGenerationInterval\":1.0,\"machinePowerMultipliers\":{"
				+ multipliers + "}}";
		HttpResponse<String> response = HttpClient.newHttpClient().send(HttpRequest
				.newBuilder(URI.create("http://localhost:" + port + "/api/simulation/start"))
				.header("Content-Type", "application/json").POST(HttpRequest.BodyPublishers.ofString(body)).build(),
				HttpResponse.BodyHandlers.ofString());
		assertEquals(201, response.statusCode(), response.body());
		return parse(response.body()).get("runId").asLong();
	}

	private boolean hasEnd(long runId) {
		try (Connection connection = database.getConnection();
				PreparedStatement statement = connection
						.prepareStatement("SELECT time_ended FROM simulation_run WHERE id = ?")) {
			statement.setLong(1, runId);
			try (ResultSet row = statement.executeQuery()) {
				return row.next() && row.getObject(1) != null;
			}
		}
		catch (SQLException ex) {
			throw new AssertionError(ex);
		}
	}

	private static JsonNode parse(String text) {
		try {
			return JSON.readTree(text);
		}
		catch (IOException ex) {
			throw new UncheckedIOException(ex);
		}
	}
}
