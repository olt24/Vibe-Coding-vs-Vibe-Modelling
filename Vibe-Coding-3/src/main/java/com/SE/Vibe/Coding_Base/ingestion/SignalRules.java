package com.SE.Vibe.Coding_Base.ingestion;

import java.util.EnumMap;
import java.util.HashMap;
import java.util.Map;
import java.util.function.BiFunction;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.twin.Branch;
import com.SE.Vibe.Coding_Base.twin.ColorPresent;
import com.SE.Vibe.Coding_Base.twin.GripperPosition;
import com.SE.Vibe.Coding_Base.twin.MachineState;
import com.SE.Vibe.Coding_Base.twin.MachineType;
import com.SE.Vibe.Coding_Base.twin.Twin;

/**
 * SRS Table 3.1: which signals each machine type has, the value type of each, and how it changes the
 * twin. A signal that is not listed for a type is ignored.
 */
final class SignalRules {

	/** The value type a signal needs; the rule receives it as the matching Java class. */
	enum ValueKind {
		BOOLEAN(Boolean.class), NUMBER(Double.class), STRING(String.class);

		private final Class<?> javaType;

		ValueKind(Class<?> javaType) {
			this.javaType = javaType;
		}

		boolean accepts(Object value) {
			// A number such as 1e400 arrives as infinity and counts as a wrong type.
			return javaType.isInstance(value) && !(value instanceof Double number && !Double.isFinite(number));
		}
	}

	/** @param apply returns the twin with the new value; the same values if the message changes nothing */
	record Rule(ValueKind kind, BiFunction<Twin, Object, Twin> apply) {
	}

	private static final Pattern COLOR_TAG = Pattern.compile("<Color\\.(RED|BLUE|WHITE):");

	private static final Map<MachineType, Map<String, Rule>> RULES = build();

	private SignalRules() {
	}

	/** The rule for a signal of a machine type, or null if Table 3.1 does not list it. */
	static Rule find(MachineType type, String signal) {
		return RULES.get(type).get(signal);
	}

	private static Map<MachineType, Map<String, Rule>> build() {
		Map<MachineType, Map<String, Rule>> rules = new EnumMap<>(MachineType.class);
		for (MachineType type : MachineType.values()) {
			Map<String, Rule> ofType = new HashMap<>();
			ofType.put("isExecuting", booleanRule((twin, on) -> twin.withState(
					on ? MachineState.RUNNING : MachineState.IDLE)));
			rules.put(type, ofType);
		}
		sortingLine(rules.get(MachineType.SORTING_LINE));
		vacuumGripper(rules.get(MachineType.VACUUM_GRIPPER));
		conveyorBelt(rules.get(MachineType.CONVEYOR_BELT));
		multiProcessing(rules.get(MachineType.MULTI_PROCESSING));
		highBay(rules.get(MachineType.HIGH_BAY));
		return rules;
	}

	private static void sortingLine(Map<String, Rule> rules) {
		rules.put("sortingLineActMotorConveyor", booleanAttribute("conveyorRunning"));
		rules.put("command", new Rule(ValueKind.STRING, (twin, value) -> {
			Matcher color = COLOR_TAG.matcher((String) value);
			return color.find() ? twin.withAttribute("colorPresent", ColorPresent.valueOf(color.group(1))) : twin;
		}));
		// The branch follows the colour, whichever of the three ejectors fired.
		Rule ejector = booleanRule((twin, on) -> {
			ColorPresent color = (ColorPresent) twin.attribute("colorPresent");
			return on && color != null ? twin.withAttribute("ejectedToBranch", branchFor(color)) : twin;
		});
		rules.put("sortingLineActRedEjector", ejector);
		rules.put("sortingLineActBlueEjector", ejector);
		rules.put("sortingLineActWhiteEjector", ejector);
	}

	private static Branch branchFor(ColorPresent color) {
		return switch (color) {
			case BLUE -> Branch.LEFT;
			case RED -> Branch.MIDDLE;
			case WHITE -> Branch.RIGHT;
		};
	}

	private static void vacuumGripper(Map<String, Rule> rules) {
		rules.put("vacuumSensRotEncoderCounter",
				numberRule((twin, count) -> twin.withAttribute("rotation", degrees(count))));
		rules.put("vacuumSensVerticalEncoderCounter",
				numberRule((twin, count) -> twin.withAttribute("height", millimetres(count))));
		rules.put("vacuumSensArmEncoderCounter",
				numberRule((twin, count) -> twin.withAttribute("forward", millimetres(count))));
	}

	/** {@code (count / 61.2 * 360) mod 360} in [0, 360), unrounded. */
	private static double degrees(double count) {
		double turned = count / 61.2 * 360;
		if (!Double.isFinite(turned)) {
			// Only for absurdly large counts: drop whole turns first so that nothing overflows.
			turned = (count % 61.2) / 61.2 * 360;
		}
		double degrees = turned % 360;
		if (degrees < 0) {
			degrees += 360;
		}
		// A tiny negative remainder can round up to 360; adding 0.0 turns -0.0 into 0.0.
		return degrees >= 360 ? 0.0 : degrees + 0.0;
	}

	private static long millimetres(double count) {
		return Math.round(count * 5 / 75);
	}

	private static void conveyorBelt(Map<String, Rule> rules) {
		rules.put("conveyorActForward", booleanAttribute("forward"));
		// For the belt, executing also means that the conveyor runs.
		rules.put("isExecuting", booleanRule((twin, on) -> twin
				.withState(on ? MachineState.RUNNING : MachineState.IDLE)
				.withAttribute("conveyorRunning", on)));
	}

	private static void multiProcessing(Map<String, Rule> rules) {
		rules.put("multiProcessingSensVacuumGripperAtOven", gripperPosition(GripperPosition.OVEN));
		rules.put("multiProcessingSensVacuumGripperAtTurntable", gripperPosition(GripperPosition.TURNTABLE));
		rules.put("multiProcessingActGripperToOven", gripperPosition(GripperPosition.MOVING));
		rules.put("multiProcessingActGripperToTurntable", gripperPosition(GripperPosition.MOVING));
		rules.put("multiProcessingSensTurntablePosVacuum", booleanAttribute("turntablePosVacuum"));
		rules.put("multiProcessingSensTurntablePosBelt", booleanAttribute("turntablePosBelt"));
		rules.put("multiProcessingSensTurntablePosSaw", booleanAttribute("turntablePosSaw"));
		rules.put("multiProcessingSensOven", booleanAttribute("sensOven"));
		rules.put("multiProcessingOvenLight", booleanAttribute("ovenLight"));
		rules.put("multiProcessingCompressor", booleanAttribute("compressorOn"));
	}

	/** The position changes only when the signal becomes true. */
	private static Rule gripperPosition(GripperPosition position) {
		return booleanRule((twin, on) -> on ? twin.withAttribute("gripperPosition", position) : twin);
	}

	private static void highBay(Map<String, Rule> rules) {
		rules.put("highbayActCantileverForward", booleanAttribute("cantileverForward"));
		rules.put("highbayActCantileverBackward", booleanAttribute("cantileverBackward"));
		rules.put("highbayActUp", booleanAttribute("cantileverUp"));
		rules.put("highbayActDown", booleanAttribute("cantileverDown"));
		rules.put("highbayActConveyorForward", booleanAttribute("conveyorForward"));
		rules.put("highbayActConveyorBackward", booleanAttribute("conveyorBackward"));
		rules.put("highbaySensHorizontalEncoderCounter",
				numberRule((twin, count) -> twin.withAttribute("horizontal", rawCount(count))));
		rules.put("highbaySensVerticalEncoderCounter",
				numberRule((twin, count) -> twin.withAttribute("height", rawCount(count))));
	}

	/** The count as received: a {@code Long} if it is a whole number that fits, else a {@code Double}. */
	private static Object rawCount(double count) {
		if (count == Math.rint(count) && count >= Long.MIN_VALUE && count < Long.MAX_VALUE) {
			return (long) count;
		}
		return count;
	}

	private static Rule booleanAttribute(String attribute) {
		return booleanRule((twin, on) -> twin.withAttribute(attribute, on));
	}

	private static Rule booleanRule(BiFunction<Twin, Boolean, Twin> apply) {
		return new Rule(ValueKind.BOOLEAN, (twin, value) -> apply.apply(twin, (Boolean) value));
	}

	private static Rule numberRule(BiFunction<Twin, Double, Twin> apply) {
		return new Rule(ValueKind.NUMBER, (twin, value) -> apply.apply(twin, (Double) value));
	}
}
