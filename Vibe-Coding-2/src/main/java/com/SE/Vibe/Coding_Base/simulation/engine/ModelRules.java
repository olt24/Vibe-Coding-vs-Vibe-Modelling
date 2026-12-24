package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.Optional;
import java.util.function.Function;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;

/**
 * The exits of SRS Table 4.2, each a function of states alone. A "when" exit
 * looks at the states of other machines, never at which of them holds a package.
 */
final class ModelRules {

	private ModelRules() {
	}

	/**
	 * @param colour the colour of the package the machine holds; only the sorting
	 *               line's exit depends on it
	 * @return the state after an activity that has run its time
	 */
	static ModelState afterActivity(ModelState activity, PackageColor colour) {
		return switch (activity) {
			case SORTING_LINE_RUNNING -> switch (colour) {
				case RED -> ModelState.SORTING_LINE_WAITING_OUTGOING_RED;
				case BLUE -> ModelState.SORTING_LINE_WAITING_OUTGOING_BLUE;
				case WHITE -> ModelState.SORTING_LINE_WAITING_OUTGOING_WHITE;
			};
			case GRIPPER_2_P1_TO_P2, GRIPPER_2_P4_TO_P2 -> ModelState.GRIPPER_2_P2;
			case GRIPPER_2_P2_TO_P3 -> ModelState.GRIPPER_2_P3;
			case GRIPPER_2_P3_TO_P4 -> ModelState.GRIPPER_2_P4;
			case CONVEYOR_RUNNING -> ModelState.CONVEYOR_WAITING_OUTGOING;
			case GRIPPER_1_IDLE_TO_CONVEYOR, GRIPPER_1_IDLE_3_TO_CONVEYOR -> ModelState.GRIPPER_1_CONVEYOR;
			case GRIPPER_1_CONVEYOR_TO_MULTI_INCOMING -> ModelState.GRIPPER_1_MULTI_INCOMING;
			case GRIPPER_1_MULTI_INCOMING_TO_IDLE_2 -> ModelState.GRIPPER_1_IDLE_2;
			case GRIPPER_1_IDLE_2_TO_IDLE_3, GRIPPER_1_HIGHBAY_TO_IDLE_3 -> ModelState.GRIPPER_1_IDLE_3;
			case GRIPPER_1_IDLE_3_TO_MULTI_OUTGOING -> ModelState.GRIPPER_1_MULTI_OUTGOING;
			case GRIPPER_1_MULTI_OUTGOING_TO_HIGHBAY -> ModelState.GRIPPER_1_HIGHBAY;
			case PROCESSING_RUNNING -> ModelState.PROCESSING_WAITING_OUTGOING;
			case HIGH_BAY_GETTING_READY_TO_RECEIVE -> ModelState.HIGH_BAY_WAITING_FOR_GRIPPER_TO_LOAD;
			case HIGH_BAY_STORING_PACKET -> ModelState.HIGH_BAY_NOT_READY_TO_RECEIVE;
			default -> throw new IllegalStateException(activity + " is not an activity");
		};
	}

	/** @return whether finishing this activity completes the package held (MOD-8) */
	static boolean completesPackage(ModelState activity) {
		return activity == ModelState.HIGH_BAY_STORING_PACKET;
	}

	/**
	 * @param states the current state of every machine
	 * @return the state that the "when" exit of a state leads to, if its condition holds now
	 */
	static Optional<ModelState> whenExit(ModelState current, Function<Machine, ModelState> states) {
		ModelState conveyor = states.apply(Machine.CONVEYOR_BELT_01);
		ModelState processing = states.apply(Machine.MULTI_PROCESSING_01);
		ModelState gripper1 = states.apply(Machine.VACUUM_GRIPPER_01);
		return switch (current) {
			case GRIPPER_2_P1 -> when(sortingLineCanFeed(states), ModelState.GRIPPER_2_P1_TO_P2);
			case GRIPPER_2_P4 -> when(sortingLineCanFeed(states), ModelState.GRIPPER_2_P4_TO_P2);
			case CONVEYOR_WAITING_GRIPPER -> when(states.apply(Machine.VACUUM_GRIPPER_02) == ModelState.GRIPPER_2_P4,
					ModelState.CONVEYOR_RUNNING);
			case GRIPPER_1_IDLE -> when(conveyor == ModelState.CONVEYOR_RUNNING
					&& processing == ModelState.PROCESSING_WAITING_INCOMING, ModelState.GRIPPER_1_IDLE_TO_CONVEYOR);
			case GRIPPER_1_IDLE_2 -> when(processing == ModelState.PROCESSING_WAITING_OUTGOING,
					ModelState.GRIPPER_1_IDLE_2_TO_IDLE_3);
			case GRIPPER_1_IDLE_3 -> exitOfIdle3(states);
			case PROCESSING_WAITING_GRIPPER -> when(gripper1 == ModelState.GRIPPER_1_IDLE_2,
					ModelState.PROCESSING_RUNNING);
			case HIGH_BAY_NOT_READY_TO_RECEIVE -> when(gripper1 == ModelState.GRIPPER_1_IDLE_3
					&& processing == ModelState.PROCESSING_WAITING_OUTGOING,
					ModelState.HIGH_BAY_GETTING_READY_TO_RECEIVE);
			default -> Optional.empty();
		};
	}

	/** The condition of VacuumGripper02 in P1 and in P4. */
	private static boolean sortingLineCanFeed(Function<Machine, ModelState> states) {
		return states.apply(Machine.CONVEYOR_BELT_01) == ModelState.CONVEYOR_WAITING_INCOMING
				&& TransferEdge.E1.leaves(states.apply(Machine.SORTING_LINE_01));
	}

	/** The three exits of Idle3, of which the first that holds wins. */
	private static Optional<ModelState> exitOfIdle3(Function<Machine, ModelState> states) {
		ModelState conveyor = states.apply(Machine.CONVEYOR_BELT_01);
		ModelState processing = states.apply(Machine.MULTI_PROCESSING_01);
		// (a)
		if (processing == ModelState.PROCESSING_WAITING_OUTGOING
				&& states.apply(Machine.HIGH_BAY_01) == ModelState.HIGH_BAY_WAITING_FOR_GRIPPER_TO_LOAD) {
			return Optional.of(ModelState.GRIPPER_1_IDLE_3_TO_MULTI_OUTGOING);
		}
		// (b)
		if (conveyor == ModelState.CONVEYOR_WAITING_OUTGOING
				&& processing == ModelState.PROCESSING_WAITING_INCOMING) {
			return Optional.of(ModelState.GRIPPER_1_IDLE_3_TO_CONVEYOR);
		}
		// (c)
		return when(conveyor == ModelState.CONVEYOR_RUNNING && processing == ModelState.PROCESSING_WAITING_INCOMING,
				ModelState.GRIPPER_1_IDLE_TO_CONVEYOR);
	}

	/** @return the state that a machine in this state takes up when it receives a package */
	static Optional<ModelState> onReceive(ModelState current) {
		return Optional.ofNullable(switch (current) {
			case SORTING_LINE_WAITING_INCOMING, SORTING_LINE_WAITING_OUTGOING_RED, SORTING_LINE_WAITING_OUTGOING_BLUE,
					SORTING_LINE_WAITING_OUTGOING_WHITE -> ModelState.SORTING_LINE_RUNNING;
			case GRIPPER_2_P2 -> ModelState.GRIPPER_2_P2_TO_P3;
			case CONVEYOR_WAITING_INCOMING -> ModelState.CONVEYOR_WAITING_GRIPPER;
			case GRIPPER_1_CONVEYOR -> ModelState.GRIPPER_1_CONVEYOR_TO_MULTI_INCOMING;
			case GRIPPER_1_MULTI_OUTGOING -> ModelState.GRIPPER_1_MULTI_OUTGOING_TO_HIGHBAY;
			case PROCESSING_WAITING_INCOMING -> ModelState.PROCESSING_WAITING_GRIPPER;
			case HIGH_BAY_WAITING_FOR_GRIPPER_TO_LOAD -> ModelState.HIGH_BAY_STORING_PACKET;
			default -> null;
		});
	}

	/** @return the state that a machine in this state takes up after handing its package on */
	static Optional<ModelState> onEject(ModelState current) {
		return Optional.ofNullable(switch (current) {
			// The sorting line stays as it is.
			case SORTING_LINE_WAITING_OUTGOING_RED, SORTING_LINE_WAITING_OUTGOING_BLUE,
					SORTING_LINE_WAITING_OUTGOING_WHITE -> current;
			case GRIPPER_2_P3 -> ModelState.GRIPPER_2_P3_TO_P4;
			case CONVEYOR_WAITING_OUTGOING -> ModelState.CONVEYOR_WAITING_INCOMING;
			case GRIPPER_1_MULTI_INCOMING -> ModelState.GRIPPER_1_MULTI_INCOMING_TO_IDLE_2;
			case GRIPPER_1_HIGHBAY -> ModelState.GRIPPER_1_HIGHBAY_TO_IDLE_3;
			case PROCESSING_WAITING_OUTGOING -> ModelState.PROCESSING_WAITING_INCOMING;
			default -> null;
		});
	}

	private static Optional<ModelState> when(boolean condition, ModelState next) {
		return condition ? Optional.of(next) : Optional.empty();
	}
}
