package com.SE.Vibe.Coding_Base.live;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;

import com.SE.Vibe.Coding_Base.simulation.run.SimulatedMachine;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinSnapshot;
import com.SE.Vibe.Coding_Base.twin.TwinState;

/**
 * The latest {@value #MAX_SAMPLES} activity samples of every machine (PLAN.md I-7): those of the live
 * twins and, apart from them, those of the simulated twins of the latest run that was sampled.
 */
final class ActivityHistory {

	static final int MAX_SAMPLES = 60;

	private final Map<Machine, Deque<Boolean>> live = emptySamples();
	private Map<Machine, Deque<Boolean>> simulated = emptySamples();
	/** The run the simulated samples belong to, or null before any run was sampled. */
	private Long simulatedRun;

	/** Adds one live sample for each twin, dropping the oldest beyond the limit. */
	synchronized void record(List<TwinSnapshot> twins) {
		for (TwinSnapshot twin : twins) {
			add(live, twin.machineName(), twin.state());
		}
	}

	/** Adds one simulated sample for each machine. The samples of another run are dropped first. */
	synchronized void recordSimulated(long runId, List<SimulatedMachine> machines) {
		if (simulatedRun == null || simulatedRun != runId) {
			simulatedRun = runId;
			simulated = emptySamples();
		}
		for (SimulatedMachine machine : machines) {
			add(simulated, machine.machineName(), machine.state());
		}
	}

	/**
	 * A copy of the samples, in process order.
	 *
	 * @param activeRun the ID of the active run, or null without one; simulated samples are given only if
	 * they are of this run
	 */
	synchronized List<MachineActivity> all(Long activeRun) {
		boolean current = activeRun != null && activeRun.equals(simulatedRun);
		List<MachineActivity> result = new ArrayList<>(live.size());
		live.forEach((machine, history) -> result.add(new MachineActivity(machine.machineName(),
				List.copyOf(history), current
						? new MachineActivity.Simulated(simulatedRun, List.copyOf(simulated.get(machine)))
						: null)));
		return result;
	}

	private static Map<Machine, Deque<Boolean>> emptySamples() {
		Map<Machine, Deque<Boolean>> samples = new EnumMap<>(Machine.class);
		for (Machine machine : Machine.values()) {
			samples.put(machine, new ArrayDeque<>(MAX_SAMPLES + 1));
		}
		return samples;
	}

	private static void add(Map<Machine, Deque<Boolean>> samples, String machineName, TwinState state) {
		Deque<Boolean> history = samples.get(Machine.byName(machineName).orElseThrow());
		history.addLast(state == TwinState.RUNNING);
		if (history.size() > MAX_SAMPLES) {
			history.removeFirst();
		}
	}
}
