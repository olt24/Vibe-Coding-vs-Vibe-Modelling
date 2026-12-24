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

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

class RecordingTest {

	private static final Path M1 = Path.of("material", "simple_process.csv");

	/** Rebuilding each line from what was parsed shows that only the CSV quoting was removed. */
	@Test
	void parsesAll31911LinesOfM1WithoutChangingAByte() throws IOException {
		List<String> lines = Files.readAllLines(M1, StandardCharsets.ISO_8859_1);
		Recording recording = Recording.read(M1);

		assertEquals(31_911, lines.size());
		assertEquals(31_911, recording.messages().size());
		BigDecimal first = null;
		for (int i = 0; i < lines.size(); i++) {
			Recording.Message message = recording.messages().get(i);
			String payload = new String(message.payload(), StandardCharsets.ISO_8859_1);
			String[] tail = tail(lines.get(i));
			assertEquals(lines.get(i), message.topic() + ",\"" + payload.replace("\"", "\"\"") + "\","
					+ String.join(",", tail), "line " + (i + 1));
			BigDecimal received = new BigDecimal(tail[2]);
			first = first == null ? received : first;
			assertEquals(received.subtract(first).movePointRight(9).longValue(), message.offsetNanos(),
					"offset of line " + (i + 1));
		}
	}

	/** QoS, retain flag, receive time and delta: the four fields after the quoted payload. */
	private static String[] tail(String line) {
		String[] parts = line.split(",");
		return List.of(parts).subList(parts.length - 4, parts.length).toArray(String[]::new);
	}

	@Test
	void offsetsStartAtZeroAndThePassGapIsFieldSixOfTheFirstLine() throws IOException {
		Recording recording = Recording.read(M1);

		assertEquals(0, recording.messages().get(0).offsetNanos());
		assertEquals(40_951_251, recording.passGapNanos());
		assertEquals(226.288, recording.durationNanos() / 1e9, 0.001);
	}

	@Test
	void keepsBytesOutsideAsciiAndUnquotesFields(@TempDir Path directory) throws IOException {
		Path file = directory.resolve("r.csv");
		Files.writeString(file, "a/ü,\"{\"\"value\"\": \"\"é, ü\"\"}\",0,False,10.5,0.25\r\n"
				+ "b,plain,1,True,12.0000000001,1.5\r\n", StandardCharsets.UTF_8);

		Recording recording = Recording.read(file);

		assertEquals("a/ü", recording.messages().get(0).topic());
		assertArrayEquals("{\"value\": \"é, ü\"}".getBytes(StandardCharsets.UTF_8),
				recording.messages().get(0).payload());
		assertEquals(1_500_000_000, recording.messages().get(1).offsetNanos());
		assertEquals(250_000_000, recording.passGapNanos());
	}

	@ParameterizedTest
	@ValueSource(strings = {
			"a,b,0,False,1.0", "a,b,0,False,1.0,0.1,extra", "a,\"b,0,False,1.0,0.1", "a,b,0,False,soon,0.1",
			",b,0,False,1.0,0.1", "a,b,0,False,0.5,0.1", "" })
	void reportsTheNumberOfAMalformedLine(String second, @TempDir Path directory) throws IOException {
		Path file = directory.resolve("r.csv");
		Files.writeString(file, "a,b,0,False,1.0,0.1\n" + second + "\n");

		IOException failure = assertThrows(IOException.class, () -> Recording.read(file));

		assertTrue(failure.getMessage().startsWith("line 2 "), failure.getMessage());
	}

	@Test
	void rejectsAnEmptyFileAndANegativeGap(@TempDir Path directory) throws IOException {
		Path empty = Files.createFile(directory.resolve("empty.csv"));
		Path negative = Files.writeString(directory.resolve("negative.csv"), "a,b,0,False,1.0,-1\n");

		assertThrows(IOException.class, () -> Recording.read(empty));
		assertThrows(IOException.class, () -> Recording.read(negative));
	}
}
