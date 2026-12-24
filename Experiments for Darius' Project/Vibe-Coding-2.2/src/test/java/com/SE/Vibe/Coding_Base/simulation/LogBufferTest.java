package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.LocalDateTime;
import java.util.List;
import org.junit.jupiter.api.Test;

class LogBufferTest {

	private final LogBuffer buffer = new LogBuffer(() -> LocalDateTime.of(2026, 12, 6, 9, 5, 3, 7_000_000));

	@Test
	void linesCarryTheTimestampAndTheText() {
		buffer.add("Slot finished: 5/5 workpieces");
		assertEquals(List.of("2026-12-06 09:05:03.007 Slot finished: 5/5 workpieces"), buffer.window());
	}

	@Test
	void exactly400LinesAreAllKept() {
		for (int i = 1; i <= 400; i++) {
			buffer.add("line " + i);
		}
		List<String> w = buffer.window();
		assertEquals(400, w.size());
		assertTrue(w.get(0).endsWith("line 1"));
		assertTrue(w.get(399).endsWith("line 400"));
	}

	@Test
	void line401ReplacesTheOldestTwoByTheSkippedLine() {
		for (int i = 1; i <= 401; i++) {
			buffer.add("line " + i);
		}
		List<String> w = buffer.window();
		assertEquals(400, w.size());
		assertEquals("2 lines skipped", w.get(0));
		assertTrue(w.get(1).endsWith("line 3"));
		assertTrue(w.get(399).endsWith("line 401"));
	}

	@Test
	void thousandLinesGiveOneSkippedLineWithTheRightCount() {
		for (int i = 1; i <= 1000; i++) {
			buffer.add("line " + i);
		}
		List<String> w = buffer.window();
		assertEquals(400, w.size());
		assertEquals("601 lines skipped", w.get(0));
		assertEquals(1, w.stream().filter(l -> l.endsWith(" lines skipped")).count());
		assertTrue(w.get(1).endsWith("line 602"));
		assertTrue(w.get(399).endsWith("line 1000"));
	}

	@Test
	void theVersionChangesWithEveryLine() {
		long before = buffer.version();
		buffer.add("x");
		assertNotEquals(before, buffer.version());
		assertEquals(buffer.version(), buffer.version());
	}
}
