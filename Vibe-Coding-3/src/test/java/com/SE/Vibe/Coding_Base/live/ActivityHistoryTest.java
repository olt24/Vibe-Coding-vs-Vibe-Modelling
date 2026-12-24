package com.SE.Vibe.Coding_Base.live;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import java.util.List;
import java.util.stream.IntStream;

import com.SE.Vibe.Coding_Base.simulation.run.SimulatedMachine;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineState;
import com.SE.Vibe.Coding_Base.twin.TwinRegistry;

import org.junit.jupiter.api.Test;

class ActivityHistoryTest {

	private final TwinRegistry registry = new TwinRegistry();
	private final ActivityHistory history = new ActivityHistory();

	@Test
	void startsEmptyWithAllSixMachinesInProcessOrder() {
		assertEquals(List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01",
				"MultiProcessing01", "HighBay01"),
				history.snapshot().stream().map(ActivityHistory.MachineActivity::machineName).toList());
		history.snapshot().forEach(machine -> assertEquals(List.of(), machine.samples()));
	}

	@Test
	void onlyRunningCounts() {
		for (MachineState state : MachineState.values()) {
			set(Machine.HIGH_BAY_01, state);
			history.sample(registry.all());
		}

		// IDLE, RUNNING, OVERHEATED
		assertEquals(List.of(false, true, false), samples(Machine.HIGH_BAY_01));
		assertEquals(List.of(false, false, false), samples(Machine.SORTING_LINE_01));
	}

	@Test
	void keepsTheLast60SamplesOldestFirst() {
		for (int i = 0; i < 75; i++) {
			set(Machine.CONVEYOR_BELT_01, i % 7 == 0 ? MachineState.RUNNING : MachineState.IDLE);
			history.sample(registry.all());
		}

		assertEquals(IntStream.range(15, 75).mapToObj(i -> i % 7 == 0).toList(), samples(Machine.CONVEYOR_BELT_01));
	}

	@Test
	void keepsTheLast60SamplesOfSimulatedTwinsTooAndMarksThemWithTheirRun() {
		for (int i = 0; i < 75; i++) {
			boolean running = i % 7 == 0;
			history.sampleSimulated(List.of(new SimulatedMachine("ConveyorBelt01",
					running ? MachineState.RUNNING : MachineState.OVERHEATED, "any", null, 0, 0, 0)));
		}

		List<ActivityHistory.MachineActivity> snapshot = history.snapshot(8L);

		assertEquals(IntStream.range(15, 75).mapToObj(i -> i % 7 == 0).toList(),
				snapshot.get(Machine.CONVEYOR_BELT_01.ordinal()).samples());
		snapshot.forEach(machine -> assertEquals(8L, machine.runId()));
		history.snapshot().forEach(machine -> assertNull(machine.runId()));
	}

	@Test
	void aSnapshotDoesNotChangeLater() {
		history.sample(registry.all());
		List<ActivityHistory.MachineActivity> before = history.snapshot();

		history.sample(registry.all());

		assertEquals(1, before.get(0).samples().size());
	}

	private void set(Machine machine, MachineState state) {
		registry.put(registry.get(machine).withState(state));
	}

	private List<Boolean> samples(Machine machine) {
		return history.snapshot().get(machine.ordinal()).samples();
	}
}
