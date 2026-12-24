package com.SE.Vibe.Coding_Base.simulation;

import com.SE.Vibe.Coding_Base.simulation.SlotAttributes.CranePosition;
import com.SE.Vibe.Coding_Base.simulation.SlotAttributes.TurntablePosition;
import java.util.List;
import java.util.function.Consumer;

/** The six slots in line order with the processes of Table 4.1. The durations are modelling choices (AS-2). */
public final class Slots {

	public static final String SORTING_LINE = "sortingLine";
	public static final String VACUUM_GRIPPER_1 = "vacuumGripper-1";
	public static final String CONVEYOR_BELT = "conveyorBelt";
	public static final String VACUUM_GRIPPER_2 = "vacuumGripper-2";
	public static final String MULTI_PROCESSING = "multiProcessing";
	public static final String HIGH_BAY = "highBay";

	private static final Consumer<SlotAttributes> MP_RESET = a -> {
		a.setOvenLight(false);
		a.setItemInOven(false);
		a.setSawRunning(false);
		a.setTurntablePosition(TurntablePosition.VACUUM);
	};

	private static final Consumer<SlotAttributes> HB_RESET = a -> {
		a.setItemOnCantilever(false);
		a.setCranePosition(CranePosition.HOME);
	};

	/** All slots in line order. */
	public static final List<SlotDefinition> ALL = List.of(
			new SlotDefinition(SORTING_LINE, "sortItem", "sortingLine", 0, List.of(
					Transition.of("INIT", 500),
					Transition.of("DETECT_COLOR", 1000),
					Transition.of("SORT_ITEM", 2000),
					Transition.of("FINALIZING", 500))),
			new SlotDefinition(VACUUM_GRIPPER_1, "takeItemOffSortingLine", "vacuumGripper", 1, gripperTransitions()),
			new SlotDefinition(CONVEYOR_BELT, "transportItem", "conveyorBelt", 2, List.of(
					Transition.of("INIT", 500),
					Transition.of("TRANSPORT_ITEM", 3000),
					Transition.of("FINALIZING", 500))),
			new SlotDefinition(VACUUM_GRIPPER_2, "takeItemOffConveyorBelt", "vacuumGripper", 3, gripperTransitions()),
			new SlotDefinition(MULTI_PROCESSING, "handleItem", "multiProcessing", 4, List.of(
					Transition.of("INIT", 500, MP_RESET),
					Transition.of("LOAD_OVEN", 1000, a -> a.setItemInOven(true)),
					Transition.of("BAKE", 3000, a -> a.setOvenLight(true)),
					Transition.of("UNLOAD_OVEN", 1000, a -> {
						a.setOvenLight(false);
						a.setItemInOven(false);
					}),
					Transition.of("TRANSFER_TO_TURNTABLE", 1500, a -> a.setTurntablePosition(TurntablePosition.VACUUM)),
					Transition.of("SAW", 2000, a -> {
						a.setTurntablePosition(TurntablePosition.SAW);
						a.setSawRunning(true);
					}),
					Transition.of("TRANSFER_TO_CONVEYOR", 1000, a -> {
						a.setSawRunning(false);
						a.setTurntablePosition(TurntablePosition.BELT);
					}),
					Transition.of("TRANSPORT_OUT", 1500),
					Transition.of("FINALIZING", 500, MP_RESET))),
			new SlotDefinition(HIGH_BAY, "insertItem", "highBay", 5, List.of(
					Transition.of("INIT", 500, HB_RESET),
					Transition.of("RECEIVE_ITEM", 1500),
					Transition.of("MOVE_TO_CONVEYOR", 1500, a -> a.setCranePosition(CranePosition.CONVEYOR)),
					Transition.of("PICK_ITEM", 1000, a -> a.setItemOnCantilever(true)),
					Transition.of("MOVE_TO_SLOT", 2500, a -> a.setCranePosition(CranePosition.RACK)),
					Transition.of("STORE_ITEM", 1000, a -> {
						a.setItemOnCantilever(false);
						a.setStoredItems(a.getStoredItems() + 1);
					}),
					Transition.of("RETURN_HOME", 1500, a -> a.setCranePosition(CranePosition.HOME)),
					Transition.of("FINALIZING", 500, HB_RESET))));

	private Slots() {
	}

	private static List<Transition> gripperTransitions() {
		return List.of(
				Transition.of("INIT", 500),
				Transition.of("ROTATE_ARM_LEFT", 2000),
				Transition.of("GRAB_ITEM", 1000, a -> a.setItemGrabbed(true)),
				Transition.of("ROTATE_ARM_RIGHT", 2000),
				Transition.of("RELEASE_ITEM", 1000, a -> a.setItemGrabbed(false)),
				Transition.of("FINALIZING", 500));
	}

	/** The slot with this key (sortingLine, vacuumGripper-1, conveyorBelt, vacuumGripper-2, multiProcessing, highBay). */
	public static SlotDefinition byKey(String key) {
		return ALL.stream().filter(s -> s.key().equals(key)).findFirst()
				.orElseThrow(() -> new IllegalArgumentException("Unknown slot key: " + key));
	}
}
