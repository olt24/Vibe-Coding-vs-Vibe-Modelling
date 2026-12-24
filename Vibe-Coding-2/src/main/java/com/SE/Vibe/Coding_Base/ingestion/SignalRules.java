package com.SE.Vibe.Coding_Base.ingestion;

import java.util.EnumMap;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.ingestion.SignalRule.UnusableValueException;
import com.SE.Vibe.Coding_Base.ingestion.SignalRule.ValueType;
import com.SE.Vibe.Coding_Base.twin.GripperPosition;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.SE.Vibe.Coding_Base.twin.SortingBranch;
import com.SE.Vibe.Coding_Base.twin.TwinDraft;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import com.fasterxml.jackson.databind.JsonNode;

/** SRS Table 3.1: for each machine, the signals that change its twin. */
final class SignalRules {

	private static final Pattern COLOR = Pattern.compile("<Color\\.(RED|BLUE|WHITE):");

	/** Encoder counts of one full turn of a vacuum gripper. */
	private static final double COUNTS_PER_TURN = 61.2;

	/** Up to this magnitude every whole number is exact as a double. */
	private static final double MAX_EXACT_WHOLE = 0x1p53;

	private final Map<Machine, Map<String, SignalRule>> rules = new EnumMap<>(Machine.class);

	SignalRules() {
		for (Machine machine : Machine.values()) {
			Map<String, SignalRule> signals = new HashMap<>();
			signals.put("isExecuting", state());
			switch (machine.type()) {
				case SORTING_LINE -> addSortingLine(signals);
				case VACUUM_GRIPPER -> addVacuumGripper(signals);
				case CONVEYOR_BELT -> addConveyorBelt(signals);
				case MULTI_PROCESSING -> addMultiProcessing(signals);
				case HIGH_BAY -> addHighBay(signals);
			}
			rules.put(machine, Map.copyOf(signals));
		}
	}

	Optional<SignalRule> find(Machine machine, String signal) {
		return Optional.ofNullable(rules.get(machine).get(signal));
	}

	private static SignalRule state() {
		return new SignalRule(ValueType.BOOLEAN, (twin, value) -> setState(twin, value.booleanValue()));
	}

	private static void setState(TwinDraft twin, boolean executing) {
		twin.setState(executing ? TwinState.RUNNING : TwinState.IDLE);
	}

	private static void addSortingLine(Map<String, SignalRule> signals) {
		signals.put("sortingLineActMotorConveyor", flag("conveyorRunning"));
		signals.put("command", new SignalRule(ValueType.STRING, (twin, value) -> {
			// A command that names no colour changes nothing; it is not an error.
			Matcher color = COLOR.matcher(value.textValue());
			if (color.find()) {
				twin.set("colorPresent", PackageColor.valueOf(color.group(1)));
			}
		}));
		signals.put("sortingLineActRedEjector", ejector());
		signals.put("sortingLineActBlueEjector", ejector());
		signals.put("sortingLineActWhiteEjector", ejector());
	}

	/** The branch follows the colour present, whichever ejector fired. */
	private static SignalRule ejector() {
		return new SignalRule(ValueType.BOOLEAN, (twin, value) -> {
			Object color = twin.get("colorPresent");
			if (value.booleanValue() && color != null) {
				twin.set("ejectedToBranch", switch ((PackageColor) color) {
					case BLUE -> SortingBranch.LEFT;
					case RED -> SortingBranch.MIDDLE;
					case WHITE -> SortingBranch.RIGHT;
				});
			}
		});
	}

	private static void addVacuumGripper(Map<String, SignalRule> signals) {
		signals.put("vacuumSensRotEncoderCounter", new SignalRule(ValueType.NUMBER,
				(twin, value) -> twin.set("rotation", degrees(value.doubleValue()))));
		signals.put("vacuumSensVerticalEncoderCounter", millimetres("height"));
		signals.put("vacuumSensArmEncoderCounter", millimetres("forward"));
	}

	/** (c / 61.2 * 360) mod 360, in [0, 360). */
	private static double degrees(double count) {
		double degrees = (count / COUNTS_PER_TURN * 360) % 360;
		if (!Double.isFinite(degrees)) {
			throw new UnusableValueException();
		}
		if (degrees < 0) {
			degrees += 360;
		}
		// Adding a tiny negative remainder to 360 can round to 360 itself. Adding 0.0 turns -0.0 into 0.0.
		return degrees >= 360 ? 0.0 : degrees + 0.0;
	}

	/** round(c * 5 / 75) in millimetres. */
	private static SignalRule millimetres(String attribute) {
		return new SignalRule(ValueType.NUMBER, (twin, value) -> {
			double millimetres = value.doubleValue() * 5 / 75;
			// Rounding would silently cap a value beyond the range of a long.
			if (!(Math.abs(millimetres) < Long.MAX_VALUE)) {
				throw new UnusableValueException();
			}
			twin.set(attribute, Math.round(millimetres));
		});
	}

	private static void addConveyorBelt(Map<String, SignalRule> signals) {
		signals.put("isExecuting", new SignalRule(ValueType.BOOLEAN, (twin, value) -> {
			setState(twin, value.booleanValue());
			twin.set("conveyorRunning", value.booleanValue());
		}));
		signals.put("conveyorActForward", flag("forward"));
	}

	private static void addMultiProcessing(Map<String, SignalRule> signals) {
		signals.put("multiProcessingSensVacuumGripperAtOven", gripperAt(GripperPosition.OVEN));
		signals.put("multiProcessingSensVacuumGripperAtTurntable", gripperAt(GripperPosition.TURNTABLE));
		signals.put("multiProcessingActGripperToOven", gripperAt(GripperPosition.MOVING));
		signals.put("multiProcessingActGripperToTurntable", gripperAt(GripperPosition.MOVING));
		signals.put("multiProcessingSensTurntablePosVacuum", flag("turntablePosVacuum"));
		signals.put("multiProcessingSensTurntablePosBelt", flag("turntablePosBelt"));
		signals.put("multiProcessingSensTurntablePosSaw", flag("turntablePosSaw"));
		signals.put("multiProcessingSensOven", flag("sensOven"));
		signals.put("multiProcessingOvenLight", flag("ovenLight"));
		signals.put("multiProcessingCompressor", flag("compressorOn"));
	}

	/** Only true moves the gripper; false says nothing about where it is. */
	private static SignalRule gripperAt(GripperPosition position) {
		return new SignalRule(ValueType.BOOLEAN, (twin, value) -> {
			if (value.booleanValue()) {
				twin.set("gripperPosition", position);
			}
		});
	}

	private static void addHighBay(Map<String, SignalRule> signals) {
		signals.put("highbayActCantileverForward", flag("cantileverForward"));
		signals.put("highbayActCantileverBackward", flag("cantileverBackward"));
		signals.put("highbayActUp", flag("cantileverUp"));
		signals.put("highbayActDown", flag("cantileverDown"));
		signals.put("highbayActConveyorForward", flag("conveyorForward"));
		signals.put("highbayActConveyorBackward", flag("conveyorBackward"));
		signals.put("highbaySensHorizontalEncoderCounter", count("horizontal"));
		signals.put("highbaySensVerticalEncoderCounter", count("height"));
	}

	/** A boolean attribute that takes the value as received. */
	private static SignalRule flag(String attribute) {
		return new SignalRule(ValueType.BOOLEAN, (twin, value) -> twin.set(attribute, value.booleanValue()));
	}

	/** A raw encoder count, held in one form so that equal counts compare equal. */
	private static SignalRule count(String attribute) {
		return new SignalRule(ValueType.NUMBER, (twin, value) -> twin.set(attribute, rawCount(value)));
	}

	private static Number rawCount(JsonNode value) {
		if (value.isIntegralNumber() && value.canConvertToLong()) {
			return value.longValue();
		}
		double number = value.doubleValue();
		if (!Double.isFinite(number)) {
			throw new UnusableValueException();
		}
		if (number == Math.rint(number) && Math.abs(number) <= MAX_EXACT_WHOLE) {
			return (long) number;
		}
		return number;
	}
}
