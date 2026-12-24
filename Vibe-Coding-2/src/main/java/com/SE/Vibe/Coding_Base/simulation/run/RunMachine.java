package com.SE.Vibe.Coding_Base.simulation.run;

import com.SE.Vibe.Coding_Base.simulation.engine.MachineStatus;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.SE.Vibe.Coding_Base.twin.TwinState;

/**
 * A simulated twin as clients see it.
 *
 * @param state           IDLE, RUNNING or OVERHEATED (MOD-9)
 * @param stateName       the name of its state in SRS Table 4.2
 * @param heldPackage     the package it holds, or null
 * @param overloadPercent the heat level as a percentage of HEAT_THRESHOLD
 */
public record RunMachine(String machineName, TwinState state, String stateName, HeldPackage heldPackage,
		int heatLevel, double overloadPercent, int overheatingCounter) {

	public record HeldPackage(int id, PackageColor colour) {
	}

	static RunMachine of(MachineStatus status) {
		return new RunMachine(status.machine().machineName(), status.state(), status.stateName(),
				status.held().map(held -> new HeldPackage(held.id(), held.colour())).orElse(null),
				status.heatLevel(), status.overloadPercent(), status.overheatingCounter());
	}
}
