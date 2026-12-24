package com.SE.Vibe.Coding_Base.simulation;

import java.util.List;

/** The fixed process of each slot: SRS Table 4.1 (the durations are modelling choices, AS-2). */
public final class Processes {

	private static final List<Transition> GRIPPER = List.of(
			Transition.of("INIT", 500),
			Transition.of("ROTATE_ARM_LEFT", 2000),
			Transition.of("GRAB_ITEM", 1000, s -> s.itemGrabbed = true),
			Transition.of("ROTATE_ARM_RIGHT", 2000),
			Transition.of("RELEASE_ITEM", 1000, s -> s.itemGrabbed = false),
			Transition.of("FINALIZING", 500));

	private static final List<Transition> SORTING_LINE = List.of(
			Transition.of("INIT", 500),
			Transition.of("DETECT_COLOR", 1000),
			Transition.of("SORT_ITEM", 2000),
			Transition.of("FINALIZING", 500));

	private static final List<Transition> CONVEYOR_BELT = List.of(
			Transition.of("INIT", 500),
			Transition.of("TRANSPORT_ITEM", 3000),
			Transition.of("FINALIZING", 500));

	private static final List<Transition> MULTI_PROCESSING = List.of(
			Transition.of("INIT", 500, InternalState::resetMultiProcessing),
			Transition.of("LOAD_OVEN", 1000, s -> s.itemInOven = true),
			Transition.of("BAKE", 3000, s -> s.ovenLight = true),
			Transition.of("UNLOAD_OVEN", 1000, s -> {
				s.ovenLight = false;
				s.itemInOven = false;
			}),
			Transition.of("TRANSFER_TO_TURNTABLE", 1500, s -> s.turntablePosition = InternalState.TurntablePosition.VACUUM),
			Transition.of("SAW", 2000, s -> {
				s.turntablePosition = InternalState.TurntablePosition.SAW;
				s.sawRunning = true;
			}),
			Transition.of("TRANSFER_TO_CONVEYOR", 1000, s -> {
				s.sawRunning = false;
				s.turntablePosition = InternalState.TurntablePosition.BELT;
			}),
			Transition.of("TRANSPORT_OUT", 1500),
			Transition.of("FINALIZING", 500, InternalState::resetMultiProcessing));

	private static final List<Transition> HIGH_BAY = List.of(
			Transition.of("INIT", 500, InternalState::resetHighBay),
			Transition.of("RECEIVE_ITEM", 1500),
			Transition.of("MOVE_TO_CONVEYOR", 1500, s -> s.cranePosition = InternalState.CranePosition.CONVEYOR),
			Transition.of("PICK_ITEM", 1000, s -> s.itemOnCantilever = true),
			Transition.of("MOVE_TO_SLOT", 2500, s -> s.cranePosition = InternalState.CranePosition.RACK),
			Transition.of("STORE_ITEM", 1000, s -> {
				s.itemOnCantilever = false;
				s.storedItems++;
			}),
			Transition.of("RETURN_HOME", 1500, s -> s.cranePosition = InternalState.CranePosition.HOME),
			Transition.of("FINALIZING", 500, InternalState::resetHighBay));

	private Processes() {
	}

	public static List<Transition> of(SlotKey key) {
		return switch (key) {
			case SORTING_LINE -> SORTING_LINE;
			case VACUUM_GRIPPER_1, VACUUM_GRIPPER_2 -> GRIPPER;
			case CONVEYOR_BELT -> CONVEYOR_BELT;
			case MULTI_PROCESSING -> MULTI_PROCESSING;
			case HIGH_BAY -> HIGH_BAY;
		};
	}

	/** Sum of the durations, ms. */
	public static int cycleMs(SlotKey key) {
		return of(key).stream().mapToInt(Transition::durationMs).sum();
	}
}
