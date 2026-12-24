package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.*;

import java.nio.charset.StandardCharsets;
import org.junit.jupiter.api.Test;

class ParsersTest {

	private static byte[] b(String s) {
		return s.getBytes(StandardCharsets.UTF_8);
	}

	@Test
	void machineTopicGivesPrefixAndSignal() {
		var p = TopicParser.parse("PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting").orElseThrow();
		assertEquals("PLC/Island 1/ConveyorBelt/ConveyorBelt01", p.machinePrefix());
		assertEquals("isExecuting", p.signal());
	}

	@Test
	void eventTopicOfAMachineIsKept() {
		var p = TopicParser.parse("PLC/Island 1/HighBay/HighBay01/events/output/machine_feedback").orElseThrow();
		assertEquals("PLC/Island 1/HighBay/HighBay01", p.machinePrefix());
		assertEquals("machine_feedback", p.signal());
	}

	@Test
	void islandLevelEventsAreIgnored() {
		assertTrue(TopicParser.parse("PLC/Island 1/events/received/message").isEmpty());
	}

	@Test
	void shortTopicsAreIgnored() {
		assertTrue(TopicParser.parse("PLC/Island 1/HighBay/HighBay01").isEmpty());
		assertTrue(TopicParser.parse("PLC").isEmpty());
		assertTrue(TopicParser.parse("").isEmpty());
		assertTrue(TopicParser.parse(null).isEmpty());
	}

	@Test
	void fifthSegmentMustBeEventsOrMeasurements() {
		assertTrue(TopicParser.parse("PLC/Island 1/HighBay/HighBay01/config/x/y").isEmpty());
		assertTrue(TopicParser.parse("PLC/Island 1/HighBay/HighBay01/measurements/sig").isPresent());
	}

	@Test
	void validPayloadGivesValue() {
		var r = PayloadParser.parse(b("{\"value\": true, \"timestamp\": \"2025-05-12T11:59:13.992112+00:00Z\"}"));
		assertTrue(r.ok());
		assertTrue(r.value().isBoolean());
		assertTrue(PayloadParser.parse(b("{\"value\": 1770}")).value().isIntegralNumber());
	}

	@Test
	void payloadWithoutTimestampIsValid() {
		assertTrue(PayloadParser.parse(b("{\"value\": true}")).ok());
	}

	@Test
	void badPayloadsAreClassified() {
		assertEquals(PayloadParser.Problem.EMPTY, PayloadParser.parse(new byte[0]).problem());
		assertEquals(PayloadParser.Problem.NOT_AN_OBJECT, PayloadParser.parse(b("not json")).problem());
		assertEquals(PayloadParser.Problem.NOT_AN_OBJECT, PayloadParser.parse(b("[1,2]")).problem());
		assertEquals(PayloadParser.Problem.NOT_AN_OBJECT, PayloadParser.parse(b("true")).problem());
		assertEquals(PayloadParser.Problem.NO_VALUE, PayloadParser.parse(b("{\"timestamp\": 1}")).problem());
		assertEquals(PayloadParser.Problem.NO_VALUE, PayloadParser.parse(b("{\"value\": null}")).problem());
	}

	@Test
	void sizeLimitIs102400Bytes() {
		String head = "{\"value\": \"";
		String tail = "\"}";
		int fill = PayloadParser.MAX_BYTES - head.length() - tail.length();
		byte[] atLimit = b(head + "x".repeat(fill) + tail);
		assertEquals(PayloadParser.MAX_BYTES, atLimit.length);
		assertTrue(PayloadParser.parse(atLimit).ok());
		byte[] over = b(head + "x".repeat(fill + 1) + tail);
		assertEquals(PayloadParser.Problem.TOO_LARGE, PayloadParser.parse(over).problem());
	}
}
