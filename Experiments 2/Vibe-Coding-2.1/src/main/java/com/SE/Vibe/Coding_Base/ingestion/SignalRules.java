package com.SE.Vibe.Coding_Base.ingestion;

import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.Set;
import java.util.function.BiConsumer;
import java.util.function.BiPredicate;
import java.util.function.Function;
import java.util.function.Predicate;

import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MachineType;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringConveyorBelt;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringHighBay;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMultiProcessing;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringSortingLine;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringVacuumGripper;
import com.fasterxml.jackson.databind.JsonNode;

/**
 * How signals change machines (SRS Table 3.1). Every method that changes a machine reports whether an
 * attribute actually got a new value.
 */
final class SignalRules {

	/** Statuses of {@code machine_feedback} that name a state but do not set it. */
	private static final Set<MachineState> IGNORED_STATUSES = Set.of(
			MachineState.UNINITIALIZED_ACTIVE, MachineState.INITIALIZED_ACTIVE);

	/** Counts of the rotation encoder for one full turn. */
	private static final double COUNTS_PER_TURN = 61.2;

	private static final Map<MachineType, Map<String, Rule>> RULES = Map.of(
			MachineType.SORTING_LINE, Map.of(
					"sortingLineActMotorConveyor", flag(MonitoringSortingLine.class,
							MonitoringSortingLine::isConveyorRunning, MonitoringSortingLine::setConveyorRunning),
					"sortingLineActCompressorOn", flag(MonitoringSortingLine.class,
							MonitoringSortingLine::isCompressorRunning, MonitoringSortingLine::setCompressorRunning),
					"sortingLineActRedEjector", flag(MonitoringSortingLine.class,
							MonitoringSortingLine::isActRedEjector, MonitoringSortingLine::setActRedEjector)),
			MachineType.VACUUM_GRIPPER, Map.ofEntries(
					gripperFlag("vacuumActVerticalUp", MonitoringVacuumGripper::isActVerticalUp,
							MonitoringVacuumGripper::setActVerticalUp),
					gripperFlag("vacuumActVerticalDown", MonitoringVacuumGripper::isActVerticalDown,
							MonitoringVacuumGripper::setActVerticalDown),
					gripperFlag("vacuumActRotRight", MonitoringVacuumGripper::isActRotRight,
							MonitoringVacuumGripper::setActRotRight),
					gripperFlag("vacuumActRotLeft", MonitoringVacuumGripper::isActRotLeft,
							MonitoringVacuumGripper::setActRotLeft),
					gripperFlag("vacuumActArmOut", MonitoringVacuumGripper::isActArmOut,
							MonitoringVacuumGripper::setActArmOut),
					gripperFlag("vacuumActArmIn", MonitoringVacuumGripper::isActArmIn,
							MonitoringVacuumGripper::setActArmIn),
					gripperFlag("vacuumActCompressorOn", MonitoringVacuumGripper::isCompressorOn,
							MonitoringVacuumGripper::setCompressorOn),
					gripperFlag("vacuumActValve", MonitoringVacuumGripper::isValve, MonitoringVacuumGripper::setValve),
					Map.entry("vacuumSensRotEncoderCounter", count((gripper, counts) -> set(gripper, rotation(counts),
							MonitoringVacuumGripper::getRotation, MonitoringVacuumGripper::setRotation))),
					Map.entry("vacuumSensVerticalEncoderCounter", count((gripper, counts) -> set(gripper,
							millimetres(counts), MonitoringVacuumGripper::getHeight,
							MonitoringVacuumGripper::setHeight))),
					Map.entry("vacuumSensArmEncoderCounter", count((gripper, counts) -> set(gripper,
							millimetres(counts), MonitoringVacuumGripper::getForward,
							MonitoringVacuumGripper::setForward)))),
			MachineType.CONVEYOR_BELT, Map.of(
					"conveyorActForward", new Rule(ValueType.BOOLEAN, (machine, value) -> {
						MonitoringConveyorBelt belt = (MonitoringConveyorBelt) machine;
						boolean forward = value.booleanValue();
						boolean changed = set(belt, forward, MonitoringConveyorBelt::isForward,
								MonitoringConveyorBelt::setForward);
						return setRunning(belt, forward || belt.latestBackward()) | changed;
					}),
					"conveyorActBackward", new Rule(ValueType.BOOLEAN, (machine, value) -> {
						MonitoringConveyorBelt belt = (MonitoringConveyorBelt) machine;
						belt.rememberBackward(value.booleanValue());
						return setRunning(belt, belt.isForward() || value.booleanValue());
					})),
			MachineType.MULTI_PROCESSING, Map.ofEntries(
					stationFlag("multiProcessingActOvenInward", MonitoringMultiProcessing::isActOvenInward,
							MonitoringMultiProcessing::setActOvenInward),
					stationFlag("multiProcessingSensOven", MonitoringMultiProcessing::isSensOven,
							MonitoringMultiProcessing::setSensOven),
					stationFlag("multiProcessingOvenLight", MonitoringMultiProcessing::isOvenLight,
							MonitoringMultiProcessing::setOvenLight),
					stationFlag("multiProcessingActGripperToOven", MonitoringMultiProcessing::isActGripperToOven,
							MonitoringMultiProcessing::setActGripperToOven),
					stationFlag("multiProcessingSensTurntablePosVacuum",
							MonitoringMultiProcessing::isSensTurntablePosVacuum,
							MonitoringMultiProcessing::setSensTurntablePosVacuum),
					stationFlag("multiProcessingActRotClockwise", MonitoringMultiProcessing::isActRotClockwise,
							MonitoringMultiProcessing::setActRotClockwise),
					stationFlag("multiProcessingSensTurntablePosSaw",
							MonitoringMultiProcessing::isSensTurntablePosSaw,
							MonitoringMultiProcessing::setSensTurntablePosSaw),
					stationFlag("multiProcessingActSaw", MonitoringMultiProcessing::isActSaw,
							MonitoringMultiProcessing::setActSaw),
					stationFlag("multiProcessingActConveyorForward", MonitoringMultiProcessing::isConveyorForward,
							MonitoringMultiProcessing::setConveyorForward),
					stationFlag("multiProcessingCompressor", MonitoringMultiProcessing::isCompressor,
							MonitoringMultiProcessing::setCompressor)),
			MachineType.HIGH_BAY, Map.of(
					"highbayActDown", flag(MonitoringHighBay.class, MonitoringHighBay::isActDown,
							MonitoringHighBay::setActDown),
					"highbayActUp", flag(MonitoringHighBay.class, MonitoringHighBay::isActUp,
							MonitoringHighBay::setActUp),
					"highbayActCantileverForward", flag(MonitoringHighBay.class,
							MonitoringHighBay::isActCantileverForward, MonitoringHighBay::setActCantileverForward),
					"highbayActCantileverBackward", flag(MonitoringHighBay.class,
							MonitoringHighBay::isActCantileverBackward, MonitoringHighBay::setActCantileverBackward)));

	private SignalRules() {
	}

	/** The rule for a signal of this machine; empty if Table 3.1 lists none for its type. */
	static Optional<Rule> find(MonitoringMachine machine, String signal) {
		return MachineType.byName(machine.getName()).map(type -> RULES.get(type).get(signal));
	}

	/** Applies a readable {@code isExecuting}. */
	static boolean executing(MonitoringMachine machine, boolean executing) {
		boolean changed = setState(machine, executing ? MachineState.RUNNING : MachineState.STOPPED);
		if (machine instanceof MonitoringMultiProcessing station) {
			changed |= set(station, executing, MonitoringMultiProcessing::isConveyorRunning,
					MonitoringMultiProcessing::setConveyorRunning);
		} else if (!executing && machine instanceof MonitoringSortingLine line) {
			changed |= set(line, false, MonitoringSortingLine::isConveyorRunning,
					MonitoringSortingLine::setConveyorRunning);
		} else if (!executing && machine instanceof MonitoringConveyorBelt belt) {
			changed |= setRunning(belt, false);
		}
		return changed;
	}

	/** Applies the {@code status} of a {@code machine_feedback}; it must equal a state name exactly. */
	static boolean feedback(MonitoringMachine machine, JsonNode feedback) {
		String status = feedback.path("status").textValue();
		for (MachineState state : MachineState.values()) {
			if (state.name().equals(status) && !IGNORED_STATUSES.contains(state)) {
				return setState(machine, state);
			}
		}
		return false;
	}

	static boolean setState(MonitoringMachine machine, MachineState state) {
		return set(machine, state, MonitoringMachine::getState, MonitoringMachine::setState);
	}

	/** Degrees in [0, 360), also for negative counts. */
	static double rotation(int counts) {
		double degrees = counts / COUNTS_PER_TURN * 360 % 360;
		// Adding 0.0 turns the -0.0 of a negative whole turn into 0.0.
		return degrees < 0 ? degrees + 360 : degrees + 0.0;
	}

	static int millimetres(int counts) {
		return Math.toIntExact(Math.round(counts * 5.0 / 75));
	}

	private static boolean setRunning(MonitoringConveyorBelt belt, boolean running) {
		return set(belt, running, MonitoringConveyorBelt::isConveyorRunning, MonitoringConveyorBelt::setConveyorRunning);
	}

	private static <M, V> boolean set(M machine, V value, Function<M, V> get, BiConsumer<M, V> set) {
		if (Objects.equals(get.apply(machine), value)) {
			return false;
		}
		set.accept(machine, value);
		return true;
	}

	private static <M extends MonitoringMachine> Rule flag(Class<M> type, Predicate<M> get,
			BiConsumer<M, Boolean> set) {
		return new Rule(ValueType.BOOLEAN,
				(machine, value) -> set(type.cast(machine), value.booleanValue(), get::test, set));
	}

	private static Map.Entry<String, Rule> gripperFlag(String signal, Predicate<MonitoringVacuumGripper> get,
			BiConsumer<MonitoringVacuumGripper, Boolean> set) {
		return Map.entry(signal, flag(MonitoringVacuumGripper.class, get, set));
	}

	private static Map.Entry<String, Rule> stationFlag(String signal, Predicate<MonitoringMultiProcessing> get,
			BiConsumer<MonitoringMultiProcessing, Boolean> set) {
		return Map.entry(signal, flag(MonitoringMultiProcessing.class, get, set));
	}

	private static Rule count(BiPredicate<MonitoringVacuumGripper, Integer> apply) {
		return new Rule(ValueType.COUNT,
				(machine, value) -> apply.test((MonitoringVacuumGripper) machine, value.intValue()));
	}

	/** The type a signal needs for its {@code value}. */
	enum ValueType {
		BOOLEAN,
		/** An integer encoder count within the 32-bit range. */
		COUNT;

		boolean accepts(JsonNode value) {
			return this == BOOLEAN ? value.isBoolean() : value.isIntegralNumber() && value.canConvertToInt();
		}
	}

	record Rule(ValueType valueType, BiPredicate<MonitoringMachine, JsonNode> change) {

		boolean apply(MonitoringMachine machine, JsonNode value) {
			return change.test(machine, value);
		}
	}
}
