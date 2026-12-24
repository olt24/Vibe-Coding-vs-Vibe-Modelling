package com.SE.Vibe.Coding_Base.live;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;

import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * The latest activity samples of every machine, either of the live twins or of the
 * simulated twins of one run (PLAN.md I-7). It is safe to use from several threads.
 */
class ActivityHistory {

	static final int LENGTH = 60;

	private final Map<Machine, Deque<Boolean>> samples = new EnumMap<>(Machine.class);

	/** Null for the live twins. */
	private final Long runId;

	/** An empty history of the live twins, if {@code runId} is null, or else of a run. */
	ActivityHistory(Long runId) {
		this.runId = runId;
		for (Machine machine : Machine.values()) {
			samples.put(machine, new ArrayDeque<>(LENGTH));
		}
	}

	/** @return whether these are the samples of the given run */
	boolean isOfRun(long id) {
		return runId != null && runId == id;
	}

	synchronized void add(Machine machine, boolean running) {
		Deque<Boolean> ring = samples.get(machine);
		if (ring.size() == LENGTH) {
			ring.removeFirst();
		}
		ring.addLast(running);
	}

	/** @return the samples of the six machines in process order */
	synchronized List<MachineActivity> all() {
		List<MachineActivity> all = new ArrayList<>();
		samples.forEach((machine, ring) -> all
				.add(new MachineActivity(machine.machineName(), runId, List.copyOf(ring))));
		return all;
	}
}
