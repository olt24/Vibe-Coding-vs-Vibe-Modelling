package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.web.server.LocalServerPort;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Primary;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketHttpHeaders;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.ObjectNode;

@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT,
		properties = "spring.datasource.url=jdbc:h2:mem:schedules;DB_CLOSE_DELAY=-1")
class ScheduleApiTests {

	@TestConfiguration
	static class FixedToday {

		@Bean
		@Primary
		Clock fixedClock() {
			return Clock.fixed(Instant.parse("2026-03-04T12:00:00Z"), ZoneOffset.UTC);
		}
	}

	@LocalServerPort
	private int port;

	@Autowired
	private TestRestTemplate rest;

	@Autowired
	private JdbcTemplate jdbc;

	@BeforeEach
	void empty() {
		jdbc.update("DELETE FROM schedule");
	}

	private ResponseEntity<JsonNode> create(String body) {
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.APPLICATION_JSON);
		return rest.postForEntity("/api/schedules", new HttpEntity<>(body, headers), JsonNode.class);
	}

	private static String schedule(String description, String machine, String date, int hours) {
		return "{\"description\": \"" + description + "\", \"machine\": \"" + machine + "\", \"startDate\": \"" + date
				+ "\", \"duration\": 30, \"durationUnit\": \"minutes\", \"repeatEvery\": " + hours
				+ ", \"repeatUnit\": \"hours\"}";
	}

	private static final String BELT = "{\"description\": \"Belt check\", \"machine\": \"conveyorBelt\", "
			+ "\"startDate\": \"2026-03-04\", \"duration\": 30, \"durationUnit\": \"minutes\", \"repeatEvery\": 1, "
			+ "\"repeatUnit\": \"weeks\"}";

	private JsonNode list() {
		return rest.getForObject("/api/schedules", JsonNode.class);
	}

	private JsonNode occurrences(String query) {
		return rest.getForObject("/api/schedules/occurrences" + query, JsonNode.class);
	}

	@Test
	void createsAndListsSchedulesInCreationOrder() {
		ResponseEntity<JsonNode> created = create(BELT);

		assertEquals(HttpStatus.CREATED, created.getStatusCode());
		JsonNode belt = created.getBody();
		assertEquals("2026-03-04T00:00", belt.get("startTime").asText());
		assertEquals("conveyorBelt", belt.get("machine").asText());
		assertEquals("minutes", belt.get("durationUnit").asText());
		assertEquals("weeks", belt.get("repeatUnit").asText());
		assertTrue(!belt.get("exactTimeSpecified").asBoolean() && !belt.get("applyToMonitoring").asBoolean());
		create(schedule("Second", "highBay", "2020-01-01", 1));
		JsonNode all = list();
		assertEquals(2, all.size());
		assertEquals("2026-03-11T00:00", ((ObjectNode) all.get(0)).remove("nextOccurrence").asText(),
				"today at 00:00 has passed at noon");
		assertEquals(belt, all.get(0));
		assertTrue(all.get(1).get("id").asLong() > all.get(0).get("id").asLong());
	}

	@Test
	void createsNothingForAnInvalidRequest() {
		ResponseEntity<JsonNode> refused = create(BELT.replace("30", "0"));

		assertEquals(HttpStatus.BAD_REQUEST, refused.getStatusCode());
		assertTrue(refused.getBody().get("message").asText().contains("duration"));
		assertEquals(HttpStatus.BAD_REQUEST, create("nonsense").getStatusCode());
		assertEquals(0, list().size());
	}

	private static String changed(String startTime, String more) {
		return "{\"description\": \"Belt change\", \"machine\": \"highBay\", \"startTime\": \"" + startTime
				+ "\", \"duration\": 2, \"durationUnit\": \"hours\", \"repeatEvery\": 3, \"repeatUnit\": \"days\", "
				+ "\"applyToMonitoring\": true" + more + "}";
	}

	private ResponseEntity<JsonNode> put(long id, String body) {
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.APPLICATION_JSON);
		return rest.exchange("/api/schedules/" + id, HttpMethod.PUT, new HttpEntity<>(body, headers), JsonNode.class);
	}

	private long created() {
		return create(BELT).getBody().get("id").asLong();
	}

	@Test
	void changesEveryValueUnderTheSameIdentifier() {
		long id = created();

		ResponseEntity<JsonNode> response = put(id, changed("2026-05-06T00:00", ""));

		assertEquals(HttpStatus.OK, response.getStatusCode());
		JsonNode listed = list().get(0);
		assertEquals(id, listed.get("id").asLong());
		assertEquals("Belt change", listed.get("description").asText());
		assertEquals("highBay", listed.get("machine").asText());
		assertEquals("2026-05-06T00:00", listed.get("startTime").asText());
		assertEquals(2, listed.get("duration").asInt());
		assertEquals("days", listed.get("repeatUnit").asText());
		assertTrue(listed.get("applyToMonitoring").asBoolean());
		assertTrue(!listed.get("exactTimeSpecified").asBoolean(), "only the date changed");
	}

	@Test
	void keepsATimeUnconfirmedWhileItsTimeOfDayStaysAndNothingWasPicked() {
		long id = created();

		assertTrue(!put(id, changed("2026-03-04T00:00", "")).getBody().get("exactTimeSpecified").asBoolean());
		assertTrue(!put(id, changed("2027-01-01T00:00", ", \"timePicked\": false")).getBody()
				.get("exactTimeSpecified").asBoolean());
	}

	@Test
	void confirmsATimeWhoseTimeOfDayChangedAndKeepsItConfirmed() {
		long id = created();

		assertTrue(put(id, changed("2026-03-04T00:01", "")).getBody().get("exactTimeSpecified").asBoolean());
		assertTrue(put(id, changed("2026-03-04T00:00", "")).getBody().get("exactTimeSpecified").asBoolean());
		assertTrue(put(id, changed("2026-04-04T00:00", "")).getBody().get("exactTimeSpecified").asBoolean(),
				"already confirmed");
	}

	@Test
	void confirmsAPickedTimeEvenIfItEqualsTheOldOne() {
		long id = created();

		assertTrue(put(id, changed("2026-03-04T00:00", ", \"timePicked\": true")).getBody()
				.get("exactTimeSpecified").asBoolean());
	}

	@Test
	void changesNothingForAnInvalidOrUnknownUpdate() {
		long id = created();
		JsonNode before = list();

		for (String body : List.of("x", changed("2026-03-04", ""), changed("2026-02-30T10:00", ""),
				changed("2026-03-04T24:00", ""), changed("2026-03-04T10:00", ", \"timePicked\": 1"),
				changed("2026-03-04T10:00", "").replace(", \"applyToMonitoring\": true", ""),
				changed("2026-03-04T10:00", "").replace("\"duration\": 2", "\"duration\": 0"))) {
			assertEquals(HttpStatus.BAD_REQUEST, put(id, body).getStatusCode(), body);
		}
		assertEquals(HttpStatus.NOT_FOUND, put(id + 1000, changed("2026-03-04T10:00", "")).getStatusCode());
		assertEquals(before, list());
	}

	@Test
	void deletesASchedule() {
		long id = created();

		ResponseEntity<JsonNode> deleted = rest.exchange("/api/schedules/" + id, HttpMethod.DELETE, null, JsonNode.class);

		assertEquals(HttpStatus.NO_CONTENT, deleted.getStatusCode());
		assertEquals(0, list().size());
		assertEquals(0, occurrences("").get("occurrences").size());
		assertEquals(HttpStatus.NOT_FOUND,
				rest.exchange("/api/schedules/" + id, HttpMethod.DELETE, null, JsonNode.class).getStatusCode());
	}

	@Test
	void answersTheOccurrencesOfARangeInTheOrderOfTheirTimes() {
		create(schedule("six", "highBay", "2026-03-05", 6));
		create(BELT);

		JsonNode range = occurrences("?from=2026-03-04&to=2026-03-05");

		assertEquals("2026-03-04", range.get("today").asText());
		List<String> found = new ArrayList<>();
		range.get("occurrences").forEach(each -> found.add(each.get("description").asText() + " " + each.get("start").asText()));
		assertEquals(List.of("Belt check 2026-03-04T00:00", "six 2026-03-05T00:00", "six 2026-03-05T06:00",
				"six 2026-03-05T12:00", "six 2026-03-05T18:00"), found);
		assertEquals("conveyorBelt", range.at("/occurrences/0/machine").asText());
		assertTrue(range.at("/occurrences/0/exactTimeSpecified").isBoolean());
		JsonNode today = occurrences("");
		assertEquals("2026-03-04", today.get("from").asText());
		assertEquals("2026-03-04", today.get("to").asText());
		assertEquals(1, today.get("occurrences").size());
	}

	@Test
	void refusesAnInvalidOrReversedRange() {
		for (String query : List.of("?from=2026-13-01", "?to=x", "?from=2026-03-05&to=2026-03-04")) {
			assertEquals(HttpStatus.BAD_REQUEST,
					rest.getForEntity("/api/schedules/occurrences" + query, JsonNode.class).getStatusCode(), query);
		}
	}

	/** AC-13. */
	@Test
	void exportsAllSchedulesAsCsv() {
		create(BELT);
		create(BELT.replace("Belt check", "a \\\"b\\\", c").replace("conveyorBelt", "vacuumGripper2"));

		ResponseEntity<byte[]> response = rest.getForEntity("/api/schedules/export", byte[].class);

		assertEquals("schedules.csv", response.getHeaders().getContentDisposition().getFilename());
		assertTrue(response.getHeaders().getContentDisposition().isAttachment());
		assertEquals(StandardCharsets.UTF_8, response.getHeaders().getContentType().getCharset());
		assertEquals("machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified\n"
				+ "\"conveyorBelt\",\"Belt check\",\"2026-03-04T00:00\",\"30\",\"minutes\",\"1\",\"weeks\",\"false\"\n"
				+ "\"vacuumGripper2\",\"a \"\"b\"\", c\",\"2026-03-04T00:00\",\"30\",\"minutes\",\"1\",\"weeks\",\"false\"\n",
				new String(response.getBody(), StandardCharsets.UTF_8));
	}

	@Test
	void keepsUmlautsWithoutAByteOrderMark() {
		create(BELT.replace("Belt check", "F\u00f6rderband"));

		byte[] csv = rest.getForObject("/api/schedules/export", byte[].class);

		assertEquals('m', csv[0]);
		assertTrue(new String(csv, StandardCharsets.UTF_8).contains("\"F\u00f6rderband\""));
	}

	private JsonNode suggestions(String query) {
		return rest.getForObject("/api/schedules/suggestions" + query, JsonNode.class);
	}

	@Test
	void suggestsSlotsForTheDefaultWindowOrAGivenOne() {
		JsonNode answer = suggestions("?duration=2&unit=hours");

		assertEquals(120, answer.get("durationMinutes").asInt());
		assertEquals("08:00", answer.get("windowStart").asText());
		assertEquals("16:00", answer.get("windowEnd").asText());
		assertEquals(1_440, answer.get("profile").size());
		assertEquals(100, answer.at("/profile/480").asInt());
		assertEquals("23:00", answer.at("/slots/0/start").asText());
		assertEquals("01:00", answer.at("/slots/0/end").asText());
		assertEquals(6, answer.at("/slots/0/depletion").asInt());
		assertEquals("00:15", answer.at("/slots/1/start").asText());
		JsonNode other = suggestions("?windowStart=22:00&windowEnd=06:00");
		assertEquals(60, other.get("durationMinutes").asInt(), "no duration");
		assertEquals(100, other.at("/profile/0").asInt());
	}

	@Test
	void refusesAWindowThatIsNoTimeOfDay() {
		for (String query : List.of("?windowStart=24:00", "?windowEnd=8:00", "?windowStart=", "?windowEnd=12:60")) {
			ResponseEntity<JsonNode> response = rest.getForEntity("/api/schedules/suggestions" + query, JsonNode.class);

			assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode(), query);
			assertTrue(response.getBody().get("message").asText().contains("window"), query);
		}
	}

	@Test
	void givesTheTimelineOfTheCurrentMonth() {
		JsonNode first = rest.getForObject("/api/schedules/timeline?machine=conveyorBelt", JsonNode.class);

		assertEquals("conveyorBelt", first.get("machine").asText());
		assertEquals(2026, first.get("year").asInt());
		assertEquals(3, first.get("month").asInt());
		assertEquals(744, first.get("points").size());
		assertEquals("2026-03-01T00:00", first.at("/points/0/time").asText());
		assertEquals("2026-03-31T23:00", first.at("/points/743/time").asText());
		assertTrue(first.at("/best/start").asText().compareTo("2026-03-01T00:00") >= 0);
		assertTrue(first.at("/best/score").asDouble() <= first.at("/secondBest/score").asDouble());
		assertEquals(first, rest.getForObject("/api/schedules/timeline?machine=conveyorBelt", JsonNode.class));
		assertNotEquals(first.get("points"),
				rest.getForObject("/api/schedules/timeline?machine=highBay", JsonNode.class).get("points"));
	}

	@Test
	void refusesATimelineWithoutAKnownMachine() {
		for (String query : List.of("", "?machine=", "?machine=crane", "?machine=ConveyorBelt01")) {
			ResponseEntity<JsonNode> response = rest.getForEntity("/api/schedules/timeline" + query, JsonNode.class);

			assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode(), query);
			assertTrue(response.getBody().get("message").asText().contains("machine"), query);
			assertEquals(null, response.getBody().get("points"), query);
		}
	}

	@Test
	void announcesEveryChange() throws Exception {
		BlockingQueue<String> received = new LinkedBlockingQueue<>();
		WebSocketSession session = new StandardWebSocketClient().doHandshake(new TextWebSocketHandler() {

			@Override
			protected void handleTextMessage(WebSocketSession ignored, TextMessage message) {
				// A save may also move maintenance dates on, which pushes machines and statistics.
				if (message.getPayload().contains("\"schedules\"")) {
					received.add(message.getPayload());
				}
			}
		}, new WebSocketHttpHeaders(), URI.create("ws://localhost:" + port + "/ws")).get(5, TimeUnit.SECONDS);
		Thread.sleep(300);

		long id = created();
		put(id, changed("2026-03-04T10:00", ""));
		rest.delete("/api/schedules/" + id);

		for (String change : List.of("created", "updated", "deleted")) {
			String message = received.poll(2, TimeUnit.SECONDS);
			assertNotNull(message, change);
			assertEquals("{\"type\":\"schedules\",\"data\":null}", message);
		}
		session.close();
	}
}
