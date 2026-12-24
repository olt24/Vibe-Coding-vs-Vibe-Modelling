package com.SE.Vibe.Coding_Base.twin;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * The five machine types, each with the attributes of SRS Table 3.1 under their exact names and with
 * their initial values. An attribute value is a {@code Boolean}, {@code Long}, {@code Double}, an enum
 * constant, or null for an unset enumeration.
 */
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
			"turntablePosVacuum", false,
			"turntablePosBelt", false,
			"turntablePosSaw", false,
			"sensOven", false,
			"ovenLight", false,
			"compressorOn", false,
			"gripperPosition", null)),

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

	/** The attributes in the order of Table 3.1, with their initial values. Unmodifiable. */
	public Map<String, Object> initialAttributes() {
		return initialAttributes;
	}

	/**
	 * The enumeration of an attribute whose values are enum constants, or null for any other attribute.
	 * Needed where values are read back from text, as an unset enumeration's initial null names no type.
	 */
	public static Class<? extends Enum<?>> enumerationOf(String attribute) {
		return switch (attribute) {
			case "colorPresent" -> PackageColor.class;
			case "ejectedToBranch" -> EjectBranch.class;
			case "gripperPosition" -> GripperPosition.class;
			default -> null;
		};
	}

	// Map.of rejects null values and does not keep an order.
	private static Map<String, Object> attributes(Object... namesAndValues) {
		Map<String, Object> map = new LinkedHashMap<>();
		for (int i = 0; i < namesAndValues.length; i += 2) {
			map.put((String) namesAndValues[i], namesAndValues[i + 1]);
		}
		return Collections.unmodifiableMap(map);
	}
}
