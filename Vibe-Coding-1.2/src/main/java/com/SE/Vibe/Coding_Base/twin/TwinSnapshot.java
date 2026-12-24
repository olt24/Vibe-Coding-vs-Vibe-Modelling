package com.SE.Vibe.Coding_Base.twin;

import java.time.Instant;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * One live twin at one moment. Immutable, so any thread can read it without further care.
 *
 * @param timestamp arrival time of the latest applied message, or null if there was none
 * @param attributes the attributes of the machine's type, see {@link MachineType}
 */
public record TwinSnapshot(String machineName, TwinState state, Instant timestamp, Map<String, Object> attributes) {

	public TwinSnapshot {
		attributes = Collections.unmodifiableMap(new LinkedHashMap<>(attributes));
	}

	public static TwinSnapshot initial(Machine machine) {
		return new TwinSnapshot(machine.machineName(), TwinState.IDLE, null, machine.type().initialAttributes());
	}

	/** Whether state and attributes are equal. The timestamp does not count as a change. */
	public boolean hasSameValues(TwinSnapshot other) {
		return state == other.state && attributes.equals(other.attributes);
	}
}
