package com.SE.Vibe.Coding_Base.ingestion;

import java.util.EnumMap;
import java.util.HashMap;
import java.util.Map;
import java.util.function.BiConsumer;

import com.SE.Vibe.Coding_Base.twin.EjectBranch;
import com.SE.Vibe.Coding_Base.twin.GripperPosition;
import com.SE.Vibe.Coding_Base.twin.MachineType;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import com.fasterxml.jackson.databind.JsonNode;

/** SRS Table 3.1: for each machine type, the signals it listens to and what each one changes. */
final class SignalRules {

	/** The JSON type a signal's {@code value} must have. */
	enum ValueType {
		BOOLEAN, NUMBER, STRING;

		boolean accepts(JsonNode value) {
			return switch (this) {
				case BOOLEAN -> value.isBoolean();
				// A number too large for a double reads as infinity and would end up as invalid JSON.
				case NUMBER -> value.isNumber() && Double.isFinite(value.doubleValue());
				case STRING -> value.isTextual();
			};
		}
	}

	/** One signal: the expected value type and its effect on the twin. */
	record Rule(ValueType valueType, BiConsumer<TwinDraft, JsonNode> effect) {
	}

	/** 61.2 encoder counts are one turn, so 612 counts are exactly ten turns, or 3600 degrees. */
	private static final double COUNTS_PER_TEN_TURNS = 612;

	private final Map<MachineType, Map<String, Rule>> rules = new EnumMap<>(MachineType.class);

	SignalRules() {
		for (MachineType type : MachineType.values()) {
			rules.put(type, new HashMap<>());
			onBoolean(type, "isExecuting",
					(twin, on) -> twin.setState(on ? TwinState.RUNNING : TwinState.IDLE));
		}
		sortingLine();
		vacuumGripper();
		conveyorBelt();
		multiProcessing();
		highBay();
	}

	/** The rule for a signal of this machine type, or null if Table 3.1 does not list it. */
	Rule find(MachineType type, String signal) {
		return rules.get(type).get(signal);
	}

	private void sortingLine() {
		MachineType type = MachineType.SORTING_LINE;
		flag(type, "sortingLineActMotorConveyor", "conveyorRunning");
		add(type, "command", ValueType.STRING, (twin, value) -> {
			String command = value.textValue();
			for (PackageColor color : PackageColor.values()) {
				if (command.contains("<Color." + color.name() + ":")) {
					twin.set("colorPresent", color);
					return;
				}
			}
		});
		// The branch follows the detected colour, not the ejector that fired.
		for (String ejector : new String[] { "sortingLineActRedEjector", "sortingLineActBlueEjector",
				"sortingLineActWhiteEjector" }) {
			onBoolean(type, ejector, (twin, on) -> {
				if (on && twin.get("colorPresent") instanceof PackageColor color) {
					twin.set("ejectedToBranch", branchFor(color));
				}
			});
		}
	}

	private static EjectBranch branchFor(PackageColor color) {
		return switch (color) {
			case BLUE -> EjectBranch.LEFT;
			case RED -> EjectBranch.MIDDLE;
			case WHITE -> EjectBranch.RIGHT;
		};
	}

	private void vacuumGripper() {
		MachineType type = MachineType.VACUUM_GRIPPER;
		onNumber(type, "vacuumSensRotEncoderCounter",
				(twin, count) -> twin.set("rotation", rotationDegrees(count.doubleValue())));
		onNumber(type, "vacuumSensVerticalEncoderCounter",
				(twin, count) -> twin.set("height", millimetres(count.doubleValue())));
		onNumber(type, "vacuumSensArmEncoderCounter",
				(twin, count) -> twin.set("forward", millimetres(count.doubleValue())));
	}

	/**
	 * (count / 61.2 * 360) mod 360, in [0, 360). Reducing by whole turns before dividing keeps whole
	 * turns exactly 0; dividing by the inexact 61.2 first can give 359.999...
	 */
	static double rotationDegrees(double count) {
		double degrees = ((count % COUNTS_PER_TEN_TURNS) * 3600 % (360 * COUNTS_PER_TEN_TURNS))
				/ COUNTS_PER_TEN_TURNS;
		if (degrees < 0) {
			degrees += 360;
		}
		// A tiny negative value can round up to 360; adding 0.0 turns -0.0 into 0.0.
		return degrees >= 360 ? 0.0 : degrees + 0.0;
	}

	static long millimetres(double count) {
		return Math.round(count * 5 / 75);
	}

	private void conveyorBelt() {
		MachineType type = MachineType.CONVEYOR_BELT;
		flag(type, "conveyorActForward", "forward");
		// Replaces the common rule: for the belt, isExecuting also tells whether the conveyor runs.
		onBoolean(type, "isExecuting", (twin, on) -> {
			twin.setState(on ? TwinState.RUNNING : TwinState.IDLE);
			twin.set("conveyorRunning", on);
		});
	}

	private void multiProcessing() {
		MachineType type = MachineType.MULTI_PROCESSING;
		flag(type, "multiProcessingSensTurntablePosVacuum", "turntablePosVacuum");
		flag(type, "multiProcessingSensTurntablePosBelt", "turntablePosBelt");
		flag(type, "multiProcessingSensTurntablePosSaw", "turntablePosSaw");
		flag(type, "multiProcessingSensOven", "sensOven");
		flag(type, "multiProcessingOvenLight", "ovenLight");
		flag(type, "multiProcessingCompressor", "compressorOn");
		gripper("multiProcessingSensVacuumGripperAtOven", GripperPosition.OVEN);
		gripper("multiProcessingSensVacuumGripperAtTurntable", GripperPosition.TURNTABLE);
		gripper("multiProcessingActGripperToOven", GripperPosition.MOVING);
		gripper("multiProcessingActGripperToTurntable", GripperPosition.MOVING);
	}

	/** The gripper position changes only when the signal turns true. */
	private void gripper(String signal, GripperPosition position) {
		onBoolean(MachineType.MULTI_PROCESSING, signal, (twin, on) -> {
			if (on) {
				twin.set("gripperPosition", position);
			}
		});
	}

	private void highBay() {
		MachineType type = MachineType.HIGH_BAY;
		flag(type, "highbayActCantileverForward", "cantileverForward");
		flag(type, "highbayActCantileverBackward", "cantileverBackward");
		flag(type, "highbayActUp", "cantileverUp");
		flag(type, "highbayActDown", "cantileverDown");
		flag(type, "highbayActConveyorForward", "conveyorForward");
		flag(type, "highbayActConveyorBackward", "conveyorBackward");
		onNumber(type, "highbaySensHorizontalEncoderCounter",
				(twin, count) -> twin.set("horizontal", rawCount(count)));
		onNumber(type, "highbaySensVerticalEncoderCounter",
				(twin, count) -> twin.set("height", rawCount(count)));
	}

	/** A whole number becomes a Long, so that 5 and 5.0 are the same value; others stay as they are. */
	private static Number rawCount(JsonNode count) {
		if (count.isIntegralNumber() && count.canConvertToLong()) {
			return count.longValue();
		}
		double value = count.doubleValue();
		if (value == Math.rint(value) && Math.abs(value) < Long.MAX_VALUE) {
			return (long) value;
		}
		return value;
	}

	/** A boolean attribute that takes the signal's value as received. */
	private void flag(MachineType type, String signal, String attribute) {
		onBoolean(type, signal, (twin, on) -> twin.set(attribute, on));
	}

	private void onBoolean(MachineType type, String signal, BiConsumer<TwinDraft, Boolean> effect) {
		add(type, signal, ValueType.BOOLEAN, (twin, value) -> effect.accept(twin, value.booleanValue()));
	}

	private void onNumber(MachineType type, String signal, BiConsumer<TwinDraft, JsonNode> effect) {
		add(type, signal, ValueType.NUMBER, effect);
	}

	private void add(MachineType type, String signal, ValueType valueType, BiConsumer<TwinDraft, JsonNode> effect) {
		rules.get(type).put(signal, new Rule(valueType, effect));
	}
}
