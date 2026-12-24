package dtps.simulation;

import dtps.simulation.SlotInternals.Crane;
import dtps.simulation.SlotInternals.Turntable;

import java.util.List;
import java.util.Optional;

import static dtps.simulation.ProcessState.*;

/** The six machine slots of a run with their processes (SRS Tables 1.2 and 4.1), in line order. */
public enum SlotType {
  SORTING_LINE("sortingLine", "sortingLine", "sortItem", Processes.SORT_ITEM),
  VACUUM_GRIPPER_1("vacuumGripper-1", "vacuumGripper", "takeItemOffSortingLine", Processes.TAKE_ITEM),
  CONVEYOR_BELT("conveyorBelt", "conveyorBelt", "transportItem", Processes.TRANSPORT_ITEM),
  VACUUM_GRIPPER_2("vacuumGripper-2", "vacuumGripper", "takeItemOffConveyorBelt", Processes.TAKE_ITEM),
  MULTI_PROCESSING("multiProcessing", "multiProcessing", "handleItem", Processes.HANDLE_ITEM),
  HIGH_BAY("highBay", "highBay", "insertItem", Processes.INSERT_ITEM);

  private final String slotKey;
  private final String machineName;
  private final String processName;
  private final List<Transition> transitions;

  SlotType(String slotKey, String machineName, String processName, List<Transition> transitions) {
    this.slotKey = slotKey;
    this.machineName = machineName;
    this.processName = processName;
    this.transitions = transitions;
  }

  /** The key of the slot in run configurations. */
  public String slotKey() {
    return slotKey;
  }

  /** The slot machine name of MOD-6, the same for both grippers. */
  public String machineName() {
    return machineName;
  }

  public String processName() {
    return processName;
  }

  /** The transitions in the order they run. */
  public List<Transition> transitions() {
    return transitions;
  }

  /** The sum of the durations of the transitions in plant ms. */
  public long cycleMs() {
    long sum = 0;
    for (Transition transition : transitions) {
      sum += transition.durationMs();
    }
    return sum;
  }

  public static Optional<SlotType> ofSlotKey(String slotKey) {
    for (SlotType type : values()) {
      if (type.slotKey.equals(slotKey)) {
        return Optional.of(type);
      }
    }
    return Optional.empty();
  }

  /** Table 4.1. An effect applies only when its transition succeeds. */
  private static final class Processes {

    static final List<Transition> SORT_ITEM = List.of(
        step(INIT, 500),
        step(DETECT_COLOR, 1_000),
        step(ProcessState.SORT_ITEM, 2_000),
        step(FINALIZING, 500));

    static final List<Transition> TAKE_ITEM = List.of(
        step(INIT, 500),
        step(ROTATE_ARM_LEFT, 2_000),
        new Transition(GRAB_ITEM, 1_000, m -> m.itemGrabbed = true),
        step(ROTATE_ARM_RIGHT, 2_000),
        new Transition(RELEASE_ITEM, 1_000, m -> m.itemGrabbed = false),
        step(FINALIZING, 500));

    static final List<Transition> TRANSPORT_ITEM = List.of(
        step(INIT, 500),
        step(ProcessState.TRANSPORT_ITEM, 3_000),
        step(FINALIZING, 500));

    static final List<Transition> HANDLE_ITEM = List.of(
        new Transition(INIT, 500, Processes::resetMultiProcessing),
        new Transition(LOAD_OVEN, 1_000, m -> m.itemInOven = true),
        new Transition(BAKE, 3_000, m -> m.ovenLight = true),
        new Transition(UNLOAD_OVEN, 1_000, m -> {
          m.ovenLight = false;
          m.itemInOven = false;
        }),
        new Transition(TRANSFER_TO_TURNTABLE, 1_500, m -> m.turntablePosition = Turntable.VACUUM),
        new Transition(ProcessState.SAW, 2_000, m -> {
          m.turntablePosition = Turntable.SAW;
          m.sawRunning = true;
        }),
        new Transition(TRANSFER_TO_CONVEYOR, 1_000, m -> {
          m.sawRunning = false;
          m.turntablePosition = Turntable.BELT;
        }),
        step(TRANSPORT_OUT, 1_500),
        new Transition(FINALIZING, 500, Processes::resetMultiProcessing));

    static final List<Transition> INSERT_ITEM = List.of(
        new Transition(INIT, 500, Processes::resetHighBay),
        step(RECEIVE_ITEM, 1_500),
        new Transition(MOVE_TO_CONVEYOR, 1_500, m -> m.cranePosition = Crane.CONVEYOR),
        new Transition(PICK_ITEM, 1_000, m -> m.itemOnCantilever = true),
        new Transition(MOVE_TO_SLOT, 2_500, m -> m.cranePosition = Crane.RACK),
        new Transition(STORE_ITEM, 1_000, m -> {
          m.itemOnCantilever = false;
          m.storedItems++;
        }),
        new Transition(RETURN_HOME, 1_500, m -> m.cranePosition = Crane.HOME),
        new Transition(FINALIZING, 500, Processes::resetHighBay));

    private static Transition step(ProcessState state, long durationMs) {
      return new Transition(state, durationMs, m -> {
      });
    }

    private static void resetMultiProcessing(SlotInternals m) {
      m.ovenLight = false;
      m.itemInOven = false;
      m.sawRunning = false;
      m.turntablePosition = Turntable.VACUUM;
    }

    private static void resetHighBay(SlotInternals m) {
      m.itemOnCantilever = false;
      m.cranePosition = Crane.HOME;
    }
  }
}
