package com.SE.Vibe.Coding_Base.simulation.run;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;
import java.util.Map;

/** The JSON shapes of the REST API; the names follow SRS Tables 3.3, 4.3 and 5.1. */
public final class SimulationViews {

	private SimulationViews() {
	}

	/** Chances are fractions 0 to 1, the recovery time is in ms. */
	public record SimConfigView(int speedModifier, double errorChance, double nonRecoverableErrorChance,
			int maxRetriesPerPackage, int errorRecoveryTimeMs, long randomSeed, int redPackagesCount, int bluePackagesCount,
			String packageOrder, boolean verboseLog, @JsonInclude(JsonInclude.Include.NON_NULL) String processName) {
	}

	public record SimResultView(long simMachineResultId, String machineName, int processedPackagesCount,
			int totalPackagesCount, int errorCount, long downtimeMs, long simulatedDurationMs, long realDurationMs,
			long consumption, double throughput, int duration) {
	}

	/** {@code result} is null for a slot that has not started. */
	public record SimMachineView(long simMachineId, String slotKey, String name, String currentState, boolean running,
			SimConfigView simConfig, Map<String, Object> internal, SimResultView result,
			@JsonInclude(JsonInclude.Include.NON_NULL) List<String> actionLog) {

		public SimMachineView withoutLog() {
			return new SimMachineView(simMachineId, slotKey, name, currentState, running, simConfig, internal, result, null);
		}
	}

	/** {@code simMachines} is left out of the list of runs. */
	public record SimulationView(long simulationId, String name, String state, String failureReason, boolean fullSimulation,
			String machineKeys, String startTime, int duration, long totalConsumption, long avgConsumption, int countMachines,
			SimConfigView simConfig, @JsonInclude(JsonInclude.Include.NON_NULL) List<SimMachineView> simMachines) {

		/** The run without the action logs (the pushed `simulation` message). */
		public SimulationView withoutLogs() {
			return new SimulationView(simulationId, name, state, failureReason, fullSimulation, machineKeys, startTime, duration,
					totalConsumption, avgConsumption, countMachines, simConfig,
					simMachines == null ? null : simMachines.stream().map(SimMachineView::withoutLog).toList());
		}

		public SimulationView withoutSlots() {
			return new SimulationView(simulationId, name, state, failureReason, fullSimulation, machineKeys, startTime, duration,
					totalConsumption, avgConsumption, countMachines, simConfig, null);
		}
	}
}
