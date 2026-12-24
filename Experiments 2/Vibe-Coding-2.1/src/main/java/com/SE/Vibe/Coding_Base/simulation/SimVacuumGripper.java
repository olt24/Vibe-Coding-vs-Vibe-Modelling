package com.SE.Vibe.Coding_Base.simulation;

import java.util.List;
import java.util.Map;

/** A vacuum gripper; both grippers of the line move alike. */
public class SimVacuumGripper extends SimMachine {

	private boolean itemGrabbed;

	private final List<Transition> process = List.of(
			Transition.of(SlotState.INIT, 500),
			Transition.of(SlotState.ROTATE_ARM_LEFT, 2_000),
			Transition.of(SlotState.GRAB_ITEM, 1_000, () -> itemGrabbed = true),
			Transition.of(SlotState.ROTATE_ARM_RIGHT, 2_000),
			Transition.of(SlotState.RELEASE_ITEM, 1_000, () -> itemGrabbed = false),
			Transition.of(SlotState.FINALIZING, 500));

	private SimVacuumGripper(SlotType type) {
		super(type);
	}

	static SimVacuumGripper first() {
		return new SimVacuumGripper(SlotType.VACUUM_GRIPPER_1);
	}

	static SimVacuumGripper second() {
		return new SimVacuumGripper(SlotType.VACUUM_GRIPPER_2);
	}

	public boolean itemGrabbed() {
		return itemGrabbed;
	}

	@Override
	public Map<String, Object> internalAttributes() {
		Map<String, Object> attributes = super.internalAttributes();
		attributes.put("itemGrabbed", itemGrabbed);
		return attributes;
	}

	@Override
	public List<Transition> process() {
		return process;
	}
}
