package com.SE.Vibe.Coding_Base.twin;

import java.time.Instant;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Objects;

/**
 * The values of one twin at one moment. Immutable, so any thread may keep and read it; a change
 * produces a new value.
 *
 * @param timestamp arrival time of the last applied message; null before the first one
 * @param attributes the attributes of the machine's type; values are {@code Boolean}, {@code Long},
 * {@code Double}, an enum or null
 */
public record Twin(Machine machine, MachineState state, Instant timestamp, Map<String, Object> attributes) {

	public Twin {
		Objects.requireNonNull(machine);
		Objects.requireNonNull(state);
		attributes = Collections.unmodifiableMap(new LinkedHashMap<>(attributes));
	}

	public static Twin initial(Machine machine) {
		return new Twin(machine, MachineState.IDLE, null, machine.type().initialAttributes());
	}

	public Object attribute(String name) {
		requireAttribute(name);
		return attributes.get(name);
	}

	public Twin withAttribute(String name, Object value) {
		requireAttribute(name);
		Map<String, Object> changed = new LinkedHashMap<>(attributes);
		changed.put(name, value);
		return new Twin(machine, state, timestamp, changed);
	}

	public Twin withState(MachineState newState) {
		return new Twin(machine, newState, timestamp, attributes);
	}

	public Twin withTimestamp(Instant newTimestamp) {
		return new Twin(machine, state, newTimestamp, attributes);
	}

	/** Whether state and all attributes are equal; the timestamp is not compared. */
	public boolean hasSameValues(Twin other) {
		return state == other.state && attributes.equals(other.attributes);
	}

	private void requireAttribute(String name) {
		if (!attributes.containsKey(name)) {
			throw new IllegalArgumentException(machine.machineName() + " has no attribute " + name);
		}
	}
}
