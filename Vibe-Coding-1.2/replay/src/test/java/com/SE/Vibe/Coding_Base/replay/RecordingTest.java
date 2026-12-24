package com.SE.Vibe.Coding_Base.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.NoSuchFileException;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class RecordingTest {

	private static Recording m1;

	@BeforeAll
	static void readM1() throws IOException {
		m1 = Recording.read(Path.of(System.getProperty("ftdt.recording")));
	}

	@Test
	void readsAll31911Lines() {
		assertEquals(31_911, m1.messages().size());
	}

	@Test
	void keepsTopicsAndPayloadBytesWithoutTheCsvQuoting() {
		Recording.Message first = m1.messages().get(0);

		assertEquals("PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumSensVerticalEncoderCounter",
				first.topic());
		assertEquals("{\"value\": 1770, \"timestamp\": \"2025-05-12T11:59:13.992112+00:00Z\"}",
				new String(first.payload(), StandardCharsets.UTF_8));
	}

	@Test
	void everyPayloadIsIntactJson() throws IOException {
		ObjectMapper json = new ObjectMapper();
		for (Recording.Message message : m1.messages()) {
			assertTrue(json.readTree(message.payload()).isContainerNode(), message.topic());
		}
	}

	@Test
	void takesOffsetsFromTheReceiveTimes() {
		assertEquals(0, m1.messages().get(0).offsetNanos());
		// Receive times of lines 1 and 2: 1747051334.0426989 and 1747051334.0429513.
		assertEquals(252_400, m1.messages().get(1).offsetNanos());
		long previous = 0;
		for (Recording.Message message : m1.messages()) {
			assertTrue(message.offsetNanos() >= previous);
			previous = message.offsetNanos();
		}
		assertEquals(226.288, previous / 1e9, 0.001);
	}

	@Test
	void takesThePassGapFromTheSixthFieldOfTheFirstLine() {
		assertEquals(40_951_252, m1.passGapNanos());
		assertEquals(m1.messages().get(31_910).offsetNanos() + 40_951_252, m1.passPeriodNanos());
	}

	@Test
	void theRecordingPeaksAt416MessagesInASecond() {
		Map<Long, Integer> perSecond = new HashMap<>();
		for (Recording.Message message : m1.messages()) {
			perSecond.merge(message.offsetNanos() / 1_000_000_000, 1, Integer::sum);
		}

		assertEquals(416, perSecond.values().stream().mapToInt(Integer::intValue).max().orElseThrow());
	}

	@Test
	void namesTheLineThatIsNotARecordingLine(@TempDir Path directory) throws IOException {
		Path file = Files.write(directory.resolve("bad.csv"),
				List.of("a/b,\"{}\",0,True,100.5,0.1", "a/b,\"{}\",0,True,101.0"));

		IllegalArgumentException failure = assertThrows(IllegalArgumentException.class, () -> Recording.read(file));

		assertTrue(failure.getMessage().startsWith("Line 2 of "), failure.getMessage());
	}

	@Test
	void rejectsAnEmptyFile(@TempDir Path directory) throws IOException {
		Path file = Files.createFile(directory.resolve("empty.csv"));

		assertThrows(IllegalArgumentException.class, () -> Recording.read(file));
	}

	@Test
	void reportsAMissingFile(@TempDir Path directory) {
		assertThrows(NoSuchFileException.class, () -> Recording.read(directory.resolve("missing.csv")));
	}
}
