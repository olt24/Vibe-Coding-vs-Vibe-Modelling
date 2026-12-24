package com.SE.Vibe.Coding_Base.live;

import java.util.ArrayDeque;
import java.util.Arrays;
import java.util.Deque;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;

import com.SE.Vibe.Coding_Base.simulation.run.SimulatedMachine;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineState;
import com.SE.Vibe.Coding_Base.twin.Twin;
import com.fasterxml.jackson.annotation.JsonInclude;

/**
 * Whether each machine was RUNNING at each of the last samples (PLAN.md I-7). The caller samples once
 * per second. One instance holds one set of twins: the live ones, or the simulated ones of one run.
 */
public final class ActivityHistory {

	public static final int SAMPLES = 60;

	/**
	 * @param samples oldest first; at most {@link #SAMPLES}
	 * @param runId the run of the simulated twin sampled; null, and left out of the JSON, for a live twin
	 */
	public record MachineActivity(String machineName, List<Boolean> samples,
			@JsonInclude(JsonInclude.Include.NON_NULL) Long runId) {
	}

	private final Map<Machine, Deque<Boolean>> samples = new EnumMap<>(Machine.class);

	public ActivityHistory() {
		for (Machine machine : Machine.values()) {
			samples.put(machine, new ArrayDeque<>(SAMPLES + 1));
		}
	}

	/** Takes one sample of each of the given live twins. */
	public synchronized void sample(List<Twin> twins) {
		twins.forEach(twin -> add(twin.machine(), twin.state()));
	}

	/** Takes one sample of each of the given simulated twins. */
	public synchronized void sampleSimulated(List<SimulatedMachine> machines) {
		machines.forEach(
				simulated -> add(Machine.byName(simulated.machineName()).orElseThrow(), simulated.state()));
	}

	private void add(Machine machine, MachineState state) {
		Deque<Boolean> history = samples.get(machine);
		history.addLast(state == MachineState.RUNNING);
		if (history.size() > SAMPLES) {
			history.removeFirst();
		}
	}

	/** A copy of all histories of live twins, in process order. */
	public List<MachineActivity> snapshot() {
		return snapshot(null);
	}

	/** A copy of all histories, in process order, marked as of the given run's simulated twins. */
	public synchronized List<MachineActivity> snapshot(Long runId) {
		return Arrays.stream(Machine.values())
				.map(machine -> new MachineActivity(machine.machineName(), List.copyOf(samples.get(machine)), runId))
				.toList();
	}
}
