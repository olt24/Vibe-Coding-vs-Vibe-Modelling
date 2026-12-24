package com.SE.Vibe.Coding_Base.twin;

import java.time.Instant;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * One live twin as it is after a whole message. It never changes; the
 * {@link LiveTwinStore} replaces it.
 *
 * @param timestamp  arrival time of the latest applied message, or null before
 *                   the first one
 * @param attributes the attributes of SRS Table 3.1 in table order; the values
 *                   are Boolean, Long, Double, an enumeration or null
 */
public record LiveTwin(String machineName, TwinState state, Instant timestamp, Map<String, Object> attributes) {

	public LiveTwin {
		attributes = Collections.unmodifiableMap(new LinkedHashMap<>(attributes));
	}

	static LiveTwin initial(Machine machine) {
		return new LiveTwin(machine.machineName(), TwinState.IDLE, null, machine.initialAttributes());
	}
}
