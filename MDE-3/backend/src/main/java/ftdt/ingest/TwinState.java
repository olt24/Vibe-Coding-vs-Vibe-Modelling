package ftdt.ingest;

import ftdt.MachineState;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * In-memory state of the six live twins. The MQTT callback thread writes while other threads
 * (the later flush) read, so every public method is synchronized and hands out copies only.
 */
@jsweet.lang.Erased
public final class TwinState {

  private final Map<String, TwinValues> machines = new LinkedHashMap<>();
  private final Set<String> changed = new HashSet<>();

  public TwinState() {
    for (String name : MachineCatalog.machines()) {
      machines.put(name, new TwinValues(name, MachineCatalog.typeOf(name).get()));
    }
  }

  /** A copy of the current values of a machine, or null if the name is not a machine. */
  public synchronized TwinValues get(String machineName) {
    TwinValues v = machines.get(machineName);
    return v == null ? null : v.copy();
  }

  /** Number of times the state of the machine changed its value; -1 for an unknown machine. */
  public synchronized int stateTransitions(String machineName) {
    TwinValues v = machines.get(machineName);
    return v == null ? -1 : v.stateTransitions;
  }

  public synchronized boolean isChanged(String machineName) {
    return changed.contains(machineName);
  }

  public synchronized void clearChanged(String machineName) {
    changed.remove(machineName);
  }

  /** Copies of all machines marked as changed, in process order; clears all markers. */
  public synchronized List<TwinValues> takeChanged() {
    List<TwinValues> out = new ArrayList<>();
    for (Map.Entry<String, TwinValues> e : machines.entrySet()) {
      if (changed.contains(e.getKey())) {
        out.add(e.getValue().copy());
      }
    }
    changed.clear();
    return out;
  }

  /**
   * Replaces the values of a machine by the given values (used to resume after a restart). The
   * machine is not marked as changed, because the live twin is restored by the caller.
   */
  public synchronized void restore(TwinValues values) {
    TwinValues live = machines.get(values.machineName());
    if (live == null) {
      return;
    }
    TwinValues copy = values.copy();
    machines.put(values.machineName(), copy);
    changed.remove(values.machineName());
  }

  /** The initial (default) values of a machine, a fresh copy; null for an unknown name. */
  public synchronized TwinValues initialValues(String machineName) {
    return MachineCatalog.typeOf(machineName).isPresent()
        ? new TwinValues(machineName, MachineCatalog.typeOf(machineName).get()) : null;
  }

  // ---- package-private: used by MessageProcessor, which holds this object's lock ----

  /** The live values of a machine; callers must hold the lock of this TwinState. */
  TwinValues live(String machineName) {
    return machines.get(machineName);
  }

  void markChanged(String machineName) {
    changed.add(machineName);
  }

  /** Sets the state and counts the transition if the value differs. */
  void setState(TwinValues v, MachineState newState) {
    if (v.state != newState) {
      v.state = newState;
      v.stateTransitions++;
    }
  }
}
