package replay;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.math.BigDecimal;
import java.util.List;
import org.junit.jupiter.api.Test;

class CsvRecordParserTest {

	// A record of M-1 (first record of the file).
	static final String LINE = "PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumSensVerticalEncoderCounter,"
			+ "\"{\"\"value\"\": 1770, \"\"timestamp\"\": \"\"2025-05-12T11:59:13.992112+00:00Z\"\"}\",0,True,1747051334.0426989,0.04095125198364258";

	@Test
	void parsesSixFieldsWithDoubledQuotes() {
		List<String[]> records = CsvRecordParser.parse(LINE + "\n");
		assertEquals(1, records.size());
		String[] f = records.get(0);
		assertEquals(6, f.length);
		assertEquals("PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumSensVerticalEncoderCounter", f[0]);
		assertEquals("{\"value\": 1770, \"timestamp\": \"2025-05-12T11:59:13.992112+00:00Z\"}", f[1]);
		assertEquals("0", f[2]);
		assertEquals("True", f[3]);
		assertEquals("1747051334.0426989", f[4]);
		assertEquals("0.04095125198364258", f[5]);
	}

	@Test
	void messageReadsTrueAndFalse() {
		Message t = Message.fromFields(CsvRecordParser.parse(LINE).get(0));
		assertTrue(t.retained());
		assertEquals(0, t.qos());
		assertEquals(new BigDecimal("1747051334.0426989"), t.receiveTime());
		Message f = Message.fromFields(CsvRecordParser.parse(LINE.replace(",True,", ",False,")).get(0));
		assertFalse(f.retained());
	}

	@Test
	void commaInsideQuotedPayloadDoesNotSplit() {
		String[] f = CsvRecordParser.parse("a,\"x,y\",0,False,1.5,0.1\n").get(0);
		assertEquals(6, f.length);
		assertEquals("x,y", f[1]);
	}

	@Test
	void handlesCrLfAndMissingFinalNewline() {
		List<String[]> r = CsvRecordParser.parse("a,b\r\nc,d");
		assertEquals(2, r.size());
		assertArrayEquals(new String[] { "c", "d" }, r.get(1));
	}

	@Test
	void rejectsBadFlagAndFieldCount() {
		assertThrows(IllegalArgumentException.class, () -> Message.fromFields(new String[] { "a", "b", "0", "true", "1", "1" }));
		assertThrows(IllegalArgumentException.class, () -> Message.fromFields(new String[] { "a", "b" }));
		assertThrows(IllegalArgumentException.class, () -> CsvRecordParser.parse("a,\"open"));
	}
}
