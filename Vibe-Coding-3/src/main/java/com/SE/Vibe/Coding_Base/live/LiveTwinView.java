package com.SE.Vibe.Coding_Base.live;

import java.time.Instant;
import java.util.Map;

import com.SE.Vibe.Coding_Base.twin.MachineState;
import com.SE.Vibe.Coding_Base.twin.Twin;

/** The JSON shape of a twin, in {@code GET /api/twins} and in the {@code liveTwins} message. */
public record LiveTwinView(String machineName, MachineState state, Instant timestamp,
		Map<String, Object> attributes) {

	public static LiveTwinView of(Twin twin) {
		return new LiveTwinView(twin.machine().machineName(), twin.state(), twin.timestamp(), twin.attributes());
	}
}
