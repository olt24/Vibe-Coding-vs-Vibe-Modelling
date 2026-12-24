package com.SE.Vibe.Coding_Base.simulation.engine;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineState;

/**
 * A simulated machine at one moment.
 *
 * @param state OVERHEATED while overheating, otherwise RUNNING during an activity and IDLE in a wait
 * state (SRS MOD-9)
 * @param stateName the name of its state in SRS Table 4.2; while overheating, the state it entered when
 * it received the package, in which it goes on afterwards
 * @param heldPackage null if it holds none
 * @param heatLevel raised by each package received by transfer, lowered by cooling (SRS MOD-5)
 * @param overheatingCounter how often it has overheated in this run
 */
public record MachineStatus(Machine machine, MachineState state, String stateName, SimulatedPackage heldPackage,
		int heatLevel, int overheatingCounter) {

	/** The heat level as a percentage of {@code HEAT_THRESHOLD}. */
	public double overloadPercentage() {
		return heatLevel * 100.0 / ModelConstants.HEAT_THRESHOLD;
	}
}
