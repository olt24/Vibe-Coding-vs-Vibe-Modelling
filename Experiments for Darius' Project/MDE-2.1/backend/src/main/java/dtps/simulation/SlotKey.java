/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import dtps.DtpsConstants;

import java.util.List;

import static dtps.simulation.Effect.CRANE_HOME;
import static dtps.simulation.Effect.CRANE_TO_CONVEYOR;
import static dtps.simulation.Effect.CRANE_TO_RACK;
import static dtps.simulation.Effect.GRAB;
import static dtps.simulation.Effect.LIGHT_ON;
import static dtps.simulation.Effect.NONE;
import static dtps.simulation.Effect.PICK;
import static dtps.simulation.Effect.RELEASE;
import static dtps.simulation.Effect.RESET_CRANE;
import static dtps.simulation.Effect.RESET_OVEN_AND_TABLE;
import static dtps.simulation.Effect.START_SAW;
import static dtps.simulation.Effect.STOP_SAW_AND_TURN_TO_BELT;
import static dtps.simulation.Effect.STORE;
import static dtps.simulation.Effect.TABLE_TO_VACUUM;

/**
 * The six slots in line order with their processes: SRS Table 4.1, together with the slot
 * machine names of MOD-6. The extra times are plant ms added to a successful transition.
 */
@jsweet.lang.Erased
public enum SlotKey {

  SORTING_LINE("sortingLine", "sortingLine", "sortItem",
      new Transition(SlotState.INIT, 500, NONE),
      new Transition(SlotState.DETECT_COLOR, 1000, NONE),
      new Transition(SlotState.SORT_ITEM, 2000, NONE),
      new Transition(SlotState.FINALIZING, 500, NONE)),

  VACUUM_GRIPPER_1("vacuumGripper-1", "vacuumGripper", "takeItemOffSortingLine", Processes.GRIPPER),

  CONVEYOR_BELT("conveyorBelt", "conveyorBelt", "transportItem",
      new Transition(SlotState.INIT, 500, NONE),
      new Transition(SlotState.TRANSPORT_ITEM, 3000, NONE),
      new Transition(SlotState.FINALIZING, 500, NONE)),

  VACUUM_GRIPPER_2("vacuumGripper-2", "vacuumGripper", "takeItemOffConveyorBelt", Processes.GRIPPER),

  MULTI_PROCESSING("multiProcessing", "multiProcessing", "handleItem",
      new Transition(SlotState.INIT, 500, RESET_OVEN_AND_TABLE),
      new Transition(SlotState.LOAD_OVEN, 1000, Effect.LOAD_OVEN),
      new Transition(SlotState.BAKE, 3000, LIGHT_ON),
      new Transition(SlotState.UNLOAD_OVEN, 1000, Effect.UNLOAD_OVEN),
      new Transition(SlotState.TRANSFER_TO_TURNTABLE, 1500, TABLE_TO_VACUUM),
      new Transition(SlotState.SAW, 2000, START_SAW),
      new Transition(SlotState.TRANSFER_TO_CONVEYOR, 1000, STOP_SAW_AND_TURN_TO_BELT),
      new Transition(SlotState.TRANSPORT_OUT, 1500, NONE),
      new Transition(SlotState.FINALIZING, 500, RESET_OVEN_AND_TABLE)),

  HIGH_BAY("highBay", "highBay", "insertItem",
      new Transition(SlotState.INIT, 500, RESET_CRANE),
      new Transition(SlotState.RECEIVE_ITEM, 1500, NONE),
      new Transition(SlotState.MOVE_TO_CONVEYOR, 1500, CRANE_TO_CONVEYOR),
      new Transition(SlotState.PICK_ITEM, 1000, PICK),
      new Transition(SlotState.MOVE_TO_SLOT, 2500, CRANE_TO_RACK),
      new Transition(SlotState.STORE_ITEM, 1000, STORE),
      new Transition(SlotState.RETURN_HOME, 1500, CRANE_HOME),
      new Transition(SlotState.FINALIZING, 500, RESET_CRANE));

  /** Processes two slots share; nested, as enum constants are created before its fields. */
  private static final class Processes {
    private static final Transition[] GRIPPER = {
        new Transition(SlotState.INIT, 500, NONE),
        new Transition(SlotState.ROTATE_ARM_LEFT, 2000, NONE),
        new Transition(SlotState.GRAB_ITEM, 1000, GRAB),
        new Transition(SlotState.ROTATE_ARM_RIGHT, 2000, NONE),
        new Transition(SlotState.RELEASE_ITEM, 1000, RELEASE),
        new Transition(SlotState.FINALIZING, 500, NONE)};
  }

  private final String key;
  private final String machineName;
  private final String processName;
  private final List<Transition> transitions;

  SlotKey(String key, String machineName, String processName, Transition... transitions) {
    this.key = key;
    this.machineName = machineName;
    this.processName = processName;
    this.transitions = List.of(transitions);
  }

  /** The slot key of SRS Table 1.2, such as {@code vacuumGripper-1}. */
  public String key() {
    return key;
  }

  /** The slot machine name, as in a failure reason; both grippers share one. */
  public String machineName() {
    return machineName;
  }

  public String processName() {
    return processName;
  }

  public List<Transition> transitions() {
    return transitions;
  }

  /** The plant time of one workpiece without extra times: the sum of the durations. */
  public long cycleMs() {
    return transitions.stream().mapToLong(Transition::durationMs).sum();
  }

  /** The position in the line, 0 to 5. */
  public int lineIndex() {
    return ordinal();
  }

  /** Added to the first transition of a workpiece whose colour differs from the last one's. */
  public long toolSwapMs() {
    return this == SORTING_LINE ? DtpsConstants.TOOL_SWAP_MS : 0;
  }

  /** Added to every transition of a workpiece of this colour. */
  public long surchargeMs(Colour colour) {
    if (this == MULTI_PROCESSING && colour == Colour.RED) {
      return 500;
    }
    return this == HIGH_BAY && colour == Colour.BLUE ? 400 : 0;
  }

  public static SlotKey of(String key) {
    for (SlotKey slot : values()) {
      if (slot.key.equals(key)) {
        return slot;
      }
    }
    throw new IllegalArgumentException("unknown slot key '" + key + "'");
  }
}
