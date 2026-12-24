package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Simulations.MINUTE;
import static com.SE.Vibe.Coding_Base.simulation.engine.Simulations.SECOND;
import static com.SE.Vibe.Coding_Base.simulation.engine.Simulations.parameters;
import static com.SE.Vibe.Coding_Base.simulation.engine.Simulations.simulation;
import static org.assertj.core.api.Assertions.assertThat;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.Random;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import org.assertj.core.data.Offset;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

/** Heat, cooling and overheating (MOD-5, MOD-6 and PLAN.md I-9 to I-11). */
class SimulationThermalTest {

	private static final long COOLING = 180 * SECOND;

	private record Event(Machine machine, long micros) {
	}

	/** Parameters with a multiplier for one machine and 1.0 for the others. */
	private static SimulationParameters onlyOne(Machine changed, int minutes, double interval, double multiplier) {
		Map<Machine, Double> multipliers = new EnumMap<>(Machine.class);
		Arrays.stream(Machine.values()).forEach(machine -> multipliers.put(machine, 1.0));
		multipliers.put(changed, multiplier);
		return SimulationParameters.of(minutes, interval, multipliers);
	}

	/** @return the overheating events of a whole run, as the listener hears them */
	private static List<Event> eventsOf(SimulationParameters parameters) {
		List<Event> events = new ArrayList<>();
		SimulationEngine engine = new SimulationEngine(parameters, new Random(1),
				(machine, micros) -> events.add(new Event(machine, micros)));
		engine.advanceTo(parameters.durationMicros());
		return events;
	}

	private static long firstEvent(SimulationParameters parameters, Machine machine) {
		return eventsOf(parameters).stream().filter(event -> event.machine() == machine).findFirst()
				.orElseThrow().micros();
	}

	private static SimulationEngine at(SimulationParameters parameters, long micros) {
		SimulationEngine engine = new SimulationEngine(parameters, new Random(1));
		engine.advanceTo(micros);
		return engine;
	}

	private static List<Integer> heats(SimulationEngine engine) {
		return engine.machines().stream().map(MachineStatus::heatLevel).toList();
	}

	// ---- heat and cooling ----

	@Test
	void raisesTheHeatOnEveryReceiptByTransferAndNotForANewPackage() {
		SimulationEngine engine = simulation(5, 5);
		assertThat(heats(engine)).as("a package was created").containsOnly(0);

		engine.advanceTo(48 * SECOND);
		assertThat(heats(engine)).containsExactly(0, 1, 1, 1, 1, 0);
		engine.advanceTo(142 * SECOND);

		// VacuumGripper01 has received the package a second time.
		assertThat(heats(engine)).containsExactly(0, 1, 1, 2, 1, 1);
	}

	@Test
	void lowersEveryHeatLevelByOneAtEachCoolingTimeButNeverBelowZero() {
		SimulationEngine engine = simulation(60, 5);
		boolean cooledSomething = false;
		boolean keptSomethingAtZero = false;

		for (long time = COOLING; time < 60 * MINUTE; time += COOLING) {
			engine.advanceTo(time);
			List<Integer> before = heats(engine);
			engine.advanceTo(time + 1);

			assertThat(heats(engine)).as("at %d s", time / SECOND)
					.isEqualTo(before.stream().map(heat -> Math.max(0, heat - 1)).toList());
			cooledSomething |= before.stream().anyMatch(heat -> heat > 0);
			keptSomethingAtZero |= before.contains(0);
		}
		assertThat(cooledSomething).isTrue();
		assertThat(keptSomethingAtZero).isTrue();
	}

	@Test
	void coolsAtTheCoolingTimeAndNotBefore() {
		SimulationEngine engine = simulation(10, 5);

		engine.advanceTo(COOLING);
		assertThat(heats(engine)).containsExactly(0, 1, 1, 2, 1, 1);
		engine.advanceTo(COOLING + 1);

		assertThat(heats(engine)).containsExactly(0, 0, 0, 1, 0, 0);
	}

	/**
	 * With these parameters, found by searching, VacuumGripper01 with heat 0
	 * receives a package at exactly 18,000 s, the hundredth cooling time. Cooling
	 * first leaves it 1; the other order would leave 0.
	 */
	@Test
	void coolsBeforeATransferOfTheSameInstant() {
		Map<Machine, Integer> multipliers = new EnumMap<>(Machine.class);
		int[] tenths = { 12, 20, 8, 20, 10, 16 };
		Arrays.stream(Machine.values()).forEach(machine -> multipliers.put(machine, tenths[machine.ordinal()]));
		SimulationEngine engine = at(new SimulationParameters(600, 14, multipliers), 100 * COOLING);
		MachineStatus before = engine.status(Machine.VACUUM_GRIPPER_01);

		engine.advanceTo(100 * COOLING + 1);

		MachineStatus after = engine.status(Machine.VACUUM_GRIPPER_01);
		assertThat(before.held()).isEmpty();
		assertThat(before.heatLevel()).isZero();
		assertThat(after.held()).isPresent();
		assertThat(after.heatLevel()).isEqualTo(1);
	}

	@Test
	void givesTheOverloadAsAPercentageOfTheThreshold() {
		SimulationEngine engine = new SimulationEngine(parameters(150, 1, 1), new Random(1));
		boolean sawSeven = false;

		while (!engine.ended()) {
			engine.advanceTo(engine.nowMicros() + 10 * SECOND);
			for (MachineStatus machine : engine.machines()) {
				assertThat(machine.overloadPercent()).isEqualTo(machine.heatLevel() * 5.0);
				assertThat(machine.heatLevel()).isBetween(0, 20);
				if (machine.heatLevel() == 7) {
					assertThat(machine.overloadPercent()).isEqualTo(35.0);
					sawSeven = true;
				}
			}
			assertThat(engine.status(Machine.SORTING_LINE_01).heatLevel()).isZero();
		}
		assertThat(sawSeven).isTrue();
	}

	// ---- overheating ----

	@Test
	void overheatsOnlyAboveTheThresholdAtTheInstantOfThatTransfer() {
		SimulationParameters ac4 = parameters(60, 1.5, 1.0);
		long event = firstEvent(ac4, Machine.VACUUM_GRIPPER_01);

		SimulationEngine engine = at(ac4, event);
		MachineStatus before = engine.status(Machine.VACUUM_GRIPPER_01);
		engine.advanceTo(event + 1);
		MachineStatus after = engine.status(Machine.VACUUM_GRIPPER_01);

		assertThat(before.heatLevel()).isEqualTo(20);
		assertThat(before.overheatingCounter()).isZero();
		assertThat(before.state()).isNotEqualTo(TwinState.OVERHEATED);
		assertThat(before.held()).isEmpty();
		assertThat(after.heatLevel()).isZero();
		assertThat(after.overheatingCounter()).isEqualTo(1);
		assertThat(after.state()).isEqualTo(TwinState.OVERHEATED);
		assertThat(after.thermalPhase()).isEqualTo(ThermalPhase.OVERHEATED);
		assertThat(after.held()).isPresent();
		// Others see the state of the receipt from now on.
		assertThat(after.modelState()).isIn(ModelState.GRIPPER_1_CONVEYOR_TO_MULTI_INCOMING,
				ModelState.GRIPPER_1_MULTI_OUTGOING_TO_HIGHBAY);
	}

	/** Both phases are divided by the machine's multiplier, to the nearest microsecond. */
	@ParameterizedTest
	@CsvSource({
			// minutes, g, multiplier of VacuumGripper01, overheated µs, restart µs
			"60, 1.5, 1.0, 30000000, 5000000",
			"300, 1.0, 2.0, 15000000, 2500000",
			"300, 1.0, 0.8, 37500000, 6250000",
			"300, 1.0, 0.7, 42857143, 7142857",
	})
	void staysOverheatedThenRestartsThenRunsTheActivityInFull(int minutes, double interval, double multiplier,
			long overheated, long restart) {
		SimulationParameters parameters = onlyOne(Machine.VACUUM_GRIPPER_01, minutes, interval, multiplier);
		long event = firstEvent(parameters, Machine.VACUUM_GRIPPER_01);
		SimulationEngine engine = at(parameters, event + 1);
		ModelState state = engine.status(Machine.VACUUM_GRIPPER_01).modelState();
		long activity = state.durationMicros(parameters.multiplierTenths(Machine.VACUUM_GRIPPER_01));
		long restartStart = event + overheated;
		long activityStart = restartStart + restart;

		assertPhase(engine, restartStart, ThermalPhase.OVERHEATED, TwinState.OVERHEATED, state);
		assertPhase(engine, restartStart + 1, ThermalPhase.RESTARTING, TwinState.OVERHEATED, state);
		assertPhase(engine, activityStart, ThermalPhase.RESTARTING, TwinState.OVERHEATED, state);
		assertPhase(engine, activityStart + 1, ThermalPhase.NONE, TwinState.RUNNING, state);
		assertPhase(engine, activityStart + activity, ThermalPhase.NONE, TwinState.RUNNING, state);
		engine.advanceTo(activityStart + activity + 1);
		assertThat(engine.status(Machine.VACUUM_GRIPPER_01).modelState()).isNotEqualTo(state);

		// Nothing while overheated, 60 W while restarting, then 120 W for the activity.
		assertThat(energyBetween(parameters, event, restartStart)).isEqualTo(0, within(1e-9));
		assertThat(energyBetween(parameters, restartStart, activityStart))
				.isEqualTo(60 * (restart / 1e6) / 3600, within(1e-9));
		assertThat(energyBetween(parameters, activityStart, activityStart + activity))
				.isEqualTo(120 * (activity / 1e6) / 3600, within(1e-9));
	}

	private static void assertPhase(SimulationEngine engine, long time, ThermalPhase phase, TwinState twinState,
			ModelState state) {
		engine.advanceTo(time);
		MachineStatus gripper = engine.status(Machine.VACUUM_GRIPPER_01);
		assertThat(gripper.thermalPhase()).as("at %d", time).isEqualTo(phase);
		assertThat(gripper.state()).as("at %d", time).isEqualTo(twinState);
		assertThat(gripper.modelState()).as("at %d", time).isEqualTo(state);
		assertThat(gripper.held()).as("at %d", time).isPresent();
	}

	private static double energyBetween(SimulationParameters parameters, long from, long to) {
		int gripper = Machine.VACUUM_GRIPPER_01.ordinal();
		return at(parameters, to).results().machines().get(gripper).energyWh()
				- at(parameters, from).results().machines().get(gripper).energyWh();
	}

	/**
	 * MultiProcessing01 starts working only once VacuumGripper01 is in Idle2, which
	 * is 5 s after it hands the package over. Overheating, it waits out both phases.
	 */
	@Test
	void takesNoWhenExitUntilTheRestartEndsAlthoughItsConditionHolds() {
		SimulationParameters ac5 = parameters(150, 1.0, 1.0);
		long event = firstEvent(ac5, Machine.MULTI_PROCESSING_01);
		SimulationEngine engine = at(ac5, event + 1);
		assertThat(engine.status(Machine.MULTI_PROCESSING_01).stateName()).isEqualTo("WaitingGripper");
		assertThat(engine.status(Machine.VACUUM_GRIPPER_01).stateName()).isEqualTo("MultiIncomingToIdle2");

		for (long time : new long[] { event + 5 * SECOND + 1, event + 20 * SECOND, event + 35 * SECOND }) {
			engine.advanceTo(time);
			assertThat(engine.status(Machine.VACUUM_GRIPPER_01).stateName()).as("at %d", time).isEqualTo("Idle2");
			assertThat(engine.status(Machine.MULTI_PROCESSING_01).stateName()).as("at %d", time)
					.isEqualTo("WaitingGripper");
			assertThat(engine.status(Machine.MULTI_PROCESSING_01).state()).isEqualTo(TwinState.OVERHEATED);
		}
		engine.advanceTo(event + 35 * SECOND + 1);

		assertThat(engine.status(Machine.MULTI_PROCESSING_01).stateName()).isEqualTo("Running");
		assertThat(engine.status(Machine.MULTI_PROCESSING_01).state()).isEqualTo(TwinState.RUNNING);
		engine.advanceTo(event + 68 * SECOND);
		assertThat(engine.status(Machine.MULTI_PROCESSING_01).stateName()).isEqualTo("Running");
		engine.advanceTo(event + 68 * SECOND + 1);
		assertThat(engine.status(Machine.MULTI_PROCESSING_01).stateName()).isEqualTo("WaitingOutgoing");
	}

	/**
	 * VacuumGripper02 is in P4 two seconds after handing over, long before the
	 * restart ends, so the belt leaves WaitingGripper in the instant it may.
	 */
	@Test
	void takesAWaitingExitWhoseConditionHoldsAtTheEndOfTheRestart() {
		SimulationParameters ac5 = parameters(150, 1.0, 1.0);
		long event = firstEvent(ac5, Machine.CONVEYOR_BELT_01);
		SimulationEngine engine = at(ac5, event + 1);
		assertThat(engine.status(Machine.CONVEYOR_BELT_01).stateName()).isEqualTo("WaitingGripper");

		engine.advanceTo(event + 35 * SECOND);
		assertThat(engine.status(Machine.CONVEYOR_BELT_01).state()).isEqualTo(TwinState.OVERHEATED);
		engine.advanceTo(event + 35 * SECOND + 1);

		assertThat(engine.status(Machine.CONVEYOR_BELT_01).stateName()).isEqualTo("Running");
		assertThat(engine.status(Machine.CONVEYOR_BELT_01).state()).isEqualTo(TwinState.RUNNING);
	}

	/**
	 * Within the ranges of SRS Table 3.2 a waiting machine's condition always holds
	 * by the end of its restart. With a far faster MultiProcessing01, which the
	 * model accepts, the restart ends first, after 1.75 s, while VacuumGripper01
	 * needs 5 s to reach Idle2.
	 */
	@Test
	void showsIdleAfterTheRestartWhileItWaitsInTheStateOfTheReceipt() {
		SimulationParameters fastProcessing = onlyOne(Machine.MULTI_PROCESSING_01, 600, 1.0, 20.0);
		long event = firstEvent(fastProcessing, Machine.MULTI_PROCESSING_01);
		SimulationEngine engine = at(fastProcessing, event + 1_750_000);
		assertThat(engine.status(Machine.MULTI_PROCESSING_01).state()).isEqualTo(TwinState.OVERHEATED);

		engine.advanceTo(event + 1_750_001);

		MachineStatus processing = engine.status(Machine.MULTI_PROCESSING_01);
		assertThat(processing.thermalPhase()).isEqualTo(ThermalPhase.NONE);
		assertThat(processing.stateName()).isEqualTo("WaitingGripper");
		assertThat(processing.state()).isEqualTo(TwinState.IDLE);
		engine.advanceTo(event + 5 * SECOND + 1);
		assertThat(engine.status(Machine.MULTI_PROCESSING_01).state()).isEqualTo(TwinState.RUNNING);
	}

	// ---- reports ----

	@Test
	void reportsEveryEventOnceWhenItHappensAndCountsItInTheResults() {
		SimulationParameters ac5 = parameters(150, 1.0, 1.0);
		List<Event> events = new ArrayList<>();
		SimulationEngine engine = new SimulationEngine(ac5, new Random(1),
				(machine, micros) -> events.add(new Event(machine, micros)));

		engine.advanceTo(ac5.durationMicros());

		assertThat(events).isNotEmpty().isSortedAccordingTo((a, b) -> Long.compare(a.micros(), b.micros()))
				.doesNotHaveDuplicates();
		for (Machine machine : Machine.values()) {
			int counted = engine.status(machine).overheatingCounter();
			assertThat(events.stream().filter(event -> event.machine() == machine)).hasSize(counted);
			assertThat(engine.results().machines().get(machine.ordinal()).overheatingCounter()).isEqualTo(counted);
		}
		for (Event event : events) {
			assertThat(at(ac5, event.micros() + 1).status(event.machine()).overheatingCounter())
					.isEqualTo(at(ac5, event.micros()).status(event.machine()).overheatingCounter() + 1);
		}
	}

	@Test
	void reportsAnEventOnlyOnceTimeHasPassedIt() {
		SimulationParameters ac4 = parameters(60, 1.5, 1.0);
		long first = firstEvent(ac4, Machine.VACUUM_GRIPPER_01);
		List<Long> reported = new ArrayList<>();
		SimulationEngine engine = new SimulationEngine(ac4, new Random(1), (machine, micros) -> reported.add(micros));

		engine.endAt(first);
		engine.advanceTo(ac4.durationMicros());

		// Ended at the time of the event, so it never happened.
		assertThat(reported).isEmpty();
		assertThat(engine.status(Machine.VACUUM_GRIPPER_01).overheatingCounter()).isZero();
	}

	private static Offset<Double> within(double tolerance) {
		return Offset.offset(tolerance);
	}
}
