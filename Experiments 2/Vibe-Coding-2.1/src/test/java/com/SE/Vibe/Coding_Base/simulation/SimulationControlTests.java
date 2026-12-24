package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.List;
import java.util.function.IntPredicate;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import com.SE.Vibe.Coding_Base.config.ConflictException;
import com.SE.Vibe.Coding_Base.config.NotFoundException;

/** Stop, restart and action logs of real runs. */
@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:control;DB_CLOSE_DELAY=-1")
class SimulationControlTests {

	@Autowired
	private SimulationService service;

	@Autowired
	private SimulationRequestReader reader;

	private SimulationRequest request(String fields) {
		return reader.read("{\"simulationName\": \"control\", " + fields + "}");
	}

	private Simulation start(String fields) {
		return service.start(request(fields));
	}

	private static String partial(String keys, int speed, int red, int blue) {
		return "\"allMachines\": false, \"machineKeys\": \"" + keys + "\", \"simulationSpeed\": " + speed
				+ ", \"redPackagesCount\": " + red + ", \"bluePackagesCount\": " + blue;
	}

	private Simulation await(Simulation run) throws InterruptedException {
		long deadline = System.nanoTime() + 20_000_000_000L;
		Simulation current = service.get(run.simulationId());
		while (current.state() == RunState.RUNNING && System.nanoTime() < deadline) {
			Thread.sleep(10);
			current = service.get(run.simulationId());
		}
		assertNotEquals(RunState.RUNNING, current.state(), "the run should have ended");
		return current;
	}

	/** Stops and checks that the answer comes within a second and shows the stopped run (SRS MOD-7). */
	private Simulation stopWithinASecond(Simulation run) throws InterruptedException {
		long started = System.nanoTime();
		Simulation stopped = service.stop(run.simulationId());
		long taken = (System.nanoTime() - started) / 1_000_000;

		assertTrue(taken < 1_000, () -> "stopping took " + taken + " ms");
		assertEquals(RunState.FAILED, stopped.state());
		assertEquals("Stopped by user", stopped.failureReason());
		assertTrue(stopped.duration() >= 1);
		assertEquals(1, stopped.machines().stream().flatMap(slot -> slot.actionLog().stream())
				.filter(line -> line.endsWith(" Stopped by user")).count(), "one stop line in the run");
		return stopped;
	}

	/** The text of the line that many places before the last one. */
	private static String last(SimMachineData slot, int back) {
		return slot.actionLog().get(slot.actionLog().size() - 1 - back).substring(24);
	}

	private static long lines(SimMachineData slot, String part) {
		return slot.actionLog().stream().filter(line -> line.contains(part)).count();
	}

	/** AC-10. */
	@Test
	void stopsAFullRunAfterFiveSeconds() throws InterruptedException {
		Simulation run = start("\"allMachines\": true, \"redPackagesCount\": 50, \"bluePackagesCount\": 50");
		Thread.sleep(5_000);

		Simulation stopped = stopWithinASecond(run);

		assertTrue(stopped.duration() >= 5 && stopped.duration() <= 6, () -> "after " + stopped.duration() + " s");
		SimMachineData sortingLine = stopped.machines().get(0);
		assertEquals("ERROR", sortingLine.currentState());
		assertEquals(false, sortingLine.running());
		assertEquals("Stopped by user", last(sortingLine, 0));
		assertEquals("Slot ended: 1/100 workpieces", last(sortingLine, 1));
		assertEquals(0, sortingLine.result().duration());
		assertEquals(1, sortingLine.result().processedPackagesCount());
		assertTrue(sortingLine.result().realDurationMs() >= 4_900);
		assertEquals(1, stopped.countMachines());
		for (SimMachineData slot : stopped.machines().subList(1, 6)) {
			assertEquals("INIT", slot.currentState(), "later slots never start");
			assertNull(slot.result());
			assertEquals(List.of(), slot.actionLog());
		}
		Thread.sleep(600);
		assertEquals(stopped, service.get(run.simulationId()), "nothing changes afterwards");
	}

	@Test
	void stopsDuringALongRecovery() throws InterruptedException {
		Simulation run = start(partial("conveyorBelt", 1, 1, 0)
				+ ", \"errorChancePercent\": 100, \"errorRecoveryTimeSec\": 100000");
		Thread.sleep(900);

		SimMachineData slot = stopWithinASecond(run).machines().get(0);

		assertEquals(1, slot.result().errorCount());
		assertEquals(0, slot.result().downtimeMs(), "the recovery was not completed");
		assertEquals(1, lines(slot, "Error on workpiece 1:"));
		assertEquals("Slot ended: 0/1 workpieces", last(slot, 1));
	}

	@Test
	void logsTheStopOnTheLatestRunningSlotInLineOrder() throws InterruptedException {
		Simulation run = start(partial("highBay,vacuumGripper-1", 1, 10, 0));

		Simulation stopped = stopWithinASecond(run);

		SimMachineData gripper = stopped.machines().get(0);
		SimMachineData highBay = stopped.machines().get(1);
		assertEquals("Slot ended: 0/10 workpieces", last(gripper, 0));
		assertEquals("Slot ended: 0/10 workpieces", last(highBay, 1));
		assertEquals("Stopped by user", last(highBay, 0));
		assertEquals(2, stopped.countMachines());
		assertEquals(0, gripper.result().duration());
	}

	private static String errors(String keys, int seed) {
		return partial(keys, 1, 100, 0) + ", \"errorChancePercent\": 20, \"nonRecoverableErrorChancePercent\": 100, "
				+ "\"randomSeed\": " + seed;
	}

	/** Whether the model alone lets the slot fail within the given model time. */
	private boolean failsWithin(SlotType slot, int seed, long millis) {
		SimulationParameters parameters = request(errors(slot.key(), seed)).parameters(seed);
		SlotProcessor processor = new SlotProcessor(slot.newMachine(), Batch.of(parameters), parameters,
				new InstantPacer());
		try {
			return processor.run().kind() == SlotOutcome.Kind.FAILED
					&& processor.result().simulatedDurationMs() <= millis;
		} catch (InterruptedException impossible) {
			throw new AssertionError(impossible);
		}
	}

	private static int seedWhere(IntPredicate wanted) {
		int seed = 1;
		while (!wanted.test(seed)) {
			seed++;
		}
		return seed;
	}

	@Test
	void givesTheStopAsReasonEvenIfASlotHadFailed() throws InterruptedException {
		// The sorting line fails within a second; the belt is still working after five.
		int seed = seedWhere(candidate -> failsWithin(SlotType.SORTING_LINE, candidate, 1_000)
				&& !failsWithin(SlotType.CONVEYOR_BELT, candidate, 5_000));
		Simulation run = start(errors("sortingLine,conveyorBelt", seed));
		Thread.sleep(2_000);

		Simulation stopped = stopWithinASecond(run);

		SimMachineData sortingLine = stopped.machines().get(0);
		assertEquals(1, sortingLine.result().duration(), "a failed slot has its duration");
		assertEquals("Slot ended: 0/100 workpieces", last(sortingLine, 0));
		assertEquals(1, lines(sortingLine, "Fatal error:"));
		assertEquals("Stopped by user", last(stopped.machines().get(1), 0));
	}

	@Test
	void refusesToStopARunThatIsNotRunning() throws InterruptedException {
		Simulation run = await(start(partial("conveyorBelt", 10_000, 1, 0)));

		assertThrows(ConflictException.class, () -> service.stop(run.simulationId()));
		assertEquals(run, service.get(run.simulationId()));
		assertThrows(NotFoundException.class, () -> service.stop(999_999));
	}

	/** Everything AC-9 compares. */
	private static List<Object> outcome(Simulation run) {
		List<Object> outcome = new ArrayList<>(List.of(run.state(), String.valueOf(run.failureReason())));
		for (SimMachineData slot : run.machines()) {
			SimMachineResult result = slot.result();
			outcome.add(result == null ? "not started"
					: List.of(result.processedPackagesCount(), result.errorCount(), result.downtimeMs(),
							result.simulatedDurationMs(), result.consumption()));
		}
		return outcome;
	}

	/** AC-9. */
	@Test
	void repeatsARunWithTheSameSeedAlsoByRestarting() throws InterruptedException {
		String fields = "\"allMachines\": true, \"simulationSpeed\": 1000, \"redPackagesCount\": 5, "
				+ "\"bluePackagesCount\": 5, \"packageOrder\": \"RANDOM\", \"errorChancePercent\": 30, "
				+ "\"nonRecoverableErrorChancePercent\": 10, \"errorRecoveryTimeSec\": 1, \"randomSeed\": 42";

		Simulation first = await(start(fields));
		Simulation second = await(start(fields));
		Simulation restarted = service.restart(first.simulationId());
		assertEquals(RunState.RUNNING, restarted.state());
		Simulation third = await(restarted);

		assertEquals(outcome(first), outcome(second));
		assertEquals(outcome(first), outcome(third));
		assertNotEquals(first.simulationId(), third.simulationId());
		assertEquals(first, service.get(first.simulationId()), "the old run stays as it was");
	}

	@Test
	void restartsWithEveryParameterAndTheDrawnSeed() throws InterruptedException {
		Simulation old = await(start(partial("highBay, sortingLine", 7_000, 2, 1)
				+ ", \"errorChancePercent\": 29, \"nonRecoverableErrorChancePercent\": 57, "
				+ "\"maxRetriesPerPackage\": 5, \"errorRecoveryTimeSec\": 3, \"verboseLog\": true"));

		Simulation again = await(service.restart(old.simulationId()));

		assertEquals(old.config().withId(null), again.config().withId(null));
		assertEquals(old.name(), again.name());
		assertEquals("highBay, sortingLine", again.machineKeys());
		assertEquals(outcome(old), outcome(again));
	}

	@Test
	void refusesToRestartARunningOrUnknownRun() throws InterruptedException {
		Simulation run = start(partial("highBay", 1, 1, 0));
		int before = service.all().size();

		assertThrows(ConflictException.class, () -> service.restart(run.simulationId()));
		assertThrows(NotFoundException.class, () -> service.restart(999_999));
		assertEquals(before, service.all().size());
		service.stop(run.simulationId());
	}

	/** AC-6. */
	@Test
	void logsTwoToolSwapsInAc6() throws InterruptedException {
		Simulation run = await(start(partial("sortingLine,highBay", 10_000, 2, 3)));

		assertEquals(2, lines(run.machines().get(0), "Tool swap to "));
		assertEquals("Slot finished: 5/5 workpieces", last(run.machines().get(0), 0));
		assertEquals(3, lines(run.machines().get(1), "Colour surcharge for blue"));
		assertTrue(service.all().stream().flatMap(listed -> listed.machines().stream())
				.allMatch(slot -> slot.actionLog() == null), "lists carry no logs");
	}

	@Test
	void keepsAWindowOfALongLog() throws InterruptedException {
		// Per workpiece its start and four states, and once a tool swap and the end: 502 lines.
		Simulation run = await(start(partial("sortingLine", 10_000, 100, 0) + ", \"verboseLog\": true"));

		SimMachineData slot = run.machines().get(0);
		assertEquals(400, slot.actionLog().size());
		assertEquals("103 lines skipped", slot.actionLog().get(0));
		assertEquals(1, lines(slot, "lines skipped"));
		assertEquals("Slot finished: 100/100 workpieces", last(slot, 0));
	}

	/** PER-4 with verbose logging. */
	@Test
	void keepsThePaceWithVerboseLogging() throws InterruptedException {
		long started = System.nanoTime();

		Simulation run = await(start(partial("vacuumGripper-1", 10_000, 500, 500) + ", \"verboseLog\": true"));

		long taken = (System.nanoTime() - started) / 1_000_000;
		assertTrue(taken >= 700 && taken < 3_000, () -> "took " + taken + " ms");
		assertEquals(RunState.FINISHED, run.state());
		// 1,000 workpieces with 7 lines each and the end, of which 399 are kept.
		assertEquals("6602 lines skipped", run.machines().get(0).actionLog().get(0));
	}
}
