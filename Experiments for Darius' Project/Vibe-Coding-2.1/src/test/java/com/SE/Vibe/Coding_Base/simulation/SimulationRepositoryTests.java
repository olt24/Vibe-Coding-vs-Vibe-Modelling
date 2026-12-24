package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.stream.Stream;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:runstore;DB_CLOSE_DELAY=-1")
class SimulationRepositoryTests {

	@Autowired
	private SimulationRepository repository;

	private static Simulation newRun(boolean full, List<SlotType> slots) {
		SimConfig config = new SimConfig(null, 10, 0.3, 0.1, 2, 1_000, 42, 3, 4, PackageOrder.RANDOM, true, null);
		return new Simulation(null, "Run \u00e4", RunState.RUNNING, null, full, "as sent", "2026-01-02T03:04:05.006",
				0, 0, 0, slots.size(), config,
				slots.stream().map(slot -> new SimMachineData(null, slot.machineName(), slot.key(), "INIT", false,
						config.forProcess(slot.processName()), slot.newMachine().internalAttributes(), null, List.of()))
						.collect(Collectors.toList()));
	}

	@Test
	void storesAndReadsARunWithItsIdentifiers() {
		Simulation stored = repository.insert(newRun(true, List.of(SlotType.values())));

		assertEquals(stored, repository.find(stored.simulationId()).orElseThrow());
		assertNotNull(stored.config().id());
		assertEquals(7, Stream.concat(Stream.of(stored.config()), stored.machines().stream().map(SimMachineData::config))
				.map(SimConfig::id).distinct().count(), "the run and every slot have their own configuration");
	}

	@Test
	void updatesStateSlotsAttributesAndResults() {
		Simulation stored = repository.insert(newRun(true, List.of(SlotType.values())));
		List<SimMachineData> changed = new ArrayList<>();
		for (SimMachineData machine : stored.machines()) {
			Map<String, Object> attributes = machine.attributes();
			attributes.replaceAll((name, value) -> value instanceof Boolean ? Boolean.TRUE
					: value instanceof Integer ? 7 : name.equals("cranePosition") ? "RACK" : "BELT");
			changed.add(new SimMachineData(machine.id(), machine.name(), machine.slotKey(), "ERROR", true,
					machine.config(), attributes,
					new SimMachineResult(null, machine.name(), 1, 2, 3, 4, 5, 6, 7, 8.5),
					List.of("one", "two " + machine.slotKey())));
		}
		Simulation ended = new Simulation(stored.simulationId(), stored.name(), RunState.FAILED, "highBay: Overheated",
				true, "as sent", stored.startTime(), 9, 42, 7, 6, stored.config(), changed);

		repository.update(ended);
		Simulation first = repository.find(stored.simulationId()).orElseThrow();
		repository.update(ended);
		Simulation second = repository.find(stored.simulationId()).orElseThrow();

		assertEquals(first, second, "a result keeps its identifier");
		assertEquals(RunState.FAILED, second.state());
		assertEquals("highBay: Overheated", second.failureReason());
		assertEquals(List.of(9L, 42L, 7L), List.of(second.duration(), second.totalConsumption(),
				second.avgConsumption()));
		for (int i = 0; i < 6; i++) {
			SimMachineData read = second.machines().get(i);
			assertEquals(changed.get(i).attributes(), read.attributes());
			assertNotNull(read.result().simMachineResultId());
			assertEquals(8.5, read.result().throughput());
			assertEquals("ERROR", read.currentState());
			assertEquals(List.of("one", "two " + read.slotKey()), read.actionLog());
		}
	}

	@Test
	void keepsEveryRunAndCountsThem() {
		int before = repository.count();
		Simulation one = repository.insert(newRun(false, List.of(SlotType.HIGH_BAY)));
		Simulation two = repository.insert(newRun(false, List.of(SlotType.SORTING_LINE)));

		assertEquals(before + 2, repository.count());
		assertNull(repository.findAll().get(0).machines().get(0).actionLog(), "lists carry no logs");
		List<Long> ids = repository.findAll().stream().map(Simulation::simulationId).collect(Collectors.toList());
		assertEquals(List.of(one.simulationId(), two.simulationId()), ids.subList(ids.size() - 2, ids.size()));
	}
}
