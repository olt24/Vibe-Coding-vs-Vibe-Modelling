package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.Optional;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinState;

/**
 * A simulated machine at one moment.
 *
 * @param modelState         its state in SRS Table 4.2; while it overheats, the state
 *                           that the receipt put it in
 * @param thermalPhase       whether it is overheated or restarting (MOD-6)
 * @param held               the package it holds, if any
 * @param heatLevel          the packages received by transfer, less what has cooled off
 * @param overheatingCounter how often it has overheated
 */
public record MachineStatus(Machine machine, ModelState modelState, ThermalPhase thermalPhase,
		Optional<PackageView> held, int heatLevel, int overheatingCounter) {

	/**
	 * @return OVERHEATED while overheated or restarting, otherwise RUNNING during an
	 *         activity and IDLE in a wait state (MOD-9, PLAN.md I-10)
	 */
	public TwinState state() {
		if (thermalPhase != ThermalPhase.NONE) {
			return TwinState.OVERHEATED;
		}
		return modelState.isActivity() ? TwinState.RUNNING : TwinState.IDLE;
	}

	/** @return the heat level as a percentage of HEAT_THRESHOLD */
	public double overloadPercent() {
		return heatLevel * 100.0 / ModelConstants.HEAT_THRESHOLD;
	}

	/** @return the state's name in SRS Table 4.2 */
	public String stateName() {
		return modelState.stateName();
	}
}
