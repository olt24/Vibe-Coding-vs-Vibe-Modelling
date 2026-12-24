package com.SE.Vibe.Coding_Base.live;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

import com.SE.Vibe.Coding_Base.simulation.run.SimulatedMachine;
import com.SE.Vibe.Coding_Base.twin.LiveTwins;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinSnapshot;
import com.SE.Vibe.Coding_Base.twin.TwinState;

import org.junit.jupiter.api.Test;

class ActivityHistoryTest {

	private final ActivityHistory history = new ActivityHistory();
	private final LiveTwins twins = new LiveTwins();

	@Test
	void startsEmptyWithTheSixMachinesInProcessOrder() {
		assertEquals(java.util.Arrays.stream(Machine.values())
				.map(machine -> new MachineActivity(machine.machineName(), List.of(), null)).toList(), history.all(null));
	}

	@Test
	void recordsWhetherEachMachineIsRunningOldestFirst() {
		history.record(twins.all());
		setState(Machine.HIGH_BAY_01, TwinState.RUNNING);
		history.record(twins.all());
		// Only live data exists so far, but a state other than RUNNING must never count as activity.
		setState(Machine.HIGH_BAY_01, TwinState.OVERHEATED);
		history.record(twins.all());

		assertEquals(List.of(false, true, false), history.all(null).get(5).running());
		assertEquals(List.of(false, false, false), history.all(null).get(0).running());
	}

	@Test
	void keepsOnlyTheLatest60Samples() {
		List<Boolean> expected = new ArrayList<>();
		for (int i = 0; i < 150; i++) {
			boolean running = i % 7 == 0;
			setState(Machine.SORTING_LINE_01, running ? TwinState.RUNNING : TwinState.IDLE);
			history.record(twins.all());
			expected.add(running);
		}

		assertEquals(expected.subList(90, 150), history.all(null).get(0).running());
	}

	@Test
	void keepsTheSimulatedSamplesApartFromTheLiveOnes() {
		setState(Machine.HIGH_BAY_01, TwinState.RUNNING);
		history.record(twins.all());

		history.recordSimulated(4, simulated(TwinState.RUNNING, TwinState.IDLE));
		history.recordSimulated(4, simulated(TwinState.OVERHEATED, TwinState.RUNNING));

		List<MachineActivity> all = history.all(4L);
		assertEquals(new MachineActivity.Simulated(4, List.of(true, false)), all.get(0).simulated(),
				"overheated is not running");
		assertEquals(new MachineActivity.Simulated(4, List.of(false, true)), all.get(5).simulated());
		assertEquals(List.of(false), all.get(0).running());
		assertEquals(List.of(true), all.get(5).running());
	}

	@Test
	void givesSimulatedSamplesOnlyForTheRunTheyAreOf() {
		assertNull(history.all(4L).get(0).simulated(), "before the first sample of a run");
		history.recordSimulated(4, simulated(TwinState.RUNNING, TwinState.IDLE));

		assertNull(history.all(null).get(0).simulated(), "without an active run");
		assertNull(history.all(5L).get(0).simulated(), "the next run, not sampled yet");
		history.recordSimulated(5, simulated(TwinState.IDLE, TwinState.IDLE));
		assertEquals(new MachineActivity.Simulated(5, List.of(false)), history.all(5L).get(0).simulated(),
				"nothing of the run before");
	}

	@Test
	void keepsOnlyTheLatest60SimulatedSamples() {
		for (int i = 0; i < 150; i++) {
			history.recordSimulated(4, simulated(i < 90 ? TwinState.IDLE : TwinState.RUNNING, TwinState.IDLE));
		}

		assertEquals(java.util.Collections.nCopies(60, true), history.all(4L).get(0).simulated().running());
	}

	/** Six simulated machines: the first and the last in these states, the others idle. */
	private static List<SimulatedMachine> simulated(TwinState first, TwinState last) {
		return java.util.Arrays.stream(Machine.values())
				.map(machine -> new SimulatedMachine(machine.machineName(), machine == Machine.SORTING_LINE_01 ? first
						: machine == Machine.HIGH_BAY_01 ? last : TwinState.IDLE, "Any", null, 0, 0, 0))
				.toList();
	}

	@Test
	void handsOutCopiesThatDoNotChange() {
		history.record(twins.all());
		List<Boolean> before = history.all(null).get(0).running();

		history.record(twins.all());

		assertEquals(1, before.size());
		assertThrows(UnsupportedOperationException.class, () -> before.add(true));
	}

	private void setState(Machine machine, TwinState state) {
		twins.replace(machine, new TwinSnapshot(machine.machineName(), state, Instant.EPOCH,
				machine.type().initialAttributes()));
	}
}
