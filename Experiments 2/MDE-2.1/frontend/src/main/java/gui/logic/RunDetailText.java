/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.SimMachine;
import dtps.SimMachineState;
import dtps.Simulation;
import dtps.SimulationState;

import java.util.ArrayList;
import java.util.List;

/**
 * The texts and the order of a run's details (SRS SIM-5, SIM-7, MOD-7, PER-5). Plain Java
 * that also runs in the browser. Everything accepts {@code null} and values that have not
 * arrived yet: a nested component is drawn once before its inputs arrive.
 */
public class RunDetailText {

  /** The failure reason of a run that a user stopped (MOD-7). */
  public static final String STOPPED_BY_USER = "Stopped by user";

  /** The text a log's leading line ends with when older lines were dropped. */
  public static final String SKIPPED_SUFFIX = " lines skipped";

  /** The process of each slot (SRS Table 4.1), in the order of {@link SimulationForm#SLOT_KEYS}. */
  private static final String[] PROCESS_NAMES = {
      "sortItem", "takeItemOffSortingLine", "transportItem", "takeItemOffConveyorBelt", "handleItem", "insertItem"};

  /** The process names in line order; a test compares them with the backend's. */
  public static List<String> processNames() {
    List<String> names = new ArrayList<>();
    for (String name : PROCESS_NAMES) {
      names.add(name);
    }
    return names;
  }

  // ---- the run

  public static String modeText(Simulation run) {
    return run == null ? "" : SimulationList.modeText(run);
  }

  /** The id of the run, as text. */
  public static String idText(Simulation run) {
    return run == null || run.getSimulationId() == null ? "" : run.getSimulationId();
  }

  /**
   * The status summary: "Running for d s", "Completed in d s", "Failed after d s: reason" or
   * "Stopped by user after d s", d being the run's duration.
   */
  public static String summaryText(Simulation run) {
    if (run == null || run.getState() == null) {
      return "";
    }
    String seconds = run.getDuration() + " s";
    SimulationState state = run.getState();
    if (state == SimulationState.RUNNING) {
      return "Running for " + seconds;
    }
    if (state == SimulationState.FINISHED) {
      return "Completed in " + seconds;
    }
    String reason = run.getFailureReason() == null ? "" : run.getFailureReason();
    if (STOPPED_BY_USER.equals(reason)) {
      return "Stopped by user after " + seconds;
    }
    return reason.length() == 0 ? "Failed after " + seconds : "Failed after " + seconds + ": " + reason;
  }

  /** Whether the run works: only then can it be stopped. */
  public static boolean isRunning(Simulation run) {
    return run != null && run.getState() == SimulationState.RUNNING;
  }

  /** Whether the run has ended, finished or failed: only then can it be restarted. */
  public static boolean hasEnded(Simulation run) {
    return run != null && run.getState() != null && run.getState() != SimulationState.RUNNING;
  }

  // ---- the slots

  /**
   * The slot key of a slot, told by the process of its configuration; both grippers have the
   * machine name vacuumGripper. A slot whose configuration has not arrived has none.
   */
  public static String slotKey(SimMachine slot) {
    if (slot == null || !slot.getConfigGem().isPresent() || slot.getConfig().getProcessName() == null) {
      return "";
    }
    int index = lineIndex(slot);
    return index < 0 ? slot.getName() : SimulationForm.SLOT_KEYS[index];
  }

  private static int lineIndex(SimMachine slot) {
    if (slot == null || !slot.getConfigGem().isPresent()) {
      return -1;
    }
    String process = slot.getConfig().getProcessName();
    for (int i = 0; i < PROCESS_NAMES.length; i++) {
      if (PROCESS_NAMES[i].equals(process)) {
        return i;
      }
    }
    return -1;
  }

  /** A new list of the slots in line order; a slot of an unknown process goes last. */
  public static List<SimMachine> inLineOrder(List<SimMachine> slots) {
    List<SimMachine> sorted = new ArrayList<>();
    if (slots == null) {
      return sorted;
    }
    for (SimMachine slot : slots) {
      int position = 0;
      while (position < sorted.size() && !comesBefore(slot, sorted.get(position))) {
        position++;
      }
      sorted.add(position, slot);
    }
    return sorted;
  }

  private static boolean comesBefore(SimMachine a, SimMachine b) {
    return rank(a) < rank(b);
  }

  private static int rank(SimMachine slot) {
    int index = lineIndex(slot);
    return index < 0 ? PROCESS_NAMES.length : index;
  }

  /** Whether two lists hold the same slots in the same order. */
  public static boolean sameSlots(List<SimMachine> a, List<SimMachine> b) {
    if (a.size() != b.size()) {
      return false;
    }
    for (int i = 0; i < a.size(); i++) {
      if (a.get(i) != b.get(i)) {
        return false;
      }
    }
    return true;
  }

  /** "processed / total": the workpieces of its result, 0 before it has started, and those of the run. */
  public static String processedText(SimMachine slot, Simulation run) {
    int processed = 0;
    if (slot != null && slot.getResultGem().isPresent()) {
      processed = slot.getResult().getProcessedPackagesCount();
    }
    int total = 0;
    if (run != null && run.getConfigGem().isPresent()) {
      total = run.getConfig().getRedPackagesCount() + run.getConfig().getBluePackagesCount();
    }
    return processed + " / " + total;
  }

  public static String stateText(SimMachine slot) {
    return slot == null ? "" : stateText(slot.getCurrentState());
  }

  /** A state in readable form; written out, as the browser would print an enum's ordinal. */
  public static String stateText(SimMachineState state) {
    if (state == null) {
      return "";
    }
    if (state == SimMachineState.INIT) {
      return "INIT";
    }
    if (state == SimMachineState.ERROR) {
      return "ERROR";
    }
    if (state == SimMachineState.FINALIZING) {
      return "FINALIZING";
    }
    if (state == SimMachineState.DETECT_COLOR) {
      return "DETECT_COLOR";
    }
    if (state == SimMachineState.SORT_ITEM) {
      return "SORT_ITEM";
    }
    if (state == SimMachineState.ROTATE_ARM_LEFT) {
      return "ROTATE_ARM_LEFT";
    }
    if (state == SimMachineState.GRAB_ITEM) {
      return "GRAB_ITEM";
    }
    if (state == SimMachineState.ROTATE_ARM_RIGHT) {
      return "ROTATE_ARM_RIGHT";
    }
    if (state == SimMachineState.RELEASE_ITEM) {
      return "RELEASE_ITEM";
    }
    if (state == SimMachineState.TRANSPORT_ITEM) {
      return "TRANSPORT_ITEM";
    }
    if (state == SimMachineState.LOAD_OVEN) {
      return "LOAD_OVEN";
    }
    if (state == SimMachineState.BAKE) {
      return "BAKE";
    }
    if (state == SimMachineState.UNLOAD_OVEN) {
      return "UNLOAD_OVEN";
    }
    if (state == SimMachineState.TRANSFER_TO_TURNTABLE) {
      return "TRANSFER_TO_TURNTABLE";
    }
    if (state == SimMachineState.SAW) {
      return "SAW";
    }
    if (state == SimMachineState.TRANSFER_TO_CONVEYOR) {
      return "TRANSFER_TO_CONVEYOR";
    }
    if (state == SimMachineState.TRANSPORT_OUT) {
      return "TRANSPORT_OUT";
    }
    if (state == SimMachineState.RECEIVE_ITEM) {
      return "RECEIVE_ITEM";
    }
    if (state == SimMachineState.MOVE_TO_CONVEYOR) {
      return "MOVE_TO_CONVEYOR";
    }
    if (state == SimMachineState.PICK_ITEM) {
      return "PICK_ITEM";
    }
    if (state == SimMachineState.MOVE_TO_SLOT) {
      return "MOVE_TO_SLOT";
    }
    if (state == SimMachineState.STORE_ITEM) {
      return "STORE_ITEM";
    }
    return state == SimMachineState.RETURN_HOME ? "RETURN_HOME" : "";
  }

  // ---- the log

  /**
   * The log as the view renders it: at most {@link UiConstants#MAX_LOG_LINES} lines including
   * a first line {@code <n> lines skipped}. A log within the limit is returned as it is; a
   * longer one keeps its newest lines and counts the dropped ones into that first line.
   */
  public static String logText(String log) {
    if (log == null || log.length() == 0) {
      return "";
    }
    String[] lines = log.split("\n");
    if (lines.length <= UiConstants.MAX_LOG_LINES) {
      return log;
    }
    int skipped = 0;
    int first = 0;
    if (lines[0].endsWith(SKIPPED_SUFFIX)) {
      long counted = SimulationForm.parseWhole(lines[0].substring(0, lines[0].length() - SKIPPED_SUFFIX.length()));
      skipped = counted < 0 ? 0 : (int) counted;
      first = 1;
    }
    int keep = UiConstants.MAX_LOG_LINES - 1;
    int from = lines.length - keep;
    skipped = skipped + (from - first);
    String text = skipped + SKIPPED_SUFFIX;
    for (int i = from; i < lines.length; i++) {
      text = text + "\n" + lines[i];
    }
    return text;
  }

  /** The number of lines of a text. */
  public static int lineCount(String text) {
    return text == null || text.length() == 0 ? 0 : text.split("\n").length;
  }
}
