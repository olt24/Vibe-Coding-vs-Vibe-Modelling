package com.SE.Vibe.Coding_Base.simulation.run;

import static org.junit.jupiter.api.Assertions.*;

import java.time.LocalDateTime;
import java.util.List;
import org.junit.jupiter.api.Test;

class SlotLogTest {

	private static SlotLog logOf(int lines) {
		SlotLog log = new SlotLog();
		for (int i = 1; i <= lines; i++) {
			log.add("line " + i);
		}
		return log;
	}

	private static String text(String line) {
		return line.substring(24);
	}

	@Test
	void emptyLogHasAnEmptyWindow() {
		assertTrue(new SlotLog().window().isEmpty());
		assertEquals(0, new SlotLog().total());
	}

	@Test
	void linesCarryATimestampAndTheText() {
		SlotLog log = new SlotLog();
		log.add(LocalDateTime.of(2026, 6, 15, 12, 30, 5, 123_000_000), "Slot finished: 2/2 workpieces");
		assertEquals("2026-06-15 12:30:05.123 Slot finished: 2/2 workpieces", log.window().get(0));
		log.add("now");
		assertTrue(log.window().get(1).matches("\\d{4}-\\d\\d-\\d\\d \\d\\d:\\d\\d:\\d\\d\\.\\d{3} now"));
	}

	@Test
	void upToFourHundredLinesAreAllKept() {
		for (int n : new int[] { 1, 399, 400 }) {
			List<String> w = logOf(n).window();
			assertEquals(n, w.size());
			assertEquals("line 1", text(w.get(0)));
			assertEquals("line " + n, text(w.get(n - 1)));
			assertTrue(w.stream().noneMatch(l -> l.contains("lines skipped")));
		}
	}

	@Test
	void oneLineOverTheLimitSkipsTwoLines() {
		List<String> w = logOf(401).window();
		assertEquals(400, w.size());
		assertEquals("2 lines skipped", w.get(0), "401 - 399 = 2, and the skipped line has no timestamp");
		assertEquals("line 3", text(w.get(1)));
		assertEquals("line 401", text(w.get(399)));
	}

	@Test
	void aThousandLinesGiveTheNewest399AndTheCorrectSkippedCount() {
		SlotLog log = logOf(1000);
		List<String> w = log.window();
		assertEquals(400, w.size());
		assertEquals("601 lines skipped", w.get(0));
		assertEquals("line 602", text(w.get(1)));
		assertEquals("line 1000", text(w.get(399)));
		assertEquals(1000, log.total());
		assertEquals(1, w.stream().filter(l -> l.contains("lines skipped")).count());
	}

	@Test
	void theSkippedCountIsCorrectForManyLengths() {
		for (int n : new int[] { 402, 500, 799, 800, 801, 5000 }) {
			List<String> w = logOf(n).window();
			assertEquals(400, w.size(), "n=" + n);
			assertEquals((n - 399) + " lines skipped", w.get(0), "n=" + n);
			assertEquals("line " + (n - 398), text(w.get(1)), "n=" + n);
			assertEquals("line " + n, text(w.get(399)), "n=" + n);
		}
	}

	@Test
	void memoryStaysBoundedForVeryLongLogs() {
		SlotLog log = new SlotLog();
		for (int i = 0; i < 200_000; i++) {
			log.add("line " + i);
		}
		assertEquals(200_000, log.total());
		assertEquals(400, log.window().size());
		assertEquals("199601 lines skipped", log.window().get(0));
	}

	@Test
	void theWindowIsACopy() {
		SlotLog log = logOf(3);
		List<String> w = log.window();
		log.add("later");
		assertEquals(3, w.size());
		assertEquals(4, log.window().size());
	}

	@Test
	void concurrentWritersLoseNoLine() throws Exception {
		SlotLog log = new SlotLog();
		Thread[] threads = new Thread[4];
		for (int t = 0; t < threads.length; t++) {
			threads[t] = new Thread(() -> {
				for (int i = 0; i < 5_000; i++) {
					log.add("x");
				}
			});
			threads[t].start();
		}
		for (Thread t : threads) {
			t.join();
		}
		assertEquals(20_000, log.total());
	}
}
