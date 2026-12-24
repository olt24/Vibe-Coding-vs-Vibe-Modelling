package com.SE.Vibe.Coding_Base.ingestion;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;

import com.SE.Vibe.Coding_Base.twin.TwinSnapshot;
import com.SE.Vibe.Coding_Base.twin.TwinState;

/** A modifiable copy of a twin, on which one signal rule works before the twin is replaced. */
final class TwinDraft {

	private final String machineName;
	private final Map<String, Object> attributes;
	private TwinState state;

	TwinDraft(TwinSnapshot twin) {
		this.machineName = twin.machineName();
		this.state = twin.state();
		this.attributes = new LinkedHashMap<>(twin.attributes());
	}

	void setState(TwinState newState) {
		this.state = newState;
	}

	Object get(String attribute) {
		return attributes.get(attribute);
	}

	/** Sets an attribute of the machine's type; a misspelt name is a programming error. */
	void set(String attribute, Object value) {
		if (!attributes.containsKey(attribute)) {
			throw new IllegalArgumentException(machineName + " has no attribute " + attribute);
		}
		attributes.put(attribute, value);
	}

	TwinSnapshot toSnapshot(Instant timestamp) {
		return new TwinSnapshot(machineName, state, timestamp, attributes);
	}
}
