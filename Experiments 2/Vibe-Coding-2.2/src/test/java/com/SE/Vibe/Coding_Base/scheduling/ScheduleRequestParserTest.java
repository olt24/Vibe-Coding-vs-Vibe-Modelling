package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.time.LocalDate;
import org.junit.jupiter.api.Test;

class ScheduleRequestParserTest {

	private static final String OK = "{\"description\":\"Belt check\",\"machine\":\"conveyorBelt\",\"startDate\":\"2027-03-01\","
			+ "\"duration\":30,\"durationUnit\":\"minutes\",\"repeatEvery\":1,\"repeatUnit\":\"weeks\"}";

	private static JsonNode json(String text) throws Exception {
		return new ObjectMapper().readTree(text);
	}

	private static String problem(String text) throws Exception {
		return assertThrows(InvalidScheduleException.class, () -> ScheduleRequestParser.parse(json(text))).getMessage();
	}

	private static String without(String key) {
		return OK.replaceAll("\"" + key + "\":(\"[^\"]*\"|\\d+),?", "").replace(",}", "}");
	}

	@Test
	void aValidRequestIsAccepted() throws Exception {
		ScheduleRequest r = ScheduleRequestParser.parse(json(OK));
		assertEquals(new ScheduleRequest("Belt check", "conveyorBelt", LocalDate.of(2027, 3, 1), 30, "minutes", 1, "weeks"), r);
	}

	@Test
	void unknownKeysAreIgnored() throws Exception {
		ScheduleRequestParser.parse(json(OK.replace("}", ",\"extra\":[1,2],\"exactTimeSpecified\":true}")));
	}

	@Test
	void everyFieldIsRequired() throws Exception {
		for (String key : new String[] { "description", "machine", "startDate", "duration", "durationUnit", "repeatEvery", "repeatUnit" }) {
			String message = problem(without(key));
			assertTrue(message.contains(key) && message.contains("required"), key + ": " + message);
		}
		assertTrue(problem(OK.replace("\"Belt check\"", "null")).contains("description"));
	}

	@Test
	void theBodyMustBeAnObject() throws Exception {
		assertThrows(InvalidScheduleException.class, () -> ScheduleRequestParser.parse(null));
		assertTrue(problem("[1]").contains("object"));
		assertTrue(problem("\"x\"").contains("object"));
		assertTrue(problem("5").contains("object"));
	}

	@Test
	void aBlankDescriptionIsRefused() throws Exception {
		assertTrue(problem(OK.replace("Belt check", "")).contains("description"));
		assertTrue(problem(OK.replace("Belt check", "   ")).contains("description"));
		assertTrue(problem(OK.replace("\"Belt check\"", "5")).contains("description"));
	}

	@Test
	void anUnknownMachineIsRefusedAndAllSixKeysAreAccepted() throws Exception {
		assertTrue(problem(OK.replace("conveyorBelt", "toaster")).contains("machine"));
		assertTrue(problem(OK.replace("conveyorBelt", "vacuumGripper-1")).contains("machine"));
		for (String key : Schedule.MACHINES) {
			ScheduleRequestParser.parse(json(OK.replace("conveyorBelt", key)));
		}
	}

	@Test
	void theDateMustBeARealDateWrittenYyyyMmDd() throws Exception {
		for (String bad : new String[] { "2027-02-30", "2027-13-01", "01.03.2027", "2027-3-1", "20270301", "", "+12345-01-01", "2027-03-01T00:00" }) {
			assertTrue(problem(OK.replace("2027-03-01", bad)).contains("startDate"), bad);
		}
		assertTrue(problem(OK.replace("\"2027-03-01\"", "20270301")).contains("startDate"));
		assertTrue(problem(OK.replace("2027-03-01", "1969-12-31")).contains("1970"));
		assertTrue(problem(OK.replace("2027-03-01", "0001-01-01")).contains("1970"));
		ScheduleRequestParser.parse(json(OK.replace("2027-03-01", "1970-01-01")));
		ScheduleRequestParser.parse(json(OK.replace("2027-03-01", "9999-12-31")));
		ScheduleRequestParser.parse(json(OK.replace("2027-03-01", "2028-02-29")));
	}

	@Test
	void unitsMustBeFromTheirLists() throws Exception {
		assertTrue(problem(OK.replace("minutes", "seconds")).contains("durationUnit"));
		assertTrue(problem(OK.replace("minutes", "Minutes")).contains("durationUnit"));
		assertTrue(problem(OK.replace("weeks", "fortnights")).contains("repeatUnit"));
		for (String unit : Schedule.REPEAT_UNITS) {
			ScheduleRequestParser.parse(json(OK.replace("weeks", unit)));
		}
		ScheduleRequestParser.parse(json(OK.replace("minutes", "hours")));
	}

	@Test
	void durationAndIntervalAreWholeNumbersOfAtLeastOne() throws Exception {
		assertTrue(problem(OK.replace("\"duration\":30", "\"duration\":0")).contains("duration"));
		assertTrue(problem(OK.replace("\"duration\":30", "\"duration\":-5")).contains("duration"));
		assertTrue(problem(OK.replace("\"duration\":30", "\"duration\":\"30\"")).contains("duration"));
		assertTrue(problem(OK.replace("\"duration\":30", "\"duration\":2.5")).contains("duration"));
		assertTrue(problem(OK.replace("\"duration\":30", "\"duration\":30.0")).contains("duration"));
		assertTrue(problem(OK.replace("\"duration\":30", "\"duration\":2147483648")).contains("duration"));
		assertTrue(problem(OK.replace("\"repeatEvery\":1", "\"repeatEvery\":0")).contains("repeatEvery"));
		assertTrue(problem(OK.replace("\"repeatEvery\":1", "\"repeatEvery\":true")).contains("repeatEvery"));
		ScheduleRequestParser.parse(json(OK.replace("\"repeatEvery\":1", "\"repeatEvery\":2147483647")));
	}
}
