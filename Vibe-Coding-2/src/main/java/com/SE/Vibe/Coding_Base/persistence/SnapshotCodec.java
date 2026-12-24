package com.SE.Vibe.Coding_Base.persistence;

import java.util.LinkedHashMap;
import java.util.Map;

import com.SE.Vibe.Coding_Base.twin.GripperPosition;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineType;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.SE.Vibe.Coding_Base.twin.SortingBranch;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

/**
 * Turns the attributes of a twin into JSON text and back. JSON does not say
 * whether {@code "RED"} is a colour or in which form a number is held, but twins
 * compare equal only if each value comes back in the form the message rules use.
 */
final class SnapshotCodec {

	/** Up to this magnitude every whole number is exact as a double. */
	private static final double MAX_EXACT_WHOLE = 0x1p53;

	private static final Map<String, Class<? extends Enum<?>>> ENUMERATIONS = Map.of(
			"colorPresent", PackageColor.class,
			"ejectedToBranch", SortingBranch.class,
			"gripperPosition", GripperPosition.class);

	private final ObjectMapper json = new ObjectMapper();

	String encode(Map<String, Object> attributes) {
		try {
			return json.writeValueAsString(attributes);
		} catch (JsonProcessingException failure) {
			throw new IllegalStateException("Twin attributes cannot be written as JSON", failure);
		}
	}

	/**
	 * An attribute the text does not name keeps its initial value; a name that is
	 * no attribute of the machine is ignored.
	 *
	 * @return all attributes of the machine in the order of SRS Table 3.1
	 * @throws IllegalArgumentException if the text is no JSON object or a value
	 *                                  does not fit its attribute
	 */
	Map<String, Object> decode(Machine machine, String text) {
		JsonNode object = parse(text);
		Map<String, Object> attributes = new LinkedHashMap<>(machine.initialAttributes());
		for (Map.Entry<String, Object> attribute : attributes.entrySet()) {
			JsonNode stored = object.get(attribute.getKey());
			if (stored != null) {
				attribute.setValue(value(machine, attribute.getKey(), attribute.getValue(), stored));
			}
		}
		return attributes;
	}

	private JsonNode parse(String text) {
		try {
			JsonNode object = json.readTree(text);
			if (object == null || !object.isObject()) {
				throw new IllegalArgumentException("The attributes are not a JSON object");
			}
			return object;
		} catch (JsonProcessingException failure) {
			throw new IllegalArgumentException("The attributes are not JSON", failure);
		}
	}

	private static Object value(Machine machine, String name, Object initial, JsonNode stored) {
		Class<? extends Enum<?>> enumeration = ENUMERATIONS.get(name);
		if (enumeration != null) {
			if (stored.isNull()) {
				return null;
			}
			for (Enum<?> constant : enumeration.getEnumConstants()) {
				if (stored.isTextual() && constant.name().equals(stored.textValue())) {
					return constant;
				}
			}
		} else if (initial instanceof Boolean && stored.isBoolean()) {
			return stored.booleanValue();
		} else if (initial instanceof Double && stored.isNumber()) {
			return stored.doubleValue();
		} else if (initial instanceof Long && stored.isNumber()) {
			Number number = number(stored);
			// Only the raw counts of the high-bay warehouse can have a fraction.
			if (number instanceof Long || machine.type() == MachineType.HIGH_BAY) {
				return number;
			}
		}
		throw new IllegalArgumentException("The value of " + name + " does not fit the attribute");
	}

	/** A Long for a whole number that is exact, else a Double, like the message rules. */
	private static Number number(JsonNode stored) {
		if (stored.isIntegralNumber() && stored.canConvertToLong()) {
			return stored.longValue();
		}
		double number = stored.doubleValue();
		if (number == Math.rint(number) && Math.abs(number) <= MAX_EXACT_WHOLE) {
			return (long) number;
		}
		return number;
	}
}
