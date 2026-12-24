package com.SE.Vibe.Coding_Base.ingestion;

import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringConveyorBelt;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringHighBay;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMultiProcessing;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringSortingLine;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringVacuumGripper;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.Map;
import java.util.function.BiConsumer;

/**
 * Applies one signal to one machine following SRS Table 3.1. A signal that no rule lists
 * changes nothing. A value of the wrong type throws {@link InvalidValueException} before
 * anything is changed.
 */
public final class SignalRules {

	private static final ObjectMapper MAPPER = new ObjectMapper();

	private static final Map<String, BiConsumer<MonitoringSortingLine, Boolean>> SORTING_LINE = Map.of(
			"sortingLineActMotorConveyor", MonitoringSortingLine::setConveyorRunning,
			"sortingLineActCompressorOn", MonitoringSortingLine::setCompressorRunning,
			"sortingLineActRedEjector", MonitoringSortingLine::setActRedEjector);

	private static final Map<String, BiConsumer<MonitoringVacuumGripper, Boolean>> GRIPPER_BOOLEANS = Map.of(
			"vacuumActVerticalUp", MonitoringVacuumGripper::setActVerticalUp,
			"vacuumActVerticalDown", MonitoringVacuumGripper::setActVerticalDown,
			"vacuumActRotRight", MonitoringVacuumGripper::setActRotRight,
			"vacuumActRotLeft", MonitoringVacuumGripper::setActRotLeft,
			"vacuumActArmOut", MonitoringVacuumGripper::setActArmOut,
			"vacuumActArmIn", MonitoringVacuumGripper::setActArmIn,
			"vacuumActCompressorOn", MonitoringVacuumGripper::setCompressorOn,
			"vacuumActValve", MonitoringVacuumGripper::setValve);

	private static final Map<String, BiConsumer<MonitoringMultiProcessing, Boolean>> MULTI_PROCESSING = Map.of(
			"multiProcessingActOvenInward", MonitoringMultiProcessing::setActOvenInward,
			"multiProcessingSensOven", MonitoringMultiProcessing::setSensOven,
			"multiProcessingOvenLight", MonitoringMultiProcessing::setOvenLight,
			"multiProcessingActGripperToOven", MonitoringMultiProcessing::setActGripperToOven,
			"multiProcessingSensTurntablePosVacuum", MonitoringMultiProcessing::setSensTurntablePosVacuum,
			"multiProcessingActRotClockwise", MonitoringMultiProcessing::setActRotClockwise,
			"multiProcessingSensTurntablePosSaw", MonitoringMultiProcessing::setSensTurntablePosSaw,
			"multiProcessingActSaw", MonitoringMultiProcessing::setActSaw,
			"multiProcessingActConveyorForward", MonitoringMultiProcessing::setConveyorForward,
			"multiProcessingCompressor", MonitoringMultiProcessing::setCompressor);

	private static final Map<String, BiConsumer<MonitoringHighBay, Boolean>> HIGH_BAY = Map.of(
			"highbayActDown", MonitoringHighBay::setActDown,
			"highbayActUp", MonitoringHighBay::setActUp,
			"highbayActCantileverForward", MonitoringHighBay::setActCantileverForward,
			"highbayActCantileverBackward", MonitoringHighBay::setActCantileverBackward);

	private SignalRules() {
	}

	/** Applies a signal with a non-null value; unlisted signals change nothing. */
	public static void apply(MonitoringMachine machine, String signal, JsonNode value) {
		switch (signal) {
			case "isExecuting" -> applyIsExecuting(machine, bool(value, signal));
			case "machine_feedback" -> applyMachineFeedback(machine, value);
			default -> applyTypeSignal(machine, signal, value);
		}
	}

	/** An unreadable isExecuting message (I-3): the machine goes to ERROR, nothing else changes. */
	public static void applyInvalidIsExecuting(MonitoringMachine machine) {
		machine.setState(MachineState.ERROR);
	}

	private static void applyIsExecuting(MonitoringMachine machine, boolean running) {
		machine.setState(running ? MachineState.RUNNING : MachineState.STOPPED);
		if (machine instanceof MonitoringSortingLine s) {
			if (!running) {
				s.setConveyorRunning(false);
			}
		} else if (machine instanceof MonitoringConveyorBelt c) {
			if (!running) {
				c.setConveyorRunning(false);
			}
		} else if (machine instanceof MonitoringMultiProcessing m) {
			m.setConveyorRunning(running);
		}
	}

	private static void applyMachineFeedback(MonitoringMachine machine, JsonNode value) {
		if (!value.isTextual()) {
			throw new InvalidValueException("machine_feedback value must be a string");
		}
		JsonNode feedback;
		try {
			feedback = MAPPER.readTree(value.asText());
		} catch (Exception e) {
			throw new InvalidValueException("machine_feedback value is not JSON");
		}
		if (feedback == null || !feedback.isObject()) {
			throw new InvalidValueException("machine_feedback value is not a JSON object");
		}
		JsonNode status = feedback.get("status");
		if (status == null || !status.isTextual()) {
			return;
		}
		MachineState state;
		try {
			state = MachineState.valueOf(status.asText());
		} catch (IllegalArgumentException e) {
			return; // does not name a state exactly
		}
		if (state == MachineState.UNINITIALIZED_ACTIVE || state == MachineState.INITIALIZED_ACTIVE) {
			return; // ignored as state changes (I-4)
		}
		machine.setState(state);
	}

	private static void applyTypeSignal(MonitoringMachine machine, String signal, JsonNode value) {
		if (machine instanceof MonitoringSortingLine s) {
			var setter = SORTING_LINE.get(signal);
			if (setter != null) {
				setter.accept(s, bool(value, signal));
			}
		} else if (machine instanceof MonitoringVacuumGripper g) {
			applyGripper(g, signal, value);
		} else if (machine instanceof MonitoringConveyorBelt c) {
			if (signal.equals("conveyorActForward")) {
				c.updateForwardSignal(bool(value, signal));
			} else if (signal.equals("conveyorActBackward")) {
				c.updateBackwardSignal(bool(value, signal));
			}
		} else if (machine instanceof MonitoringMultiProcessing m) {
			var setter = MULTI_PROCESSING.get(signal);
			if (setter != null) {
				setter.accept(m, bool(value, signal));
			}
		} else if (machine instanceof MonitoringHighBay h) {
			var setter = HIGH_BAY.get(signal);
			if (setter != null) {
				setter.accept(h, bool(value, signal));
			}
		}
	}

	private static void applyGripper(MonitoringVacuumGripper g, String signal, JsonNode value) {
		var setter = GRIPPER_BOOLEANS.get(signal);
		if (setter != null) {
			setter.accept(g, bool(value, signal));
			return;
		}
		switch (signal) {
			case "vacuumSensRotEncoderCounter" -> g.setRotation(rotation(counter(value, signal)));
			case "vacuumSensVerticalEncoderCounter" -> g.setHeight(millimetres(counter(value, signal)));
			case "vacuumSensArmEncoderCounter" -> g.setForward(millimetres(counter(value, signal)));
			default -> {
				// not listed: no attribute changes
			}
		}
	}

	/** (c / 61.2 * 360) mod 360, kept in [0, 360) also for negative counts. */
	static double rotation(long count) {
		double degrees = (count / 61.2 * 360) % 360;
		if (degrees < 0) {
			degrees += 360;
		}
		return degrees >= 360 ? 0 : degrees;
	}

	/** round(c * 5 / 75) */
	static int millimetres(long count) {
		return (int) Math.round(count * 5 / 75.0);
	}

	private static boolean bool(JsonNode value, String signal) {
		if (!value.isBoolean()) {
			throw new InvalidValueException(signal + " needs a boolean value");
		}
		return value.asBoolean();
	}

	private static long counter(JsonNode value, String signal) {
		if (!value.isIntegralNumber() || !value.canConvertToLong()) {
			throw new InvalidValueException(signal + " needs an integer value");
		}
		return value.asLong();
	}
}
