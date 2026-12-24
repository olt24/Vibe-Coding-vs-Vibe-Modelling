package replay;

import static org.junit.jupiter.api.Assertions.*;

import java.io.IOException;
import java.io.StringReader;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import org.junit.jupiter.api.Test;

class CsvParserTest {

	static final String EXAMPLE = "PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumSensVerticalEncoderCounter,"
			+ "\"{\"\"value\"\": 1770, \"\"timestamp\"\": \"\"2025-05-12T11:59:13.992112+00:00Z\"\"}\",0,True,1747051334.0426989,0.04095125198364258";

	@Test
	void parsesTheSrsExampleLine() throws IOException {
		List<ReplayMessage> list = CsvParser.parseMessages(new StringReader(EXAMPLE + "\n"));
		assertEquals(1, list.size());
		ReplayMessage m = list.get(0);
		assertEquals("PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumSensVerticalEncoderCounter", m.topic());
		assertEquals("{\"value\": 1770, \"timestamp\": \"2025-05-12T11:59:13.992112+00:00Z\"}", m.payload());
		assertEquals(0, m.qos());
		assertTrue(m.retain());
		assertEquals(1747051334.0426989, m.receiveTime());
		assertEquals(0.04095125198364258, m.gapSeconds());
	}

	@Test
	void retainFalseIsNotRetained() throws IOException {
		String line = "a/b,\"{}\",1,False,10.5,0.5";
		ReplayMessage m = CsvParser.parseMessages(new StringReader(line)).get(0);
		assertFalse(m.retain());
		assertEquals(1, m.qos());
	}

	@Test
	void quotedFieldMayContainCommasAndQuotes() throws IOException {
		List<String[]> r = CsvParser.parse(new StringReader("x,\"a,b \"\"c\"\"\",y\n"));
		assertArrayEquals(new String[] { "x", "a,b \"c\"", "y" }, r.get(0));
	}

	@Test
	void handlesCrLfAndMissingFinalNewline() throws IOException {
		List<String[]> r = CsvParser.parse(new StringReader("a,b\r\nc,d"));
		assertEquals(2, r.size());
		assertArrayEquals(new String[] { "c", "d" }, r.get(1));
	}

	@Test
	void rejectsMalformedRecords() {
		assertThrows(IOException.class, () -> CsvParser.parseMessages(new StringReader("a,b,c\n")));
		assertThrows(IOException.class, () -> CsvParser.parseMessages(new StringReader("a,\"{}\",0,Maybe,1,1\n")));
		assertThrows(IOException.class, () -> CsvParser.parse(new StringReader("a,\"unterminated")));
	}

	@Test
	void realFileHas31911Messages() throws IOException {
		Path file = Path.of("..", "material", "simple_process.csv");
		try (var in = Files.newBufferedReader(file, StandardCharsets.UTF_8)) {
			List<ReplayMessage> list = CsvParser.parseMessages(in);
			assertEquals(31911, list.size());
			assertTrue(list.get(0).topic().startsWith("PLC/"));
			// about 226 s from first to last message
			double span = list.get(list.size() - 1).receiveTime() - list.get(0).receiveTime();
			assertTrue(span > 200 && span < 250, "span " + span);
		}
	}
}
