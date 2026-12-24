package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import com.SE.Vibe.Coding_Base.config.InvalidRequestException;
import com.SE.Vibe.Coding_Base.config.NotFoundException;
import com.SE.Vibe.Coding_Base.monitoring.GlobalStats;
import com.SE.Vibe.Coding_Base.monitoring.GlobalStatsRepository;
import com.SE.Vibe.Coding_Base.monitoring.MachineRepository;
import com.fasterxml.jackson.databind.ObjectMapper;

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:runs;DB_CLOSE_DELAY=-1")
class SimulationServiceTests {

	@Autowired
	private SimulationService service;

	@Autowired
	private SimulationRequestReader reader;

	@Autowired
	private MachineRepository machines;

	@Autowired
	private GlobalStatsRepository stats;

	@Autowired
	private ObjectMapper mapper;

	private Simulation start(String fields) {
		return service.start(reader.read("{\"simulationName\": \"test\", " + fields + "}"));
	}

	private static String full(int speed, int red, int blue) {
		return "\"allMachines\": true, \"simulationSpeed\": " + speed + ", \"redPackagesCount\": " + red
				+ ", \"bluePackagesCount\": " + blue;
	}

	private static String partial(String keys, int speed, int red, int blue) {
		return "\"allMachines\": false, \"machineKeys\": \"" + keys + "\", \"simulationSpeed\": " + speed
				+ ", \"redPackagesCount\": " + red + ", \"bluePackagesCount\": " + blue;
	}

	private Simulation await(Simulation run, long timeoutMillis) throws InterruptedException {
		long deadline = System.nanoTime() + timeoutMillis * 1_000_000;
		Simulation current = service.get(run.simulationId());
		while (current.state() == RunState.RUNNING && System.nanoTime() < deadline) {
			Thread.sleep(10);
			current = service.get(run.simulationId());
		}
		assertNotEquals(RunState.RUNNING, current.state(), "the run should have ended");
		return current;
	}

	private static void assertSlot(SimMachineData slot, int processed, int errors, long downtime, long plant,
			long consumption, double throughput) {
		SimMachineResult result = slot.result();
		assertEquals(processed, result.processedPackagesCount(), slot.slotKey());
		assertEquals(errors, result.errorCount(), slot.slotKey());
		assertEquals(downtime, result.downtimeMs(), slot.slotKey());
		assertEquals(plant, result.simulatedDurationMs(), slot.slotKey());
		assertEquals(consumption, result.consumption(), slot.slotKey());
		assertEquals(throughput, result.throughput(), 0.05, slot.slotKey());
		assertTrue(result.duration() >= 1);
		assertNotNull(result.simMachineResultId());
	}

	private static double meanThroughput(Simulation run) {
		return run.machines().stream().filter(slot -> slot.result() != null)
				.mapToDouble(slot -> slot.result().throughput()).average().orElse(0);
	}

	private static void assertAbout(long expectedMillis, long actualMillis) {
		assertTrue(Math.abs(actualMillis - expectedMillis) <= Math.max(expectedMillis / 10, 1_000),
				() -> "expected about " + expectedMillis + " ms, took " + actualMillis);
	}

	@Test
	void runsAc5() throws InterruptedException {
		long started = System.nanoTime();

		Simulation created = start(full(100, 1, 1));
		assertEquals(RunState.RUNNING, created.state());
		Simulation run = await(created, 5_000);

		// 111.7 s of plant time over all slots at speed 100.
		assertAbout(1_117, (System.nanoTime() - started) / 1_000_000);
		assertEquals(RunState.FINISHED, run.state());
		assertNull(run.failureReason());
		assertEquals(List.of(144L, 24L, 6L), List.of(run.totalConsumption(), run.avgConsumption(),
				(long) run.countMachines()));
		assertSlot(run.machines().get(0), 2, 0, 0, 9_000, 16, 800.0);
		assertSlot(run.machines().get(1), 2, 0, 0, 14_000, 24, 514.3);
		assertSlot(run.machines().get(2), 2, 0, 0, 8_000, 12, 900.0);
		assertSlot(run.machines().get(3), 2, 0, 0, 14_000, 24, 514.3);
		assertSlot(run.machines().get(4), 2, 0, 0, 28_500, 36, 252.6);
		assertSlot(run.machines().get(5), 2, 0, 0, 23_200, 32, 310.3);
		assertEquals(548.6, meanThroughput(run), 0.05);
		assertEquals(12, run.machines().stream().mapToInt(slot -> slot.result().processedPackagesCount()).sum());
		assertTrue(run.duration() >= 1);
		assertEquals(2, run.machines().get(5).attributes().get("storedItems"));
		assertTrue(run.machines().stream().noneMatch(SimMachineData::running));
		assertEquals("sortItem", run.machines().get(0).config().processName());
		assertNull(run.config().processName());
	}

	@Test
	void runsAc6() throws InterruptedException {
		long started = System.nanoTime();

		Simulation run = await(start(partial("sortingLine,highBay", 10, 2, 3)), 12_000);

		assertAbout(5_960, (System.nanoTime() - started) / 1_000_000);
		assertEquals(RunState.FINISHED, run.state());
		assertEquals("sortingLine,highBay", run.machineKeys());
		assertEquals(List.of(120L, 60L, 2L), List.of(run.totalConsumption(), run.avgConsumption(),
				(long) run.countMachines()));
		assertSlot(run.machines().get(0), 5, 0, 0, 21_000, 40, 857.1);
		assertSlot(run.machines().get(1), 5, 0, 0, 59_600, 80, 302.0);
		assertEquals(579.6, meanThroughput(run), 0.05);
		assertAbout(2_100, run.machines().get(0).result().realDurationMs());
		assertEquals(5, run.duration());
	}

	@Test
	void runsAc7() throws InterruptedException {
		Simulation run = await(start(full(1, 1, 0)
				+ ", \"errorChancePercent\": 100, \"nonRecoverableErrorChancePercent\": 100"), 5_000);

		assertEquals(RunState.FAILED, run.state());
		assertTrue(List.of("sortingLine: Component broke down, maintenance required", "sortingLine: Not enough power")
				.contains(run.failureReason()), run.failureReason());
		assertSlot(run.machines().get(0), 0, 0, 0, 500, 2, 0);
		assertEquals("ERROR", run.machines().get(0).currentState());
		for (SimMachineData slot : run.machines().subList(1, 6)) {
			assertEquals("INIT", slot.currentState());
			assertNull(slot.result());
		}
		assertEquals(List.of(2L, 2L, 1L), List.of(run.totalConsumption(), run.avgConsumption(),
				(long) run.countMachines()));
	}

	@Test
	void runsAc8() throws InterruptedException {
		long started = System.nanoTime();

		Simulation run = await(start(partial("conveyorBelt", 100, 1, 0) + ", \"errorChancePercent\": 100"), 5_000);

		long taken = (System.nanoTime() - started) / 1_000_000;
		assertTrue(taken >= 300 && taken < 1_300, () -> "took " + taken);
		assertTrue(List.of("conveyorBelt: Recalibration needed", "conveyorBelt: Overheated")
				.contains(run.failureReason()), run.failureReason());
		assertSlot(run.machines().get(0), 0, 3, 30_000, 1_500, 12, 0);
		assertAbout(315, run.machines().get(0).result().realDurationMs());
	}

	@Test
	void showsARunningRun() throws InterruptedException {
		Simulation created = start(full(1, 1, 0));
		Thread.sleep(1_300);

		Simulation run = service.get(created.simulationId());

		assertEquals(RunState.RUNNING, run.state());
		assertEquals(6, run.countMachines());
		assertTrue(run.duration() >= 1);
		SimMachineData first = run.machines().get(0);
		assertTrue(first.running());
		assertEquals("INIT", first.currentState(), "after the first transition, while the second one runs");
		assertEquals(0, first.result().duration());
		assertTrue(first.result().realDurationMs() >= 900);
		assertEquals(2, first.result().consumption(), "one transition of 1 s is done");
		for (SimMachineData slot : run.machines().subList(1, 6)) {
			assertEquals("INIT", slot.currentState());
			assertNull(slot.result());
		}
	}

	private static String errorsFor(String keys, int seed) {
		return partial(keys, 10_000, 5, 0) + ", \"errorChancePercent\": 20, \"nonRecoverableErrorChancePercent\": 100, "
				+ "\"randomSeed\": " + seed;
	}

	/** What the model alone says about a slot: its outcome and the model time at its end. */
	private record Expected(SlotOutcome outcome, long modelTime) {
	}

	private Expected model(SlotType slot, int seed) throws InterruptedException {
		SimulationParameters parameters = reader.read("{\"simulationName\": \"m\", " + errorsFor(slot.key(), seed) + "}")
				.parameters(seed);
		SlotProcessor processor = new SlotProcessor(slot.newMachine(), Batch.of(parameters), parameters,
				new InstantPacer());
		SlotOutcome outcome = processor.run();
		return new Expected(outcome, processor.result().simulatedDurationMs() + processor.result().downtimeMs());
	}

	@Test
	void letsTheOtherSlotsFinishWhenOneOfAPartialRunFails() throws InterruptedException {
		int seed = 1;
		while (!(model(SlotType.SORTING_LINE, seed).outcome().kind() == SlotOutcome.Kind.FAILED
				&& model(SlotType.CONVEYOR_BELT, seed).outcome().kind() == SlotOutcome.Kind.FINISHED)) {
			seed++;
		}

		Simulation run = await(start(errorsFor("sortingLine,conveyorBelt", seed)), 5_000);

		assertEquals(RunState.FAILED, run.state());
		assertEquals(model(SlotType.SORTING_LINE, seed).outcome().failureReason(), run.failureReason());
		assertEquals(5, run.machines().get(1).result().processedPackagesCount());
		assertEquals(2, run.countMachines());
	}

	@Test
	void takesTheReasonOfTheFailureEarliestInModelTime() throws InterruptedException {
		int seed = 1;
		Expected first;
		Expected later;
		do {
			seed++;
			first = model(SlotType.SORTING_LINE, seed);
			later = model(SlotType.CONVEYOR_BELT, seed);
		} while (!(first.outcome().kind() == SlotOutcome.Kind.FAILED && later.outcome().kind() == SlotOutcome.Kind.FAILED
				&& later.modelTime() < first.modelTime()));

		Simulation run = await(start(errorsFor("sortingLine,conveyorBelt", seed)), 5_000);

		assertEquals(later.outcome().failureReason(), run.failureReason(), "not simply the first in line order");
	}

	/** Everything about a run that must not depend on its speed (PER-3). */
	private static List<Object> modelResults(Simulation run) {
		List<Object> results = new ArrayList<>(List.of(run.state(), String.valueOf(run.failureReason()),
				run.totalConsumption(), run.avgConsumption(), run.countMachines()));
		for (SimMachineData slot : run.machines()) {
			SimMachineResult r = slot.result();
			results.add(slot.currentState());
			results.add(slot.attributes());
			results.add(r == null ? "none" : List.of(r.processedPackagesCount(), r.errorCount(), r.downtimeMs(),
					r.simulatedDurationMs(), r.consumption(), r.throughput()));
		}
		return results;
	}

	@Test
	void givesTheSameResultsAtAnySpeed() throws InterruptedException {
		String errors = ", \"errorChancePercent\": 30, \"nonRecoverableErrorChancePercent\": 10, "
				+ "\"errorRecoveryTimeSec\": 1, \"packageOrder\": \"RANDOM\", \"randomSeed\": 42";

		Simulation fast = await(start(full(10_000, 5, 5) + errors), 10_000);
		Simulation slower = await(start(full(1_000, 5, 5) + errors), 20_000);

		assertEquals(modelResults(fast), modelResults(slower));
		assertEquals(42, slower.config().randomSeed());
		assertEquals(0.3, slower.config().errorChance());
		assertEquals(1_000, slower.config().errorRecoveryTimeMs());
	}

	@Test
	void runsSeveralRunsAtTheSameTimeAndKeepsThemAll() throws InterruptedException {
		int before = service.all().size();
		Simulation one = start(full(200, 1, 1));
		Simulation two = start(partial("highBay", 100, 2, 0));
		assertEquals(RunState.RUNNING, service.get(one.simulationId()).state());
		assertEquals(RunState.RUNNING, service.get(two.simulationId()).state());

		await(one, 5_000);
		await(two, 5_000);

		assertEquals(before + 2, service.all().size());
		assertNotEquals(one.simulationId(), two.simulationId());
		assertTrue(one.config().randomSeed() >= 1, "seed 0 draws one");
	}

	@Test
	void leavesTheMonitoredLineAlone() throws Exception {
		String line = mapper.writeValueAsString(machines.findAllInLineOrder());
		GlobalStats totals = stats.get();

		await(start(full(10_000, 1, 1)), 5_000);

		assertEquals(line, mapper.writeValueAsString(machines.findAllInLineOrder()));
		assertEquals(totals, stats.get());
	}

	/** PER-4: 7,000 s of plant time. */
	@Test
	void processesAThousandWorkpiecesOnAGripperInUnderThreeSeconds() throws InterruptedException {
		long started = System.nanoTime();

		Simulation run = await(start(partial("vacuumGripper-1", 10_000, 500, 500)), 10_000);

		long taken = (System.nanoTime() - started) / 1_000_000;
		assertTrue(taken >= 700 && taken < 3_000, () -> "took " + taken + " ms");
		assertEquals(7_000_000, run.machines().get(0).result().simulatedDurationMs());
		assertEquals(1_000, run.machines().get(0).result().processedPackagesCount());
	}

	@Test
	void refusesAnOrderTooLargeToHoldAndCreatesNothing() {
		int before = service.all().size();

		assertThrows(InvalidRequestException.class,
				() -> start(full(1, 1_073_741_824, 1_073_741_823) + ", \"packageOrder\": \"RANDOM\""));

		assertEquals(before, service.all().size());
	}

	@Test
	void reportsAnUnknownRun() {
		assertThrows(NotFoundException.class, () -> service.get(987_654));
	}
}
