package com.SE.Vibe.Coding_Base.simulation.engine;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinState;

/**
 * A simulated machine as it is at one moment.
 *
 * @param state its state in Table 4.2; while overheated, the one it goes on in afterwards
 * @param heldPackage the package it holds, or null
 * @param overheated whether it is in one of the two phases of an overheating
 * @param heatLevel the packages received by transfer, less the cooling, since the last overheating
 * @param overheatingCounter how often it has overheated
 */
public record MachineView(Machine machine, MachineState state, PackageView heldPackage, boolean overheated,
		int heatLevel, int overheatingCounter) {

	/** The heat level as a percentage of {@code HEAT_THRESHOLD}. */
	public double overloadPercent() {
		return heatLevel * 100.0 / SimulationConstants.HEAT_THRESHOLD;
	}

	/** The state's name in Table 4.2. */
	public String stateName() {
		return state.stateName();
	}

	/** The state of the simulated twin (MOD-9). */
	public TwinState twinState() {
		return overheated ? TwinState.OVERHEATED : state.twinState();
	}
}
