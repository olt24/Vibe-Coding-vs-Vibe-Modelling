/* (c) https://github.com/MontiCore/monticore */

package ftdt.ingest;

import ftdt.MachineState;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Consumer;

/**
 * In-memory state of the six machines of SRS Table 1.2, in process order. One writer (the message
 * callback) and one reader (the flush) may use it at the same time: every machine has its own
 * lock and readers only ever see copies.
 */
@jsweet.lang.Erased
public final class TwinState {

  /** A machine record with its bookkeeping, guarded by its own monitor. */
  private static final class Entry {
    final MachineRecord record;
    long stateTransitions;
    boolean changed;

    Entry(MachineRecord record) {
      this.record = record;
    }
  }

  private final Map<String, Entry> machines = new LinkedHashMap<>();

  public TwinState() {
    for (String name : MachineCatalog.machineNames()) {
      MachineType type = MachineCatalog.typeOf(name).get();
      machines.put(name, new Entry(new MachineRecord(name, type)));
    }
  }

  /**
   * Applies an accepted message to a machine: runs the change, sets the timestamp to the arrival
   * time, counts a change of the state and marks the machine as changed.
   */
  void update(String machineName, LocalDateTime arrival, Consumer<MachineRecord> change) {
    Entry entry = machines.get(machineName);
    synchronized (entry) {
      MachineState before = entry.record.state;
      change.accept(entry.record);
      entry.record.timestamp = arrival;
      if (entry.record.state != before) {
        entry.stateTransitions++;
      }
      entry.changed = true;
    }
  }

  /**
   * Loads the values of a machine from a stored snapshot at start-up: state, timestamp and all
   * attributes. This is not a change: no state change is counted and the machine is not marked
   * as changed.
   */
  public void restore(String machineName, MachineRecord source) {
    if (!machineName.equals(source.getMachineName())) {
      throw new IllegalArgumentException("Record of " + source.getMachineName()
          + " cannot restore " + machineName);
    }
    Entry entry = machines.get(machineName);
    if (entry == null) {
      throw new IllegalArgumentException("Unknown machine " + machineName);
    }
    synchronized (entry) {
      entry.record.assignFrom(source);
    }
  }

  /** A copy of the current values of a machine. */
  public MachineRecord get(String machineName) {
    Entry entry = machines.get(machineName);
    synchronized (entry) {
      return entry.record.copy();
    }
  }

  /** How often the state of the machine has changed its value. */
  public long getStateTransitions(String machineName) {
    Entry entry = machines.get(machineName);
    synchronized (entry) {
      return entry.stateTransitions;
    }
  }

  /**
   * Copies of all machines that were updated since the last call, in process order; clears the
   * marker of those machines.
   */
  public List<MachineRecord> drainChanged() {
    List<MachineRecord> result = new ArrayList<>();
    for (Entry entry : machines.values()) {
      synchronized (entry) {
        if (entry.changed) {
          entry.changed = false;
          result.add(entry.record.copy());
        }
      }
    }
    return result;
  }
}
