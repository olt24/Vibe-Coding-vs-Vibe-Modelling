package com.SE.Vibe.Coding_Base.simulation.run;

import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.simulation.*;
import com.SE.Vibe.Coding_Base.simulation.run.SimulationViews.SimulationView;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseBuilder;
import org.springframework.jdbc.datasource.embedded.EmbeddedDatabaseType;

class SimulationRepositoryTest {

	static SimulationRepository repository() {
		var db = new EmbeddedDatabaseBuilder().setType(EmbeddedDatabaseType.H2).setName("sim-" + UUID.randomUUID())
				.addScript("schema.sql").build();
		return new SimulationRepository(new JdbcTemplate(db));
	}

	static RunConfig config(String name, boolean full, String keys, List<SlotKey> slots) {
		return new RunConfig(name, 100, full, keys, slots, 30, 10, 2, 10, 2, 3, PackageOrder.RANDOM, 42, true);
	}

	@Test
	void roundTripOfARunWithItsSlotsAndConfigCopies() {
		var repo = repository();
		RunConfig c = config("Run A", false, "highBay,sortingLine", List.of(SlotKey.SORTING_LINE, SlotKey.HIGH_BAY));
		var inserted = repo.insertRun(c, LocalDateTime.of(2026, 6, 15, 12, 30, 5));
		assertEquals(2, inserted.simMachineIds().size());

		SimulationView v = repo.find(inserted.simulationId()).orElseThrow();
		assertEquals(inserted.simulationId(), v.simulationId());
		assertEquals("Run A", v.name());
		assertEquals("RUNNING", v.state());
		assertEquals("", v.failureReason());
		assertFalse(v.fullSimulation());
		assertEquals("highBay,sortingLine", v.machineKeys());
		assertEquals("2026-06-15T12:30:05", v.startTime());
		assertEquals(0, v.duration());
		assertEquals(2, v.countMachines());
		// run configuration: chances 0-1, recovery in ms
		assertEquals(100, v.simConfig().speedModifier());
		assertEquals(0.3, v.simConfig().errorChance(), 1e-9);
		assertEquals(0.1, v.simConfig().nonRecoverableErrorChance(), 1e-9);
		assertEquals(10_000, v.simConfig().errorRecoveryTimeMs());
		assertEquals(42, v.simConfig().randomSeed());
		assertEquals("RANDOM", v.simConfig().packageOrder());
		assertTrue(v.simConfig().verboseLog());
		assertNull(v.simConfig().processName());
		// slots in line order, each with its own config copy with the process name and no result yet
		assertEquals(List.of("sortingLine", "highBay"), v.simMachines().stream().map(m -> m.slotKey()).toList());
		assertEquals(List.of("sortItem", "insertItem"), v.simMachines().stream().map(m -> m.simConfig().processName()).toList());
		for (var m : v.simMachines()) {
			assertEquals("INIT", m.currentState());
			assertFalse(m.running());
			assertNull(m.result());
			assertEquals(100, m.simConfig().speedModifier());
		}
		assertTrue(v.simMachines().get(0).internal().isEmpty(), "the sorting line has no internal attributes");
		assertEquals(0, v.simMachines().get(1).internal().get("storedItems"));
		assertEquals("HOME", v.simMachines().get(1).internal().get("cranePosition"));
		assertEquals(false, v.simMachines().get(1).internal().get("itemOnCantilever"));
	}

	@Test
	void updatesAndResultsAreStoredAndReadBack() {
		var repo = repository();
		RunConfig c = config("Run B", true, "", List.of(SlotKey.values()));
		var ins = repo.insertRun(c, LocalDateTime.now());
		RunParameters p = c.toParameters();
		SlotResult r = new SlotProcessor(SlotKey.SORTING_LINE, p, Batch.create(p), InstantPacer.INSTANCE, SlotListener.NONE).run();
		long slotId = ins.simMachineIds().get(0);
		repo.updateSlot(slotId, r.currentState(), false, r.internalState(), SlotKey.SORTING_LINE);
		repo.upsertResult(slotId, "sortingLine", r, 1234, 1);
		repo.upsertResult(slotId, "sortingLine", r, 2345, 2); // upsert replaces
		repo.updateRun(ins.simulationId(), "FINISHED", "", 3, r.consumptionWh(), r.consumptionWh(), 1);

		SimulationView v = repo.find(ins.simulationId()).orElseThrow();
		assertEquals("FINISHED", v.state());
		assertEquals(3, v.duration());
		assertEquals(1, v.countMachines());
		var slot = v.simMachines().get(0);
		assertEquals(r.currentState(), slot.currentState());
		assertNotNull(slot.result());
		assertEquals(r.processed(), slot.result().processedPackagesCount());
		assertEquals(5, slot.result().totalPackagesCount());
		assertEquals(r.simulatedDurationMs(), slot.result().simulatedDurationMs());
		assertEquals(2345, slot.result().realDurationMs());
		assertEquals(2, slot.result().duration());
		assertEquals(r.consumptionWh(), slot.result().consumption());
		assertEquals(r.throughput(), slot.result().throughput(), 1e-9);
		assertEquals("sortingLine", slot.result().machineName());
		assertNull(v.simMachines().get(1).result(), "unstarted slots have no result");
	}

	@Test
	void internalAttributesOfEverySubtypeAreStored() {
		var repo = repository();
		RunConfig c = config("Run C", true, "", List.of(SlotKey.values()));
		var ins = repo.insertRun(c, LocalDateTime.now());
		var snap = new InternalState.Snapshot(true, true, true, true, InternalState.TurntablePosition.SAW, true,
				InternalState.CranePosition.RACK, 7);
		int i = 0;
		for (SlotKey k : SlotKey.values()) {
			repo.updateSlot(ins.simMachineIds().get(i++), "X", true, snap, k);
		}
		var slots = repo.find(ins.simulationId()).orElseThrow().simMachines();
		assertEquals(true, slots.get(1).internal().get("itemGrabbed"));
		assertEquals(true, slots.get(3).internal().get("itemGrabbed"));
		assertEquals("SAW", slots.get(4).internal().get("turntablePosition"));
		assertEquals(true, slots.get(4).internal().get("ovenLight"));
		assertEquals(true, slots.get(4).internal().get("itemInOven"));
		assertEquals(true, slots.get(4).internal().get("sawRunning"));
		assertEquals(7, slots.get(5).internal().get("storedItems"));
		assertEquals("RACK", slots.get(5).internal().get("cranePosition"));
		assertEquals(true, slots.get(5).internal().get("itemOnCantilever"));
		assertTrue(slots.get(0).internal().isEmpty());
		assertTrue(slots.get(2).internal().isEmpty());
		assertTrue(slots.get(0).running());
	}

	@Test
	void identifiersAreUniqueAndRunsAreListedWithoutSlots() {
		var repo = repository();
		var a = repo.insertRun(config("A", true, "", List.of(SlotKey.values())), LocalDateTime.now());
		var b = repo.insertRun(config("B", false, "highBay", List.of(SlotKey.HIGH_BAY)), LocalDateTime.now());
		assertNotEquals(a.simulationId(), b.simulationId());
		List<Long> all = new java.util.ArrayList<>(a.simMachineIds());
		all.addAll(b.simMachineIds());
		assertEquals(7, new java.util.HashSet<>(all).size());
		List<SimulationView> list = repo.findAllSummaries();
		assertEquals(2, list.size());
		assertEquals(List.of("A", "B"), list.stream().map(SimulationView::name).toList());
		assertTrue(list.stream().allMatch(v -> v.simMachines() == null && v.simConfig() != null));
	}

	@Test
	void unknownIdIsEmpty() {
		assertTrue(repository().find(12345).isEmpty());
	}
}
