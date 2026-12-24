package com.SE.Vibe.Coding_Base.replay;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

class RecordingTest {

	static final Path M1 = Path.of(System.getProperty("recording", "../material/simple_process.csv"));

	private static Recording recording;
	private static List<String> lines;

	@TempDir
	Path directory;

	@BeforeAll
	static void read() throws IOException {
		recording = Recording.read(M1);
		lines = Files.readAllLines(M1, StandardCharsets.ISO_8859_1);
	}

	@Test
	void readsAllLinesOfM1() {
		assertEquals(31_911, recording.messages().size());
		assertEquals(31_911, lines.size());
	}

	/** Quoting each payload again must give back the line, byte for byte. */
	@Test
	void keepsEveryTopicAndPayloadByteAndRemovesOnlyTheQuoting() {
		for (int i = 0; i < lines.size(); i++) {
			Recording.Message message = recording.messages().get(i);
			String payload = new String(message.payload(), StandardCharsets.ISO_8859_1);
			String start = message.topic() + ",\"" + payload.replace("\"", "\"\"") + "\",";

			assertTrue(lines.get(i).startsWith(start), "line " + (i + 1));
			assertTrue(payload.startsWith("{") && payload.endsWith("}"), "line " + (i + 1));
		}
	}

	@Test
	void takesTheOffsetsFromTheReceiveTimes() {
		BigDecimal first = receiveTime(lines.get(0));
		for (int i = 0; i < lines.size(); i++) {
			long expected = receiveTime(lines.get(i)).subtract(first).movePointRight(9).longValueExact();

			assertEquals(expected, recording.messages().get(i).offsetNanos(), "line " + (i + 1));
		}
		assertEquals(0, recording.messages().get(0).offsetNanos());
		// 1747051334.0429513 - 1747051334.0426989
		assertEquals(252_400, recording.messages().get(1).offsetNanos());
	}

	@Test
	void takesTheGapBetweenPassesFromTheFirstLine() {
		assertEquals(40_951_251, recording.firstGapNanos());
	}

	@Test
	void givesTheSameBytesForCrLfLineEnds() throws IOException {
		Recording crLf = read("a/b,\"{\"\"value\"\": 1}\",0,False,10.5,0.25\r\nc,x,0,True,11.0,0.5\r\n");

		assertArrayEquals("{\"value\": 1}".getBytes(StandardCharsets.UTF_8), crLf.messages().get(0).payload());
		assertEquals(500_000_000, crLf.messages().get(1).offsetNanos());
		assertEquals(250_000_000, crLf.firstGapNanos());
	}

	@ParameterizedTest
	@ValueSource(strings = { "a,b,0,False,1.0", "a,b,0,False,1.0,0.1,extra", "a,\"b,0,False,1.0,0.1",
			"a,b,0,False,later,0.1", "a,b,0,False,0.5,0.1", "" })
	void namesTheLineThatIsUnusable(String badSecondLine) {
		String text = "a,b,0,False,1.0,0.1\n" + badSecondLine + "\na,b,0,False,2.0,0.1\n";

		IllegalArgumentException failure = assertThrows(IllegalArgumentException.class, () -> read(text));

		assertTrue(failure.getMessage().startsWith("Line 2 "), failure.getMessage());
	}

	@Test
	void rejectsAnEmptyRecording() {
		assertThrows(IllegalArgumentException.class, () -> read(""));
	}

	private Recording read(String text) throws IOException {
		Path file = Files.writeString(directory.resolve("recording.csv"), text, StandardCharsets.ISO_8859_1);
		return Recording.read(file);
	}

	/** The fifth field; the last two fields never contain commas. */
	private static BigDecimal receiveTime(String line) {
		String[] parts = line.split(",");
		return new BigDecimal(parts[parts.length - 2]);
	}
}
