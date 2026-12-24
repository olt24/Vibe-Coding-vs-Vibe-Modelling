package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.simulation.run.RunService.EndReason.REACHED_T;
import static com.SE.Vibe.Coding_Base.simulation.run.RunService.EndReason.SHUTDOWN;
import static com.SE.Vibe.Coding_Base.simulation.run.RunService.EndReason.STOPPED;
import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.Arrays;
import java.util.List;

import org.junit.jupiter.api.Test;

/** MAI-1: the reason the log gives for a run's end. */
class EndReasonTest {

	@Test
	void theReasonsAreThoseOfTheRequirement() {
		assertEquals(List.of("reached T", "stopped", "shutdown"),
				Arrays.stream(RunService.EndReason.values()).map(reason -> reason.words).toList());
	}

	@Test
	void beforeTTheReasonIsWhatAskedForTheEnd() {
		assertEquals(STOPPED, RunService.reason(STOPPED, 599_999_999, 600_000_000));
		assertEquals(SHUTDOWN, RunService.reason(SHUTDOWN, 0, 600_000_000));
	}

	/** A stop or shutdown that arrives after the run's time is up ends a run that reached T. */
	@Test
	void atTTheRunEndedBecauseItGotThere() {
		for (RunService.EndReason asked : RunService.EndReason.values()) {
			assertEquals(REACHED_T, RunService.reason(asked, 600_000_000, 600_000_000), asked.name());
		}
	}
}
