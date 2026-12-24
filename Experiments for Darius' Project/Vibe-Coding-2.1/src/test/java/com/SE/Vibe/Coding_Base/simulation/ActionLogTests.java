package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class ActionLogTests {

	private static final Clock CLOCK = Clock.fixed(Instant.parse("2026-03-04T05:06:07.089Z"), ZoneOffset.UTC);

	private static ActionLog filled(int count) {
		ActionLog log = new ActionLog(CLOCK, false);
		for (int i = 1; i <= count; i++) {
			log.add("line " + i);
		}
		return log;
	}

	@Test
	void stampsEveryLineWithTheLocalTime() {
		assertEquals(List.of("2026-03-04 05:06:07.089 line 1"), filled(1).lines());
		assertEquals(List.of(), filled(0).lines());
	}

	@Test
	void keepsAllLinesUpToTheWindow() {
		List<String> lines = filled(400).lines();

		assertEquals(400, lines.size());
		assertTrue(lines.get(0).endsWith(" line 1"));
		assertTrue(lines.get(399).endsWith(" line 400"));
	}

	@ParameterizedTest
	@CsvSource({ "401,2,3", "402,3,4", "502,103,104", "100000,99601,99602" })
	void summarisesTheDroppedLinesInOne(int count, int skipped, int firstKept) {
		ActionLog log = filled(count);
		List<String> lines = log.lines();

		assertEquals(400, lines.size());
		assertEquals(skipped + " lines skipped", lines.get(0));
		assertTrue(lines.get(1).endsWith(" line " + firstKept));
		assertTrue(lines.get(399).endsWith(" line " + count));
		assertEquals(count, log.count());
	}
}
