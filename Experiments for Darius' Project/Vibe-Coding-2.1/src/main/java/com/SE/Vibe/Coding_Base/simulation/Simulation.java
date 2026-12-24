package com.SE.Vibe.Coding_Base.simulation;

import java.util.List;
import java.util.stream.Collectors;

/**
 * A run as stored and served (SRS Table 5.1).
 *
 * @param startTime local date and time of the start
 * @param duration  whole seconds since the start
 * @param machines  its slots in line order
 */
public record Simulation(Long simulationId, String name, RunState state, String failureReason,
		boolean fullSimulation, String machineKeys, String startTime, long duration, long totalConsumption,
		long avgConsumption, int countMachines, SimConfig config, List<SimMachineData> machines) {

	/** This run without the action logs of its slots, as lists and progress messages carry it. */
	Simulation withoutLogs() {
		return new Simulation(simulationId, name, state, failureReason, fullSimulation, machineKeys, startTime,
				duration, totalConsumption, avgConsumption, countMachines, config,
				machines.stream().map(SimMachineData::withoutLog).collect(Collectors.toList()));
	}
}
