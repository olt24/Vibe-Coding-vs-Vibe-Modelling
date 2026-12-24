package com.SE.Vibe.Coding_Base.simulation;

import java.util.List;
import java.util.Map;

import com.fasterxml.jackson.annotation.JsonAnyGetter;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;

/**
 * A slot of a run as stored and served (the entity SimMachine of SRS Table 5.1).
 *
 * @param name       slot machine name; both grippers share one
 * @param slotKey    key of the slot
 * @param attributes internal attributes of the subtype, served beside the other fields
 * @param result     null until the slot has started
 * @param actionLog  the lines of the log window; null where the log is left out
 */
@JsonIgnoreProperties("attributes")
public record SimMachineData(Long id, String name, String slotKey, String currentState, boolean running,
		SimConfig config, Map<String, Object> attributes, SimMachineResult result,
		@JsonInclude(JsonInclude.Include.NON_NULL) List<String> actionLog) {

	SimMachineData withoutLog() {
		return new SimMachineData(id, name, slotKey, currentState, running, config, attributes, result, null);
	}

	@JsonAnyGetter
	Map<String, Object> internalAttributes() {
		return attributes;
	}
}
