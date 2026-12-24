package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.time.LocalDateTime;
import java.util.List;
import org.junit.jupiter.api.Test;

class ScheduleCsvTest {

	private static Schedule s(String desc, String machine, String unit, boolean exact) {
		return new Schedule(1, desc, machine, 30, unit, 1, "weeks", LocalDateTime.of(2027, 3, 1, 0, 0), exact, false);
	}

	@Test
	void theHeaderIsUnquotedAndAloneWithoutSchedules() {
		assertEquals("machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified\n", ScheduleCsv.write(List.of()));
	}

	@Test
	void theAc13RowHasEveryFieldQuoted() {
		String csv = ScheduleCsv.write(List.of(s("Belt check", "conveyorBelt", "minutes", false)));
		assertEquals(ScheduleCsv.HEADER + "\n\"conveyorBelt\",\"Belt check\",\"2027-03-01T00:00\",\"30\",\"minutes\",\"1\",\"weeks\",\"false\"\n", csv);
	}

	@Test
	void innerQuotesAreDoubledAndCommasAndNewlinesStayInsideTheField() {
		String csv = ScheduleCsv.write(List.of(s("say \"hi\", ok", "highBay", "hours", true)));
		assertEquals("\"highBay\",\"say \"\"hi\"\", ok\",\"2027-03-01T00:00\",\"30\",\"hours\",\"1\",\"weeks\",\"true\"", csv.split("\n")[1]);
		assertEquals("\"\"\"\"", ScheduleCsv.quote("\""));
		assertEquals("\"\"", ScheduleCsv.quote(""));
	}

	@Test
	void rowsFollowTheGivenOrderAndLinesEndWithNewlineOnly() {
		String csv = ScheduleCsv.write(List.of(s("b", "highBay", "hours", false), s("a", "sortingLine", "hours", false)));
		String[] lines = csv.split("\n");
		assertEquals(3, lines.length);
		assertEquals(true, lines[1].startsWith("\"highBay\",\"b\""));
		assertEquals(true, lines[2].startsWith("\"sortingLine\",\"a\""));
		assertEquals(false, csv.contains("\r"));
		assertEquals(true, csv.endsWith("\n"));
	}
}
