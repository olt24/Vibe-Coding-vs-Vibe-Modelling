package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.http.MediaType;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

/** The schedule REST API (SCH-1, SCH-2, SCH-7, AC-13). The tests run in order and share one database. */
@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:scheduleapitest;DB_CLOSE_DELAY=-1")
@AutoConfigureMockMvc
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_CLASS)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
class ScheduleApiTest {

	static final ObjectMapper MAPPER = new ObjectMapper();
	static final AtomicInteger NOTIFICATIONS = new AtomicInteger();

	@TestConfiguration
	static class Counting {
		@Bean
		SchedulesListener countingListener() {
			return NOTIFICATIONS::incrementAndGet;
		}
	}

	@Autowired
	MockMvc mvc;

	private static String body(String description, String machine, String date, int duration, String durationUnit, int every, String unit) {
		return "{\"description\":\"" + description.replace("\"", "\\\"") + "\",\"machine\":\"" + machine + "\",\"startDate\":\"" + date
				+ "\",\"duration\":" + duration + ",\"durationUnit\":\"" + durationUnit + "\",\"repeatEvery\":" + every
				+ ",\"repeatUnit\":\"" + unit + "\"}";
	}

	private JsonNode createOk(String json) throws Exception {
		return MAPPER.readTree(mvc.perform(post("/api/schedules").contentType(MediaType.APPLICATION_JSON).content(json))
				.andExpect(status().isCreated()).andReturn().getResponse().getContentAsString());
	}

	private int count() throws Exception {
		return MAPPER.readTree(mvc.perform(get("/api/schedules")).andReturn().getResponse().getContentAsString()).size();
	}

	@Test
	@Order(1)
	void noSchedulesAtTheStartAndTheCsvIsOnlyTheHeader() throws Exception {
		assertEquals(0, count());
		String csv = mvc.perform(get("/api/schedules/export")).andExpect(status().isOk()).andReturn().getResponse().getContentAsString(StandardCharsets.UTF_8);
		assertEquals(ScheduleCsv.HEADER + "\n", csv);
	}

	@Test
	@Order(2)
	void aNewScheduleStartsAtMidnightUnconfirmedAndNotAppliedAndIsNotified() throws Exception {
		int before = NOTIFICATIONS.get();
		JsonNode s = createOk(body("Belt check", "conveyorBelt", "2027-03-01", 30, "minutes", 1, "weeks"));
		assertTrue(s.get("id").asLong() > 0);
		assertEquals("Belt check", s.get("description").asText());
		assertEquals("conveyorBelt", s.get("machine").asText());
		assertEquals(30, s.get("duration").asInt());
		assertEquals("minutes", s.get("durationUnit").asText());
		assertEquals(1, s.get("repeatEvery").asInt());
		assertEquals("weeks", s.get("repeatUnit").asText());
		assertEquals("2027-03-01T00:00", s.get("startTime").asText());
		assertFalse(s.get("exactTimeSpecified").asBoolean());
		assertFalse(s.get("applyToMonitoring").asBoolean());
		assertEquals(before + 1, NOTIFICATIONS.get());
		assertEquals(1, count());
	}

	@Test
	@Order(3)
	void invalidRequestsGive400AndCreateNothing() throws Exception {
		int notified = NOTIFICATIONS.get();
		List<String> bad = new ArrayList<>(List.of(
				body("", "conveyorBelt", "2027-03-01", 30, "minutes", 1, "weeks"),
				body("x", "toaster", "2027-03-01", 30, "minutes", 1, "weeks"),
				body("x", "conveyorBelt", "2027-02-30", 30, "minutes", 1, "weeks"),
				body("x", "conveyorBelt", "2027-03-01", 0, "minutes", 1, "weeks"),
				body("x", "conveyorBelt", "2027-03-01", 30, "seconds", 1, "weeks"),
				body("x", "conveyorBelt", "2027-03-01", 30, "minutes", 0, "weeks"),
				body("x", "conveyorBelt", "2027-03-01", 30, "minutes", 1, "decades"),
				body("x", "conveyorBelt", "2027-03-01", 30, "minutes", 1, "weeks").replace("\"duration\":30", "\"duration\":\"30\""),
				"{\"description\":\"x\"}", "[]", "", "not json"));
		for (String json : bad) {
			mvc.perform(post("/api/schedules").contentType(MediaType.APPLICATION_JSON).content(json)).andExpect(status().isBadRequest())
					.andExpect(jsonPath("$.message").isNotEmpty());
		}
		assertEquals(1, count());
		assertEquals(notified, NOTIFICATIONS.get());
	}

	@Test
	@Order(4)
	void schedulesAreListedInCreationOrder() throws Exception {
		createOk(body("second", "highBay", "2027-01-15", 2, "hours", 1, "months"));
		createOk(body("third", "sortingLine", "2026-12-01", 1, "hours", 2, "days"));
		JsonNode all = MAPPER.readTree(mvc.perform(get("/api/schedules")).andReturn().getResponse().getContentAsString());
		List<String> names = new ArrayList<>();
		all.forEach(n -> names.add(n.get("description").asText()));
		assertEquals(List.of("Belt check", "second", "third"), names);
	}

	private JsonNode occurrences(String from, String to) throws Exception {
		return MAPPER.readTree(mvc.perform(get("/api/schedules/occurrences?from=" + from + "&to=" + to)).andExpect(status().isOk())
				.andReturn().getResponse().getContentAsString());
	}

	@Test
	@Order(5)
	void theOccurrencesOfARangeAreOrderedAndLabelled() throws Exception {
		JsonNode march = occurrences("2027-03-01", "2027-03-31");
		List<String> belt = new ArrayList<>();
		for (JsonNode o : march) {
			if (o.get("description").asText().equals("Belt check")) {
				belt.add(o.get("startTime").asText());
				assertEquals("conveyorBelt", o.get("machine").asText());
				assertFalse(o.get("exactTimeSpecified").asBoolean());
				assertTrue(o.get("scheduleId").asLong() > 0);
			}
		}
		assertEquals(List.of("2027-03-01T00:00", "2027-03-08T00:00", "2027-03-15T00:00", "2027-03-22T00:00", "2027-03-29T00:00"), belt);
		String previous = "";
		for (JsonNode o : march) {
			assertTrue(o.get("startTime").asText().compareTo(previous) >= 0);
			previous = o.get("startTime").asText();
		}
		// the monthly schedule from 15 January also has 15 March; the 2-day schedule has many
		assertTrue(march.size() > 5 + 1);
		// both days of a range are included to their ends
		assertEquals(List.of("2027-03-01T00:00"), beltTimes(occurrences("2027-03-01", "2027-03-01")));
		assertEquals(List.of("2027-03-08T00:00"), beltTimes(occurrences("2027-03-08", "2027-03-08")));
	}

	private List<String> beltTimes(JsonNode occurrences) {
		List<String> times = new ArrayList<>();
		occurrences.forEach(o -> {
			if (o.get("description").asText().equals("Belt check")) {
				times.add(o.get("startTime").asText());
			}
		});
		return times;
	}

	@Test
	@Order(6)
	void theHorizonEndsTwoYearsAfterTheStart() throws Exception {
		// 2027-03-01 + 104 weeks = 2029-02-26 is the last one; the 105th step (2029-03-05) is after the horizon
		assertEquals(List.of("2029-02-05T00:00", "2029-02-12T00:00", "2029-02-19T00:00", "2029-02-26T00:00"), beltTimes(occurrences("2029-02-01", "2029-02-28")));
		assertEquals(List.of(), beltTimes(occurrences("2029-03-01", "2029-12-31")));
		int total = 0;
		for (int year = 2027; year <= 2029; year++) {
			total += beltTimes(occurrences(year + "-01-01", year + "-12-31")).size();
		}
		assertEquals(105, total);
	}

	@Test
	@Order(7)
	void anInvalidRangeGives400() throws Exception {
		mvc.perform(get("/api/schedules/occurrences?from=x&to=2027-03-31")).andExpect(status().isBadRequest());
		mvc.perform(get("/api/schedules/occurrences?from=2027-03-31&to=2027-03-01")).andExpect(status().isBadRequest());
		mvc.perform(get("/api/schedules/occurrences?from=2027-03-01")).andExpect(status().isBadRequest());
		mvc.perform(get("/api/schedules/occurrences")).andExpect(status().isBadRequest());
	}

	@Test
	@Order(8)
	void theExportIsAnAttachmentWithTheAc13Row() throws Exception {
		MvcResult result = mvc.perform(get("/api/schedules/export")).andExpect(status().isOk()).andReturn();
		assertEquals("attachment; filename=\"schedules.csv\"", result.getResponse().getHeader("Content-Disposition"));
		assertTrue(result.getResponse().getContentType().startsWith("text/csv"));
		String csv = result.getResponse().getContentAsString(StandardCharsets.UTF_8);
		String[] lines = csv.split("\n");
		assertEquals(ScheduleCsv.HEADER, lines[0]);
		assertEquals("\"conveyorBelt\",\"Belt check\",\"2027-03-01T00:00\",\"30\",\"minutes\",\"1\",\"weeks\",\"false\"", lines[1]);
		assertEquals(4, lines.length);
		byte[] bytes = result.getResponse().getContentAsByteArray();
		assertFalse(bytes.length >= 3 && (bytes[0] & 0xFF) == 0xEF && (bytes[1] & 0xFF) == 0xBB); // no BOM
	}

	@Test
	@Order(9)
	void aDescriptionWithQuotesSurvivesTheCsv() throws Exception {
		createOk(body("say \"hi\", ok", "highBay", "2027-05-01", 1, "hours", 1, "years"));
		String csv = mvc.perform(get("/api/schedules/export")).andReturn().getResponse().getContentAsString(StandardCharsets.UTF_8);
		assertTrue(csv.contains("\"highBay\",\"say \"\"hi\"\", ok\",\"2027-05-01T00:00\""));
	}

	// ---- edit, delete, next occurrence ----

	private static String edit(String description, String machine, String startTime, int duration, String durationUnit, int every,
			String unit, boolean applied, String extra) {
		return "{\"description\":\"" + description + "\",\"machine\":\"" + machine + "\",\"startTime\":\"" + startTime
				+ "\",\"duration\":" + duration + ",\"durationUnit\":\"" + durationUnit + "\",\"repeatEvery\":" + every
				+ ",\"repeatUnit\":\"" + unit + "\",\"applyToMonitoring\":" + applied + extra + "}";
	}

	private JsonNode putOk(long id, String json) throws Exception {
		return MAPPER.readTree(mvc.perform(put("/api/schedules/" + id).contentType(MediaType.APPLICATION_JSON).content(json))
				.andExpect(status().isOk()).andReturn().getResponse().getContentAsString());
	}

	private long newSchedule(String name) throws Exception {
		return createOk(body(name, "highBay", "2030-06-01", 1, "hours", 1, "weeks")).get("id").asLong();
	}

	@Test
	@Order(10)
	void everyScheduleCarriesItsNextOccurrence() throws Exception {
		JsonNode created = createOk(body("future", "highBay", "2099-01-05", 1, "hours", 1, "weeks"));
		assertEquals("2099-01-05T00:00", created.get("nextOccurrence").asText());
		JsonNode all = MAPPER.readTree(mvc.perform(get("/api/schedules")).andReturn().getResponse().getContentAsString());
		for (JsonNode s : all) {
			assertTrue(s.has("nextOccurrence"));
			assertTrue(s.get("nextOccurrence").isNull() || s.get("nextOccurrence").asText().length() == 16);
		}
		// an old weekly schedule has a next occurrence in the future although its horizon has long passed
		JsonNode old = createOk(body("old", "highBay", "2020-01-06", 1, "hours", 1, "weeks"));
		String next = old.get("nextOccurrence").asText();
		assertTrue(next.compareTo("2026-12-06T00:00") >= 0 && next.endsWith("T00:00"), next);
	}

	@Test
	@Order(11)
	void editingChangesTheFieldsAndAnUnchangedTimeStaysUnconfirmed() throws Exception {
		long id = newSchedule("edit me");
		int before = NOTIFICATIONS.get();
		JsonNode s = putOk(id, edit("renamed", "sortingLine", "2030-07-02T00:00", 5, "minutes", 3, "days", true, ""));
		assertEquals("renamed", s.get("description").asText());
		assertEquals("sortingLine", s.get("machine").asText());
		assertEquals("2030-07-02T00:00", s.get("startTime").asText());
		assertEquals(5, s.get("duration").asInt());
		assertEquals("minutes", s.get("durationUnit").asText());
		assertEquals(3, s.get("repeatEvery").asInt());
		assertEquals("days", s.get("repeatUnit").asText());
		assertTrue(s.get("applyToMonitoring").asBoolean());
		assertFalse(s.get("exactTimeSpecified").asBoolean()); // only the date changed
		assertEquals(before + 1, NOTIFICATIONS.get());
		assertEquals("renamed", MAPPER.readTree(mvc.perform(get("/api/schedules")).andReturn().getResponse().getContentAsString())
				.findValues("description").stream().filter(n -> n.asText().equals("renamed")).findFirst().get().asText());
	}

	@Test
	@Order(12)
	void aChangedTimeOfDayConfirmsAndAConfirmedScheduleStaysConfirmed() throws Exception {
		long id = newSchedule("time changes");
		assertTrue(putOk(id, edit("time changes", "highBay", "2030-06-01T06:30", 1, "hours", 1, "weeks", false, "")).get("exactTimeSpecified").asBoolean());
		// the same time again: already confirmed, stays confirmed
		assertTrue(putOk(id, edit("time changes", "highBay", "2030-06-08T06:30", 1, "hours", 1, "weeks", false, "")).get("exactTimeSpecified").asBoolean());
		// even back to midnight
		assertTrue(putOk(id, edit("time changes", "highBay", "2030-06-08T00:00", 1, "hours", 1, "weeks", false, "")).get("exactTimeSpecified").asBoolean());
	}

	@Test
	@Order(13)
	void aChangedMinuteConfirmsAndATimePickedConfirms() throws Exception {
		long minute = newSchedule("minute");
		assertTrue(putOk(minute, edit("minute", "highBay", "2030-06-01T00:01", 1, "hours", 1, "weeks", false, "")).get("exactTimeSpecified").asBoolean());
		long picked = newSchedule("picked");
		assertTrue(putOk(picked, edit("picked", "highBay", "2030-06-01T00:00", 1, "hours", 1, "weeks", false, ",\"timePicked\":true")).get("exactTimeSpecified").asBoolean());
		long notPicked = newSchedule("not picked");
		assertFalse(putOk(notPicked, edit("not picked", "highBay", "2030-06-01T00:00", 1, "hours", 1, "weeks", false, ",\"timePicked\":false")).get("exactTimeSpecified").asBoolean());
	}

	@Test
	@Order(14)
	void invalidEditsGive400AndChangeNothing() throws Exception {
		long id = newSchedule("stable");
		int notified = NOTIFICATIONS.get();
		List<String> bad = List.of(
				edit("", "highBay", "2030-06-01T00:00", 1, "hours", 1, "weeks", false, ""),
				edit("x", "toaster", "2030-06-01T00:00", 1, "hours", 1, "weeks", false, ""),
				edit("x", "highBay", "2030-06-01", 1, "hours", 1, "weeks", false, ""),
				edit("x", "highBay", "2030-06-01T25:00", 1, "hours", 1, "weeks", false, ""),
				edit("x", "highBay", "1969-12-31T00:00", 1, "hours", 1, "weeks", false, ""),
				edit("x", "highBay", "2030-06-01T00:00", 0, "hours", 1, "weeks", false, ""),
				edit("x", "highBay", "2030-06-01T00:00", 1, "days", 1, "weeks", false, ""),
				edit("x", "highBay", "2030-06-01T00:00", 1, "hours", 1, "weeks", false, ",\"timePicked\":\"yes\""),
				body("x", "highBay", "2030-06-01", 1, "hours", 1, "weeks"), // no startTime and no applyToMonitoring
				"[]", "not json");
		for (String json : bad) {
			mvc.perform(put("/api/schedules/" + id).contentType(MediaType.APPLICATION_JSON).content(json)).andExpect(status().isBadRequest())
					.andExpect(jsonPath("$.message").isNotEmpty());
		}
		assertEquals(notified, NOTIFICATIONS.get());
		String listed = mvc.perform(get("/api/schedules")).andReturn().getResponse().getContentAsString();
		assertTrue(listed.contains("\"description\":\"stable\""));
	}

	@Test
	@Order(15)
	void anUnknownScheduleGives404ForEditAndDelete() throws Exception {
		mvc.perform(put("/api/schedules/987654").contentType(MediaType.APPLICATION_JSON)
				.content(edit("x", "highBay", "2030-06-01T00:00", 1, "hours", 1, "weeks", false, ""))).andExpect(status().isNotFound())
				.andExpect(jsonPath("$.message").isNotEmpty());
		mvc.perform(delete("/api/schedules/987654")).andExpect(status().isNotFound());
		mvc.perform(delete("/api/schedules/abc")).andExpect(status().isNotFound());
	}

	@Test
	@Order(16)
	void deletingRemovesTheScheduleItsOccurrencesAndItsCsvRowAndIsNotified() throws Exception {
		long id = createOk(body("to delete", "multiProcessing", "2031-03-01", 1, "hours", 1, "weeks")).get("id").asLong();
		assertTrue(occurrences("2031-03-01", "2031-03-31").findValuesAsText("description").contains("to delete"));
		int before = NOTIFICATIONS.get();
		mvc.perform(delete("/api/schedules/" + id)).andExpect(status().isNoContent());
		assertEquals(before + 1, NOTIFICATIONS.get());
		assertFalse(mvc.perform(get("/api/schedules")).andReturn().getResponse().getContentAsString().contains("to delete"));
		assertFalse(occurrences("2031-03-01", "2031-03-31").findValuesAsText("description").contains("to delete"));
		assertFalse(mvc.perform(get("/api/schedules/export")).andReturn().getResponse().getContentAsString(StandardCharsets.UTF_8).contains("to delete"));
		mvc.perform(delete("/api/schedules/" + id)).andExpect(status().isNotFound());
	}

	// ---- suggestions ----

	private JsonNode suggestions(String query) throws Exception {
		return MAPPER.readTree(mvc.perform(get("/api/schedules/suggestions" + query)).andExpect(status().isOk()).andReturn().getResponse().getContentAsString());
	}

	@Test
	@Order(20)
	void theSuggestionsEndpointAnswersTheAc14ValuesWithTheDefaultWindow() throws Exception {
		JsonNode r = suggestions("?duration=120&unit=minutes");
		assertEquals(120, r.get("durationMinutes").asInt());
		assertEquals("08:00", r.get("windowStart").asText());
		assertEquals("16:00", r.get("windowEnd").asText());
		assertEquals(1440, r.get("profile").size());
		assertEquals("23:00", r.get("best").get("start").asText());
		assertEquals("01:00", r.get("best").get("end").asText());
		assertEquals(6, Math.round(r.get("best").get("depletionPercent").asDouble()));
		assertEquals("00:15", r.get("alternative").get("start").asText());
		assertEquals("02:15", r.get("alternative").get("end").asText());
		assertEquals(16, Math.round(r.get("alternative").get("depletionPercent").asDouble()));
		JsonNode sixty = suggestions("?duration=60");
		assertEquals("23:30", sixty.get("best").get("start").asText());
		assertEquals("00:30", sixty.get("best").get("end").asText());
		assertEquals("00:30", sixty.get("alternative").get("start").asText());
		assertEquals("01:30", sixty.get("alternative").get("end").asText());
	}

	@Test
	@Order(21)
	void hoursAreAcceptedAnInvalidDurationMeans60AndAMissingAlternativeIsNull() throws Exception {
		assertEquals(suggestions("?duration=120").get("best"), suggestions("?duration=2&unit=hours").get("best"));
		for (String bad : new String[] { "", "?duration=abc", "?duration=0", "?duration=2.5", "?duration=-1", "?duration=30&unit=weeks" }) {
			JsonNode r = suggestions(bad);
			assertEquals(60, r.get("durationMinutes").asInt(), bad);
			assertEquals("23:30", r.get("best").get("start").asText(), bad);
		}
		assertEquals(1440, suggestions("?duration=5000").get("durationMinutes").asInt());
		JsonNode whole = suggestions("?duration=60&windowStart=09:00&windowEnd=09:00");
		assertTrue(whole.get("alternative").isNull());
		assertEquals(100, whole.get("best").get("depletionPercent").asDouble());
	}

	@Test
	@Order(22)
	void aCustomOrWrappingWindowChangesTheAnswerAndABadWindowGives400() throws Exception {
		JsonNode r = suggestions("?duration=60&windowStart=22:00&windowEnd=06:00");
		assertEquals("22:00", r.get("windowStart").asText());
		assertEquals("13:30", r.get("best").get("start").asText());
		assertEquals(100, r.get("profile").get(23 * 60).asDouble());
		for (String bad : new String[] { "?windowStart=25:00", "?windowEnd=8:00", "?windowStart=08:00&windowEnd=xx", "?windowStart=" }) {
			mvc.perform(get("/api/schedules/suggestions" + bad)).andExpect(status().isBadRequest()).andExpect(jsonPath("$.message").isNotEmpty());
		}
	}

	@Test
	@Order(23)
	void savingWithTimePickedConfirmsTheScheduleAtThePickedTime() throws Exception {
		long id = newSchedule("ac14");
		JsonNode saved = putOk(id, edit("ac14", "highBay", "2030-06-01T23:30", 60, "minutes", 1, "weeks", false, ",\"timePicked\":true"));
		assertTrue(saved.get("exactTimeSpecified").asBoolean());
		assertEquals("2030-06-01T23:30", saved.get("startTime").asText());
		assertEquals(60, saved.get("duration").asInt());
	}

	// ---- timeline ----

	private String timelineText(String machine) throws Exception {
		return mvc.perform(get("/api/schedules/timeline?machine=" + machine)).andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
	}

	@Test
	@Order(30)
	void theTimelineHasOnePointPerHourOfTheCurrentMonthAndTheBestHoursAreEarly() throws Exception {
		java.time.YearMonth now = java.time.YearMonth.now();
		for (String machine : Schedule.MACHINES) {
			JsonNode t = MAPPER.readTree(timelineText(machine));
			assertEquals(machine, t.get("machine").asText());
			assertEquals(now.getYear(), t.get("year").asInt());
			assertEquals(now.getMonthValue(), t.get("month").asInt());
			assertEquals(now.lengthOfMonth() * 24, t.get("points").size());
			assertEquals(now.atDay(1) + "T00:00", t.get("points").get(0).get("time").asText());
			for (JsonNode p : t.get("points")) {
				assertTrue(p.get("throughput").isInt() && p.get("throughput").asInt() >= 0);
				assertTrue(p.get("errorRate").asDouble() >= 0);
			}
			for (String which : new String[] { "best", "secondBest" }) {
				JsonNode h = t.get(which);
				int from = Integer.parseInt(h.get("from").asText().substring(0, 2));
				assertTrue(from <= 5, machine + " " + which + " " + h);
				assertEquals(String.format("%02d:00", from + 1), h.get("to").asText());
				assertTrue(h.get("date").asText().startsWith(now.toString()));
			}
			assertTrue(t.get("best").get("score").asDouble() <= t.get("secondBest").get("score").asDouble());
		}
	}

	@Test
	@Order(31)
	void theTimelineIsTheSameWhenAskedAgainDiffersPerMachineAndChangesNoSchedule() throws Exception {
		String before = mvc.perform(get("/api/schedules")).andReturn().getResponse().getContentAsString();
		assertEquals(timelineText("highBay"), timelineText("highBay"));
		assertTrue(!timelineText("highBay").equals(timelineText("sortingLine")));
		assertEquals(before, mvc.perform(get("/api/schedules")).andReturn().getResponse().getContentAsString());
	}

	@Test
	@Order(32)
	void aMissingOrUnknownMachineGives400() throws Exception {
		for (String bad : new String[] { "/api/schedules/timeline", "/api/schedules/timeline?machine=", "/api/schedules/timeline?machine=toaster",
				"/api/schedules/timeline?machine=vacuumGripper-1", "/api/schedules/timeline?machine=HighBay" }) {
			mvc.perform(get(bad)).andExpect(status().isBadRequest()).andExpect(jsonPath("$.message").isNotEmpty());
		}
	}
}
