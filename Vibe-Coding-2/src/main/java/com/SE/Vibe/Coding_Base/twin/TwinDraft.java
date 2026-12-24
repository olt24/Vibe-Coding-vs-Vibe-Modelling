package com.SE.Vibe.Coding_Base.twin;

import java.util.LinkedHashMap;
import java.util.Map;

/** The state and attributes of one twin while a single update changes them. */
public final class TwinDraft {

	private TwinState state;
	private final Map<String, Object> attributes;

	TwinDraft(LiveTwin twin) {
		this.state = twin.state();
		this.attributes = new LinkedHashMap<>(twin.attributes());
	}

	public TwinState state() {
		return state;
	}

	public void setState(TwinState state) {
		this.state = state;
	}

	public Object get(String attribute) {
		requireKnown(attribute);
		return attributes.get(attribute);
	}

	public void set(String attribute, Object value) {
		requireKnown(attribute);
		attributes.put(attribute, value);
	}

	Map<String, Object> attributes() {
		return attributes;
	}

	private void requireKnown(String attribute) {
		if (!attributes.containsKey(attribute)) {
			throw new IllegalArgumentException("The twin has no attribute " + attribute);
		}
	}
}
