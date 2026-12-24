package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.*;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.time.LocalDate;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.TimeUnit;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.web.server.LocalServerPort;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;
import org.springframework.web.socket.handler.TextWebSocketHandler;

/** The schedules API and the `schedules` message (SCH-1, SCH-2, SCH-7, AC-13). */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = "spring.datasource.url=jdbc:h2:mem:schedules")
class ScheduleApiTest {

	private static final ObjectMapper M = new ObjectMapper();

	@Autowired
	TestRestTemplate rest;
	@LocalServerPort
	int port;

	private static HttpEntity<String> json(String body) {
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.APPLICATION_JSON);
		return new HttpEntity<>(body, headers);
	}

	private ResponseEntity<String> post(String body) {
		return rest.postForEntity("/api/schedules", json(body), String.class);
	}

	private static void awaitSchedulesMessages(List<String> messages, int count) throws InterruptedException {
		String expected = "{\"type\":\"schedules\",\"data\":{}}";
		long end = System.nanoTime() + 3_000_000_000L;
		while (System.nanoTime() < end && messages.stream().filter(expected::equals).count() < count) {
			Thread.sleep(20);
		}
		assertEquals(count, messages.stream().filter(expected::equals).count(), messages.toString());
	}

	private JsonNode get(String url) throws Exception {
		return M.readTree(rest.getForObject(url, String.class));
	}

	private static String body(String description, String date) {
		return "{\"description\":\"" + description + "\",\"machine\":\"conveyorBelt\",\"startDate\":\"" + date
				+ "\",\"duration\":30,\"durationUnit\":\"minutes\",\"repeatEvery\":1,\"repeatUnit\":\"weeks\"}";
	}

	@Test
	void createsAnUnconfirmedUnappliedScheduleStartingAtMidnight() throws Exception {
		// extra keys cannot confirm or apply a new schedule
		String request = body("Belt check", "2027-03-10").replace("}",
				",\"exactTimeSpecified\":true,\"applyToMonitoring\":true,\"scheduleId\":999}");
		ResponseEntity<String> answer = post(request);
		assertEquals(201, answer.getStatusCodeValue());
		JsonNode s = M.readTree(answer.getBody());
		assertTrue(s.get("scheduleId").asLong() > 0 && s.get("scheduleId").asLong() != 999);
		assertEquals("2027-03-10T00:00", s.get("startTime").asText());
		assertFalse(s.get("exactTimeSpecified").asBoolean());
		assertFalse(s.get("applyToMonitoring").asBoolean());
		JsonNode last = get("/api/schedules").get(get("/api/schedules").size() - 1);
		assertEquals(s, last);

		JsonNode calendar = get("/api/schedules/occurrences?from=2027-03-01&to=2027-03-31");
		assertEquals(LocalDate.now().toString(), calendar.get("today").asText());
		List<String> starts = new java.util.ArrayList<>();
		for (JsonNode o : calendar.get("occurrences")) {
			if (o.get("scheduleId").equals(s.get("scheduleId"))) {
				starts.add(o.get("start").asText());
				assertEquals("conveyorBelt", o.get("machine").asText());
				assertFalse(o.get("exactTimeSpecified").asBoolean());
			}
		}
		assertEquals(List.of("2027-03-10T00:00", "2027-03-17T00:00", "2027-03-24T00:00", "2027-03-31T00:00"), starts);
	}

	@Test
	void exportsAnAttachmentWithTheAcceptanceRow() {
		post(body("Export me", "2027-04-01"));
		ResponseEntity<byte[]> csv = rest.getForEntity("/api/schedules/export", byte[].class);
		assertEquals("attachment; filename=\"schedules.csv\"", csv.getHeaders().getFirst(HttpHeaders.CONTENT_DISPOSITION));
		String text = new String(csv.getBody(), java.nio.charset.StandardCharsets.UTF_8);
		assertTrue(text.startsWith(ScheduleCsv.HEADER + "\n"));
		assertTrue(text.contains("\n\"conveyorBelt\",\"Export me\",\"2027-04-01T00:00\",\"30\",\"minutes\",\"1\",\"weeks\",\"false\"\n"));
		assertFalse(text.contains("\r"));
	}

	@Test
	void invalidInputIsRefusedAndCreatesNothing() throws Exception {
		String good = body("x", "2027-01-01");
		String[][] cases = {
				{ "[1]", "object" }, { "not json", "JSON" },
				{ good.replace("\"description\":\"x\",", ""), "description" }, { good.replace("\"x\"", "\"  \""), "description" },
				{ good.replace("conveyorBelt", "oven"), "machine" }, { good.replace("\"machine\":\"conveyorBelt\",", ""), "machine" },
				{ good.replace("2027-01-01", "2027-02-30"), "startDate" }, { good.replace("2027-01-01", "01.01.2027"), "startDate" },
				{ good.replace("\"startDate\":\"2027-01-01\",", ""), "startDate" },
				{ good.replace("\"duration\":30", "\"duration\":0"), "duration" },
				{ good.replace("\"duration\":30", "\"duration\":1.5"), "duration" },
				{ good.replace("\"duration\":30", "\"duration\":\"30\""), "duration" },
				{ good.replace("\"duration\":30,", ""), "duration" },
				{ good.replace("minutes", "seconds"), "durationUnit" },
				{ good.replace("\"repeatEvery\":1", "\"repeatEvery\":-1"), "repeatEvery" },
				{ good.replace("\"repeatEvery\":1", "\"repeatEvery\":3000000000"), "repeatEvery" },
				{ good.replace("weeks", "minutes"), "repeatUnit" },
		};
		int before = get("/api/schedules").size();
		for (String[] c : cases) {
			ResponseEntity<String> answer = post(c[0]);
			assertEquals(400, answer.getStatusCodeValue(), c[0]);
			assertTrue(M.readTree(answer.getBody()).get("message").asText().contains(c[1]), c[0] + " -> " + answer.getBody());
		}
		assertEquals(before, get("/api/schedules").size());
		assertEquals(400, rest.getForEntity("/api/schedules/occurrences?from=2027-01-01", String.class).getStatusCodeValue());
		assertEquals(400, rest.getForEntity("/api/schedules/occurrences?from=x&to=y", String.class).getStatusCodeValue());
	}

	@Test
	void creatingUpdatingAndDeletingPushASchedulesMessage() throws Exception {
		List<String> messages = new CopyOnWriteArrayList<>();
		WebSocketSession session = new StandardWebSocketClient().doHandshake(new TextWebSocketHandler() {
			@Override
			protected void handleTextMessage(WebSocketSession s, TextMessage message) {
				messages.add(message.getPayload());
			}
		}, "ws://localhost:" + port + "/ws").get(5, TimeUnit.SECONDS);
		try {
			Thread.sleep(200); // the server has registered the client
			long id = M.readTree(post(body("Pushed", "2027-05-01")).getBody()).get("scheduleId").asLong();
			awaitSchedulesMessages(messages, 1);
			rest.put("/api/schedules/" + id, json("{\"description\":\"Pushed\",\"machine\":\"highBay\",\"startTime\":\"2027-05-01T08:00\","
					+ "\"duration\":1,\"durationUnit\":\"hours\",\"repeatEvery\":1,\"repeatUnit\":\"days\",\"applyToMonitoring\":false}"));
			awaitSchedulesMessages(messages, 2);
			rest.delete("/api/schedules/" + id);
			awaitSchedulesMessages(messages, 3);
		} finally {
			session.close();
		}
	}
}
