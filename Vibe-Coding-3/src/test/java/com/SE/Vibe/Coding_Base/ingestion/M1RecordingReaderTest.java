package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;

import org.junit.jupiter.api.Test;

class M1RecordingReaderTest {

	@Test
	void splitsFieldsAndUnescapesQuotes() {
		assertEquals(List.of("a/b c", "{\"value\": \"x, y\"}", "0", "True", "", "z"),
				M1Recording.fields("a/b c,\"{\"\"value\"\": \"\"x, y\"\"}\",0,True,,z"));
	}

	@Test
	void readsAllLinesWithSixFields() {
		List<List<String>> lines = M1Recording.lines();

		assertEquals(31_911, lines.size());
		for (List<String> line : lines) {
			assertEquals(6, line.size(), line.toString());
			assertTrue(line.get(0).startsWith("PLC/"), line.get(0));
			assertTrue(line.get(1).startsWith("{\"value\": ") && line.get(1).endsWith("\"}"), line.get(1));
		}
	}
}
