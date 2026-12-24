package com.SE.Vibe.Coding_Base.simulation.run;

import com.SE.Vibe.Coding_Base.simulation.engine.MachineView;
import com.SE.Vibe.Coding_Base.simulation.engine.PackageView;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.SE.Vibe.Coding_Base.twin.TwinState;

/**
 * A machine of the active run as the user interface shows it, its simulated twin.
 *
 * @param state IDLE, RUNNING or OVERHEATED (MOD-9)
 * @param stateName the name of its state in SRS Table 4.2; while overheated, of the one it goes on in
 * @param heldPackage the package it holds, or null
 * @param overloadPercent the heat level as a percentage of {@code HEAT_THRESHOLD}
 */
public record SimulatedMachine(String machineName, TwinState state, String stateName, HeldPackage heldPackage,
		int heatLevel, double overloadPercent, int overheatingCounter) {

	public record HeldPackage(int id, PackageColor colour) {
	}

	static SimulatedMachine of(MachineView view) {
		PackageView held = view.heldPackage();
		return new SimulatedMachine(view.machine().machineName(), view.twinState(), view.stateName(),
				held == null ? null : new HeldPackage(held.id(), held.colour()), view.heatLevel(),
				view.overloadPercent(), view.overheatingCounter());
	}
}
