package ftdt.ingest;

import ftdt.MachineState;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.function.Predicate;

/**
 * The in-memory state of the six machines. Thread-safe: the thread that applies messages and the
 * threads that read only meet in the synchronized methods, and readers only receive copies.
 */
public final class TwinState {

  private final Map<String, MachineValues> machines = new HashMap<>();
  private final Map<String, Integer> stateTransitions = new HashMap<>();
  private final Set<String> changed = new HashSet<>();

  public TwinState() {
    for (String machineName : MachineCatalog.machineNames()) {
      machines.put(machineName, initialValues(machineName));
      stateTransitions.put(machineName, 0);
    }
  }

  private static MachineValues initialValues(String machineName) {
    return switch (MachineCatalog.typeOf(machineName).orElseThrow()) {
      case SortingLine -> new MachineValues.SortingLine(machineName);
      case VacuumGripper -> new MachineValues.VacuumGripper(machineName);
      case ConveyorBelt -> new MachineValues.ConveyorBelt(machineName);
      case MultiProcessing -> new MachineValues.MultiProcessing(machineName);
      case HighBay -> new MachineValues.HighBay(machineName);
    };
  }

  /** A copy of the current values of a machine of Table 1.2. */
  public synchronized MachineValues values(String machineName) {
    return machine(machineName).copy();
  }

  /** A copy of the values if the machine changed since the previous call, otherwise empty. */
  public synchronized Optional<MachineValues> takeChanged(String machineName) {
    MachineValues machine = machine(machineName);
    return changed.remove(machineName) ? Optional.of(machine.copy()) : Optional.empty();
  }

  /**
   * Replaces the values of a machine with stored ones, as after a restart. This is neither a state
   * transition nor a change to be read.
   */
  public synchronized void resume(MachineValues values) {
    String machineName = values.getMachineName();
    if (machine(machineName).getClass() != values.getClass()) {
      throw new IllegalArgumentException("Values of the wrong machine type for " + machineName);
    }
    machines.put(machineName, values.copy());
    changed.remove(machineName);
  }

  /** Reports a machine as changed again, for a reader that could not use what it took. */
  public synchronized void markChanged(String machineName) {
    machine(machineName);
    changed.add(machineName);
  }

  /** How often the {@code state} of a machine has changed. */
  public synchronized int stateTransitions(String machineName) {
    machine(machineName);
    return stateTransitions.get(machineName);
  }

  /**
   * Applies one message to a machine. If the change accepts the message, the timestamp, the
   * transition counter and the changed marker are updated.
   *
   * @param change modifies the values and tells whether the message is accepted; it must not
   *     modify anything when it returns false or throws
   */
  synchronized boolean update(String machineName, LocalDateTime arrival, Predicate<MachineValues> change) {
    MachineValues machine = machine(machineName);
    MachineState before = machine.state;
    if (!change.test(machine)) {
      return false;
    }
    machine.timestamp = arrival;
    if (machine.state != before) {
      stateTransitions.merge(machineName, 1, Integer::sum);
    }
    changed.add(machineName);
    return true;
  }

  private MachineValues machine(String machineName) {
    MachineValues machine = machines.get(machineName);
    if (machine == null) {
      throw new IllegalArgumentException("Unknown machine: " + machineName);
    }
    return machine;
  }
}
