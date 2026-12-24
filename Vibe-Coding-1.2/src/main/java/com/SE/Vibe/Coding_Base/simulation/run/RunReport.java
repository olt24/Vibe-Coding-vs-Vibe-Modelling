package com.SE.Vibe.Coding_Base.simulation.run;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonUnwrapped;

/**
 * The status of the run together with its simulated machines, both of the same simulated instant. It is
 * the data of a {@code run} message: the fields of {@code GET /api/simulation}, which are written side by
 * side with {@code machines}.
 *
 * @param machines the six machines in process order, or null without an active run
 */
public record RunReport(@JsonUnwrapped RunStatus status, List<SimulatedMachine> machines) {

	static RunReport idle() {
		return new RunReport(RunStatus.idle(), null);
	}
}
