package com.SE.Vibe.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.file.Path;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

class RecordingTests {

	/** The example line of SRS 1.4. */
	private static final String EXAMPLE = "PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/"
			+ "vacuumSensRotEncoderCounter,\"{\"\"value\"\": 2690, \"\"timestamp\"\": "
			+ "\"\"2025-05-12T11:59:13.992289+00:00Z\"\"}\",0,True,1747051334.0429513,0.0002524852752685547\n";

	@Test
	void readsTheExampleLine() {
		RecordedMessage message = Recording.parse(EXAMPLE).messages().get(0);

		assertEquals("PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumSensRotEncoderCounter",
				message.topic());
		assertEquals("{\"value\": 2690, \"timestamp\": \"2025-05-12T11:59:13.992289+00:00Z\"}", message.payload());
		assertEquals(0, message.qos());
		assertTrue(message.retained());
		assertEquals(0, message.offsetNanos());
		assertEquals(252_485, Recording.parse(EXAMPLE).passGapNanos());
	}

	@Test
	void readsTheRetainFlagAndTheOffset() {
		Recording recording = Recording.parse("a,x,0,True,100.5,0.25\r\nb,y,1,False,102.75,2.25\r\n");

		assertTrue(recording.messages().get(0).retained());
		assertFalse(recording.messages().get(1).retained());
		assertEquals(1, recording.messages().get(1).qos());
		assertEquals(2_250_000_000L, recording.messages().get(1).offsetNanos());
		assertEquals(250_000_000L, recording.passGapNanos());
	}

	@Test
	void keepsCommasQuotesAndLineBreaksInQuotedFields() {
		assertEquals(List.of(List.of("a,b", "say \"hi\"", "two\nlines", "")),
				CsvReader.read("\"a,b\",\"say \"\"hi\"\"\",\"two\nlines\",\n"));
	}

	@ParameterizedTest
	@ValueSource(strings = {
			"t,p,0,True,1.0",
			"t,p,0,True,1.0,0.1,extra",
			",p,0,True,1.0,0.1",
			"t,p,3,True,1.0,0.1",
			"t,p,x,True,1.0,0.1",
			"t,p,0,true,1.0,0.1",
			"t,p,0,True,noon,0.1",
			"t,\"p,0,True,1.0,0.1",
			"t,\"p\"q,0,True,1.0,0.1",
			"t,p\"q,0,True,1.0,0.1"
	})
	void namesTheBrokenRecord(String broken) {
		IllegalArgumentException problem = assertThrows(IllegalArgumentException.class,
				() -> Recording.parse("t,p,0,False,1.0,0.1\n" + broken + "\n"));

		assertTrue(problem.getMessage().startsWith("Record 2:"), problem.getMessage());
	}

	@Test
	void rejectsAnEmptyRecording() {
		assertThrows(IllegalArgumentException.class, () -> Recording.parse(""));
	}

	@Test
	void readsAllOfM1() throws IOException {
		Recording recording = Recording.load(Path.of(System.getProperty("dtps.recording")));

		List<RecordedMessage> messages = recording.messages();
		assertEquals(31_911, messages.size());
		assertEquals(118, messages.stream().filter(RecordedMessage::retained).count());
		assertEquals(226.288, messages.get(messages.size() - 1).offsetNanos() / 1e9, 0.001);
		assertEquals(0.041, recording.passGapNanos() / 1e9, 0.001);
	}
}
