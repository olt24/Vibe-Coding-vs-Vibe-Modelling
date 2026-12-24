package ftdt.opt;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * In-memory index of the stored runs for the optimization (SRS OPT-3): for each run its ID, its
 * vector, its generated packages, its total energy and T in hours. It is loaded at start-up and
 * kept current by {@code RunStore.createRun} and {@code RunStore.finishRun}. Every stored run
 * counts, finished or not. The process-wide instance is shared; tests that need a defined
 * content call {@link #clear()}.
 */
@jsweet.lang.Erased
public final class RunIndex {

  /** One indexed run; immutable, an update replaces the entry. */
  public static final class Entry {
    public final long runId;
    /** g, then the six multipliers in vector order. */
    public final double[] vector;
    public final int generatedPackages;
    public final double totalEnergy;
    public final double tHours;

    public Entry(long runId, double[] vector, int generatedPackages, double totalEnergy,
        double tHours) {
      this.runId = runId;
      this.vector = vector;
      this.generatedPackages = generatedPackages;
      this.totalEnergy = totalEnergy;
      this.tHours = tHours;
    }
  }

  private static final RunIndex INSTANCE = new RunIndex();

  private final Map<Long, Entry> entries = new LinkedHashMap<>();

  public RunIndex() {
  }

  /** The process-wide index. */
  public static RunIndex instance() {
    return INSTANCE;
  }

  /** Adds a run, or replaces the entry with the same ID. */
  public synchronized void put(long runId, RunVector vector, int generatedPackages,
      double totalEnergy) {
    entries.put(runId,
        new Entry(runId, vector.distanceVector(), generatedPackages, totalEnergy,
            vector.tHours()));
  }

  /** Sets the results of an indexed run; returns false if the run is not indexed. */
  public synchronized boolean update(long runId, int generatedPackages, double totalEnergy) {
    Entry old = entries.get(runId);
    if (old == null) {
      return false;
    }
    entries.put(runId,
        new Entry(runId, old.vector, generatedPackages, totalEnergy, old.tHours));
    return true;
  }

  /** A copy of the entries, in insertion order. */
  public synchronized List<Entry> snapshot() {
    return new ArrayList<>(entries.values());
  }

  public synchronized int size() {
    return entries.size();
  }

  public synchronized void clear() {
    entries.clear();
  }
}
