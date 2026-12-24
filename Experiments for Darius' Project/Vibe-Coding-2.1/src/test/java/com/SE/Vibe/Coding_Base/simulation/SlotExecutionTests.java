package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.time.Clock;
import java.util.AbstractList;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import java.util.stream.Collectors;

import org.junit.jupiter.api.Test;

class SlotExecutionTests {

	/** Three workpieces, the second of which cannot be had: a fault no part of the model foresees. */
	private static List<Workpiece> brokenBatch() {
		return new AbstractList<>() {

			@Override
			public Workpiece get(int index) {
				if (index == 1) {
					throw new IllegalStateException("broken");
				}
				return new Workpiece(index + 1, Colour.RED);
			}

			@Override
			public int size() {
				return 3;
			}
		};
	}

	private static SlotExecution slot(boolean verbose) {
		SimulationParameters parameters = new SimulationParameters(0, 0, 2, 0, 3, 0, PackageOrder.COLOR_SORTED, 1);
		SimConfig config = new SimConfig(1L, 10_000, 0, 0, 2, 0, 1, 3, 0, PackageOrder.COLOR_SORTED, verbose, null);
		SlotType type = SlotType.CONVEYOR_BELT;
		SimMachineData stored = new SimMachineData(1L, type.machineName(), type.key(), "INIT", false, config,
				type.newMachine().internalAttributes(), null, List.of());
		return new SlotExecution(stored, type, brokenBatch(), parameters, 10_000, new CountDownLatch(1),
				Clock.systemDefaultZone());
	}

	private static List<String> texts(SimMachineData data) {
		return data.actionLog().stream().map(line -> line.substring(24)).collect(Collectors.toList());
	}

	@Test
	void endsAnUnexpectedFailureAsAPermanentOne() {
		SlotExecution slot = slot(false);

		SlotOutcome outcome = slot.run();

		assertEquals(SlotOutcome.failed(SlotType.CONVEYOR_BELT, "Internal error"), outcome);
		SimMachineData data = slot.data();
		assertEquals("ERROR", data.currentState());
		assertEquals(false, data.running());
		assertEquals(1, data.result().processedPackagesCount());
		assertEquals(1, data.result().duration());
		assertEquals(List.of("Fatal error: Internal error", "Slot ended: 1/3 workpieces"),
				texts(data).subList(texts(data).size() - 2, texts(data).size()));
	}

	@Test
	void logsTheErrorStateWhenVerbose() {
		SlotExecution slot = slot(true);

		slot.run();

		List<String> texts = texts(slot.data());
		assertEquals(List.of("Fatal error: Internal error", "State ERROR", "Slot ended: 1/3 workpieces"),
				texts.subList(texts.size() - 3, texts.size()));
	}
}
