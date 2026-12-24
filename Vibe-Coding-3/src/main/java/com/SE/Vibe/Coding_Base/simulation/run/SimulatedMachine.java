package com.SE.Vibe.Coding_Base.simulation.run;

import com.SE.Vibe.Coding_Base.simulation.engine.MachineStatus;
import com.SE.Vibe.Coding_Base.simulation.engine.PackageColor;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulatedPackage;
import com.SE.Vibe.Coding_Base.twin.MachineState;

/**
 * A simulated twin in the status of a run; {@link MachineStatus} says what its values mean.
 *
 * @param heldPackage null if it holds none
 */
public record SimulatedMachine(
		String machineName,
		MachineState state,
		String stateName,
		HeldPackage heldPackage,
		int heatLevel,
		double overloadPercentage,
		int overheatingCounter) {

	/** The package a machine holds. Every package in the line is held by exactly one. */
	public record HeldPackage(int id, PackageColor colour) {
	}

	static SimulatedMachine of(MachineStatus status) {
		SimulatedPackage held = status.heldPackage();
		return new SimulatedMachine(status.machine().machineName(), status.state(), status.stateName(),
				held == null ? null : new HeldPackage(held.id(), held.colour()), status.heatLevel(),
				status.overloadPercentage(), status.overheatingCounter());
	}
}
