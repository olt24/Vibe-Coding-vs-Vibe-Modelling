package com.SE.Vibe.Coding_Base.twin;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

/** The five machine types with the attributes and initial values of SRS Table 3.1. */
public enum MachineType {

	SORTING_LINE(attributes(
			"conveyorRunning", false,
			"colorPresent", null,
			"ejectedToBranch", null)),

	VACUUM_GRIPPER(attributes(
			"rotation", 0.0,
			"height", 0L,
			"forward", 0L)),

	CONVEYOR_BELT(attributes(
			"forward", false,
			"conveyorRunning", false)),

	MULTI_PROCESSING(attributes(
			"gripperPosition", null,
			"turntablePosVacuum", false,
			"turntablePosBelt", false,
			"turntablePosSaw", false,
			"sensOven", false,
			"ovenLight", false,
			"compressorOn", false)),

	HIGH_BAY(attributes(
			"cantileverForward", false,
			"cantileverBackward", false,
			"cantileverUp", false,
			"cantileverDown", false,
			"conveyorForward", false,
			"conveyorBackward", false,
			"horizontal", 0L,
			"height", 0L));

	private final Map<String, Object> initialAttributes;

	MachineType(Map<String, Object> initialAttributes) {
		this.initialAttributes = initialAttributes;
	}

	/** Attribute names in display order with their initial values; unset enumerations are null. */
	public Map<String, Object> initialAttributes() {
		return initialAttributes;
	}

	/**
	 * The class of an attribute's values: {@code Boolean}, {@code Long}, {@code Double}, an enum class,
	 * or {@code Number} for the raw counts of the high bay, which are a {@code Long} if whole and fitting
	 * and a {@code Double} otherwise. Needed where the initial value does not tell, as for an unset
	 * enumeration.
	 */
	public Class<?> valueType(String attribute) {
		if (!initialAttributes.containsKey(attribute)) {
			throw new IllegalArgumentException(this + " has no attribute " + attribute);
		}
		return switch (attribute) {
			case "colorPresent" -> ColorPresent.class;
			case "ejectedToBranch" -> Branch.class;
			case "gripperPosition" -> GripperPosition.class;
			case "horizontal" -> Number.class;
			// "height" is a raw count on the high bay but millimetres on a gripper.
			case "height" -> this == HIGH_BAY ? Number.class : Long.class;
			default -> initialAttributes.get(attribute).getClass();
		};
	}

	private static Map<String, Object> attributes(Object... namesAndValues) {
		Map<String, Object> attributes = new LinkedHashMap<>();
		for (int i = 0; i < namesAndValues.length; i += 2) {
			attributes.put((String) namesAndValues[i], namesAndValues[i + 1]);
		}
		return Collections.unmodifiableMap(attributes);
	}
}
