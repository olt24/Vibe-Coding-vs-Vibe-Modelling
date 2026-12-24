/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import dtps.Constants;
import dtps.machines.LineMachine;

import java.util.List;
import java.util.function.UnaryOperator;

/**
 * The process of one slot (Table 4.1).
 *
 * @param machineName     the slot machine name used in failure reasons (MOD-6)
 * @param toolSwapMs      extra time of a colour change, on the first transition of the workpiece
 * @param surchargeColour the colour whose transitions all take longer, or null
 */
@jsweet.lang.Erased
public record SlotProcess(String machineName, String processName, List<Transition> transitions,
                          int toolSwapMs, PackageColour surchargeColour, int surchargeMs) {

  public static SlotProcess of(LineMachine slot) {
    return switch (slot) {
      case SORTING_LINE -> new SlotProcess("sortingLine", "sortItem", List.of(
          step(SimState.INIT, 500),
          step(SimState.DETECT_COLOR, 1000),
          step(SimState.SORT_ITEM, 2000),
          step(SimState.FINALIZING, 500)), Constants.TOOL_SWAP_MS, null, 0);
      case VACUUM_GRIPPER_1 -> gripper("takeItemOffSortingLine");
      case CONVEYOR_BELT -> new SlotProcess("conveyorBelt", "transportItem", List.of(
          step(SimState.INIT, 500),
          step(SimState.TRANSPORT_ITEM, 3000),
          step(SimState.FINALIZING, 500)), 0, null, 0);
      case VACUUM_GRIPPER_2 -> gripper("takeItemOffConveyorBelt");
      case MULTI_PROCESSING -> new SlotProcess("multiProcessing", "handleItem", List.of(
          step(SimState.INIT, 500, SlotProcess::resetStation),
          step(SimState.LOAD_OVEN, 1000, i -> i.withOven(i.ovenLight(), true)),
          step(SimState.BAKE, 3000, i -> i.withOven(true, i.itemInOven())),
          step(SimState.UNLOAD_OVEN, 1000, i -> i.withOven(false, false)),
          step(SimState.TRANSFER_TO_TURNTABLE, 1500,
              i -> i.withTurntable(TurntablePosition.VACUUM, i.sawRunning())),
          step(SimState.SAW, 2000, i -> i.withTurntable(TurntablePosition.SAW, true)),
          step(SimState.TRANSFER_TO_CONVEYOR, 1000, i -> i.withTurntable(TurntablePosition.BELT, false)),
          step(SimState.TRANSPORT_OUT, 1500),
          step(SimState.FINALIZING, 500, SlotProcess::resetStation)), 0, PackageColour.RED, 500);
      case HIGH_BAY -> new SlotProcess("highBay", "insertItem", List.of(
          step(SimState.INIT, 500, SlotProcess::resetCrane),
          step(SimState.RECEIVE_ITEM, 1500),
          step(SimState.MOVE_TO_CONVEYOR, 1500, i -> i.withCrane(CranePosition.CONVEYOR)),
          step(SimState.PICK_ITEM, 1000, i -> i.withItemOnCantilever(true)),
          step(SimState.MOVE_TO_SLOT, 2500, i -> i.withCrane(CranePosition.RACK)),
          step(SimState.STORE_ITEM, 1000, SlotInternals::withItemStored),
          step(SimState.RETURN_HOME, 1500, i -> i.withCrane(CranePosition.HOME)),
          step(SimState.FINALIZING, 500, SlotProcess::resetCrane)), 0, PackageColour.BLUE, 400);
    };
  }

  private static SlotProcess gripper(String processName) {
    return new SlotProcess("vacuumGripper", processName, List.of(
        step(SimState.INIT, 500),
        step(SimState.ROTATE_ARM_LEFT, 2000),
        step(SimState.GRAB_ITEM, 1000, i -> i.withItemGrabbed(true)),
        step(SimState.ROTATE_ARM_RIGHT, 2000),
        step(SimState.RELEASE_ITEM, 1000, i -> i.withItemGrabbed(false)),
        step(SimState.FINALIZING, 500)), 0, null, 0);
  }

  private static SlotInternals resetStation(SlotInternals internals) {
    return internals.withOven(false, false).withTurntable(TurntablePosition.VACUUM, false);
  }

  private static SlotInternals resetCrane(SlotInternals internals) {
    return internals.withItemOnCantilever(false).withCrane(CranePosition.HOME);
  }

  private static Transition step(SimState state, int durationMs) {
    return step(state, durationMs, UnaryOperator.identity());
  }

  private static Transition step(SimState state, int durationMs, UnaryOperator<SlotInternals> effect) {
    return new Transition(state, durationMs, effect);
  }
}
