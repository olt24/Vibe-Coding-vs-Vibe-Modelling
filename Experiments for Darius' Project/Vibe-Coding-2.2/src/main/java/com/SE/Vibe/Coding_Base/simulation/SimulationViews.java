package com.SE.Vibe.Coding_Base.simulation;

import java.util.List;
import java.util.Map;

/** The JSON of runs (names of Tables 3.3, 4.3 and 5.1). */
public final class SimulationViews {

	private SimulationViews() {
	}

	/** A run in the list. */
	public record Summary(long simulationId, String name, String state, String failureReason, boolean fullSimulation,
			String machineKeys, String startTime, long duration, long totalConsumption, long avgConsumption,
			int countMachines) {
	}

	/** A configuration; chances are 0 to 1, the recovery time in ms. {@code processName} is set on slot copies. */
	public record ConfigView(int speedModifier, double errorChance, double nonRecoverableErrorChance,
			int maxRetriesPerPackage, long errorRecoveryTimeMs, long randomSeed, int redPackagesCount,
			int bluePackagesCount, String packageOrder, boolean verboseLog, String processName) {
	}

	/** The results of a started slot (Table 4.3). */
	public record ResultView(String machineName, int processedPackagesCount, int errorCount, long downtimeMs,
			long simulatedDurationMs, long realDurationMs, long consumption, double throughput, long duration) {
	}

	/**
	 * A slot with its current state, internal attributes, own configuration, (once started) its result and its action
	 * log window ({@code actionLog} is null in pushed {@code simulation} messages, which never carry logs).
	 */
	public record MachineView(long id, String name, String slotKey, int slotIndex, String currentState, boolean running,
			Map<String, Object> attributes, ConfigView config, ResultView result, List<String> actionLog) {
	}

	/** A run with its configuration and slots. */
	public record Details(long simulationId, String name, String state, String failureReason, boolean fullSimulation,
			String machineKeys, String startTime, long duration, long totalConsumption, long avgConsumption,
			int countMachines, ConfigView config, List<MachineView> machines) {

		/** The same run with {@code actionLog} null in every machine. */
		public Details withoutLogs() {
			return new Details(simulationId, name, state, failureReason, fullSimulation, machineKeys, startTime, duration,
					totalConsumption, avgConsumption, countMachines, config,
					machines.stream().map(m -> new MachineView(m.id(), m.name(), m.slotKey(), m.slotIndex(),
							m.currentState(), m.running(), m.attributes(), m.config(), m.result(), null)).toList());
		}
	}
}
