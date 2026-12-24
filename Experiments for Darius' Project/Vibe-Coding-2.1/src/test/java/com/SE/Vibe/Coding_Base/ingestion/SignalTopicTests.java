package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

class SignalTopicTests {

	private static final String BELT = "PLC/Island 1/ConveyorBelt/ConveyorBelt01";

	@Test
	void takesFourSegmentsAsTheMachineAndTheLastAsTheSignal() {
		assertEquals(new SignalTopic(BELT, "isExecuting"),
				SignalTopic.parse(BELT + "/measurements/internal/isExecuting").orElseThrow());
		assertEquals(new SignalTopic(BELT, "machine_feedback"),
				SignalTopic.parse(BELT + "/events/emitted/machine_feedback").orElseThrow());
		assertEquals(new SignalTopic(BELT, "measurements"), SignalTopic.parse(BELT + "/measurements").orElseThrow());
	}

	@ParameterizedTest
	@ValueSource(strings = {
			"PLC/Island 1/events/emitted/machine_feedback/x",
			"PLC/Island 1/events/emitted/command",
			BELT,
			"PLC/Island 1",
			"",
			BELT + "/status/internal/isExecuting",
			BELT + "/Measurements/internal/isExecuting"
	})
	void ignoresOtherTopics(String topic) {
		assertTrue(SignalTopic.parse(topic).isEmpty(), topic);
	}
}
