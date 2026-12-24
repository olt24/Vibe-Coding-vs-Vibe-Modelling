package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

/** Next occurrence, editing with its confirmation rule, and deleting (SCH-3, SCH-5, I-19, I-20). */
@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:schedule-editing")
@AutoConfigureMockMvc
class ScheduleEditingTest {

	private static final ObjectMapper M = new ObjectMapper();
	private static final LocalDateTime NOW = LocalDateTime.of(2027, 6, 15, 12, 0);

	@Autowired
	MockMvc mvc;

	private static Optional<LocalDateTime> next(String start, int every, String unit) {
		return Occurrences.next(
				new Schedule(1, "x", "highBay", 1, "hours", every, unit, LocalDateTime.parse(start), true, false), NOW);
	}

	@Test
	void nextOccurrenceIsTheFirstAtOrAfterNow() {
		assertEquals(LocalDateTime.of(2027, 7, 1, 0, 0), next("2027-07-01T00:00", 1, "weeks").orElseThrow());
		assertEquals(NOW, next("2027-06-15T12:00", 1, "days").orElseThrow());
		assertEquals(NOW, next("2027-06-01T12:00", 2, "weeks").orElseThrow());
		assertEquals(LocalDateTime.of(2027, 6, 16, 11, 59), next("2027-06-01T11:59", 1, "days").orElseThrow());
		assertEquals(LocalDateTime.of(2027, 6, 15, 12, 30), next("1000-01-01T00:30", 1, "hours").orElseThrow());
		// month ends are counted from the original start
		assertEquals(LocalDateTime.of(2027, 6, 30, 0, 0), next("2027-01-31T00:00", 1, "months").orElseThrow());
		// not limited by the calendar horizon of two years
		assertEquals(LocalDateTime.of(2030, 1, 1, 0, 0), next("2020-01-01T00:00", 10, "years").orElseThrow());
		assertTrue(next("2027-01-01T00:00", Integer.MAX_VALUE, "years").isEmpty());
	}

	private long create() throws Exception {
		String body = "{\"description\":\"x\",\"machine\":\"conveyorBelt\",\"startDate\":\"2027-03-10\",\"duration\":30,"
				+ "\"durationUnit\":\"minutes\",\"repeatEvery\":1,\"repeatUnit\":\"weeks\"}";
		return M.readTree(mvc.perform(post("/api/schedules").contentType(MediaType.APPLICATION_JSON).content(body))
				.andExpect(status().isCreated()).andReturn().getResponse().getContentAsString()).get("scheduleId").asLong();
	}

	private static String edit(String description, String start, boolean apply, Boolean picked) {
		return "{\"description\":\"" + description + "\",\"machine\":\"highBay\",\"startTime\":\"" + start
				+ "\",\"duration\":2,\"durationUnit\":\"hours\",\"repeatEvery\":3,\"repeatUnit\":\"days\",\"applyToMonitoring\":" + apply
				+ (picked == null ? "" : ",\"timePicked\":" + picked) + "}";
	}

	private JsonNode save(long id, String body, int expected) throws Exception {
		return M.readTree(mvc.perform(put("/api/schedules/" + id).contentType(MediaType.APPLICATION_JSON).content(body))
				.andExpect(status().is(expected)).andReturn().getResponse().getContentAsString());
	}

	private JsonNode stored(long id) throws Exception {
		for (JsonNode s : M.readTree(mvc.perform(get("/api/schedules")).andReturn().getResponse().getContentAsString())) {
			if (s.get("scheduleId").asLong() == id) {
				return s;
			}
		}
		return null;
	}

	@Test
	void editingChangesEveryFieldAndKeepsAnUnchangedTimeUnconfirmed() throws Exception {
		long id = create();
		JsonNode saved = save(id, edit("New", "2027-04-01T00:00", true, null), 200);
		assertEquals(stored(id), saved);
		assertEquals("New", saved.get("description").asText());
		assertEquals("highBay", saved.get("machine").asText());
		assertEquals("2027-04-01T00:00", saved.get("startTime").asText());
		assertEquals(2, saved.get("duration").asInt());
		assertEquals("hours", saved.get("durationUnit").asText());
		assertEquals(3, saved.get("repeatEvery").asInt());
		assertEquals("days", saved.get("repeatUnit").asText());
		assertTrue(saved.get("applyToMonitoring").asBoolean());
		assertFalse(saved.get("exactTimeSpecified").asBoolean(), "only the date and other fields changed");
		assertFalse(saved.get("nextOccurrence").asText().isEmpty());
	}

	@Test
	void aChangedTimeOfDayConfirmsAndItStaysConfirmed() throws Exception {
		long id = create();
		assertTrue(save(id, edit("x", "2027-03-10T10:30", false, false), 200).get("exactTimeSpecified").asBoolean());
		assertTrue(save(id, edit("y", "2027-03-10T10:30", false, null), 200).get("exactTimeSpecified").asBoolean());
		assertTrue(save(id, edit("y", "2027-03-10T00:00", false, null), 200).get("exactTimeSpecified").asBoolean());
	}

	@Test
	void aPickedTimeConfirmsEvenWhenUnchanged() throws Exception {
		long id = create();
		assertTrue(save(id, edit("x", "2027-03-10T00:00", false, true), 200).get("exactTimeSpecified").asBoolean());
	}

	@Test
	void invalidChangesAreRefusedAndChangeNothing() throws Exception {
		long id = create();
		JsonNode before = stored(id);
		String good = edit("z", "2027-03-11T01:00", false, null);
		String[] bad = { "[]", good.replace("\"duration\":2", "\"duration\":0"), good.replace("\"z\"", "\" \""),
				good.replace("highBay", "oven"), good.replace("2027-03-11T01:00", "2027-03-11"),
				good.replace("2027-03-11T01:00", "2027-02-30T01:00"), good.replace("2027-03-11T01:00", "2027-03-11T24:30"),
				good.replace("\"startTime\":\"2027-03-11T01:00\",", ""), good.replace(",\"applyToMonitoring\":false", ""),
				edit("z", "2027-03-11T01:00", false, null).replace("}", ",\"timePicked\":\"yes\"}") };
		for (String body : bad) {
			assertFalse(save(id, body, 400).get("message").asText().isEmpty(), body);
		}
		assertEquals(before, stored(id));
		save(999999, good, 404);
	}

	@Test
	void suggestionsAreServedWithDefaultsAndRefuseABadWindow() throws Exception {
		JsonNode answer = M.readTree(mvc.perform(get("/api/schedules/suggestions?duration=2&unit=hours"))
				.andExpect(status().isOk()).andReturn().getResponse().getContentAsString());
		assertEquals(120, answer.get("durationMinutes").asInt());
		assertEquals("08:00", answer.get("windowStart").asText());
		assertEquals("16:00", answer.get("windowEnd").asText());
		assertEquals(1440, answer.get("profile").size());
		assertEquals(M.readTree("[{\"start\":\"23:00\",\"end\":\"01:00\",\"depletionPercent\":6},"
				+ "{\"start\":\"00:15\",\"end\":\"02:15\",\"depletionPercent\":16}]"), answer.get("slots"));
		JsonNode lenient = M.readTree(mvc.perform(get("/api/schedules/suggestions")).andReturn().getResponse().getContentAsString());
		assertEquals(60, lenient.get("durationMinutes").asInt());
		mvc.perform(get("/api/schedules/suggestions?windowStart=25:00")).andExpect(status().isBadRequest());
		mvc.perform(get("/api/schedules/suggestions?windowEnd=")).andExpect(status().isOk()).andReturn();
	}

	@Test
	void timelineIsServedForAMachineAndRefusedWithout() throws Exception {
		JsonNode answer = M.readTree(mvc.perform(get("/api/schedules/timeline?machine=highBay")).andExpect(status().isOk())
				.andReturn().getResponse().getContentAsString());
		java.time.YearMonth month = java.time.YearMonth.now();
		assertEquals(month.toString(), answer.get("month").asText());
		assertEquals(month.lengthOfMonth() * 24, answer.get("points").size());
		assertEquals(month.atDay(1) + "T00:00", answer.get("points").get(0).get("time").asText());
		assertEquals(2, answer.get("suggestions").size());
		mvc.perform(get("/api/schedules/timeline?machine=oven")).andExpect(status().isBadRequest());
		mvc.perform(get("/api/schedules/timeline")).andExpect(status().isBadRequest());
	}

	@Test
	void deleteRemovesTheScheduleOnce() throws Exception {
		long id = create();
		mvc.perform(delete("/api/schedules/" + id)).andExpect(status().isNoContent());
		assertNull(stored(id));
		mvc.perform(delete("/api/schedules/" + id)).andExpect(status().isNotFound());
		mvc.perform(delete("/api/schedules/abc")).andExpect(status().isNotFound());
		String calendar = mvc.perform(get("/api/schedules/occurrences?from=" + LocalDate.of(2027, 3, 1) + "&to=2027-03-31"))
				.andReturn().getResponse().getContentAsString();
		assertFalse(calendar.contains("\"scheduleId\":" + id + ","));
	}
}
