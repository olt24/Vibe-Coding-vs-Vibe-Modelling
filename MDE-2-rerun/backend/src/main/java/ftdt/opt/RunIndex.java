package ftdt.opt;

import jsweet.lang.Erased;

import java.util.List;
import java.util.Map;
import java.util.TreeMap;

/**
 * What the optimization needs of every stored run, held in memory so that a computation reads no run
 * (PER-4). Safe for use by several threads.
 */
@Erased
public final class RunIndex {

  /*
   * Where the multipliers of the vector of OPT-3 step 2 stand in process order: SortingLine01,
   * ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01.
   */
  private static final int[] VECTOR_ORDER = {0, 2, 3, 1, 4, 5};

  /**
   * A stored run.
   *
   * @param vector g and the six multipliers in the order of OPT-3 step 2, in whole tenths
   * @param hours  the configured duration T
   */
  public record Entry(long runId, int[] vector, int generatedPackages, double totalEnergy, double hours) {

    /**
     * @param multipliers     the power multiplier of each machine, in process order
     * @param durationMinutes the configured duration T
     */
    public static Entry of(long runId, double interval, List<Double> multipliers, int generatedPackages,
                           double totalEnergy, long durationMinutes) {
      if (durationMinutes <= 0) {
        throw new IllegalArgumentException("Run " + runId + " has no duration: " + durationMinutes);
      }
      return new Entry(runId, vectorOf(interval, multipliers), generatedPackages, totalEnergy,
          durationMinutes / 60.0);
    }
  }

  private static final RunIndex SHARED = new RunIndex();

  private final Map<Long, Entry> entries = new TreeMap<>();
  /** The entries in the order of their IDs, or null after a change. */
  private Entry[] ordered;

  /** The index of the application. */
  public static RunIndex shared() {
    return SHARED;
  }

  /** The vector of OPT-3 step 2. All values have one decimal, so whole tenths hold them exactly. */
  static int[] vectorOf(double interval, List<Double> multipliers) {
    if (multipliers.size() != VECTOR_ORDER.length) {
      throw new IllegalArgumentException("One multiplier per machine is needed: " + multipliers);
    }
    int[] vector = new int[1 + VECTOR_ORDER.length];
    vector[0] = tenths(interval);
    for (int i = 0; i < VECTOR_ORDER.length; i++) {
      vector[1 + i] = tenths(multipliers.get(VECTOR_ORDER[i]));
    }
    return vector;
  }

  private static int tenths(double value) {
    return (int) Math.round(value * 10);
  }

  /** Adds a run, or replaces what is held of it. */
  public synchronized void put(Entry entry) {
    entries.put(entry.runId(), entry);
    ordered = null;
  }

  public synchronized void clear() {
    entries.clear();
    ordered = null;
  }

  /** All entries, by ascending run ID. The array must not be changed. */
  synchronized Entry[] byRunId() {
    if (ordered == null) {
      ordered = entries.values().toArray(new Entry[0]);
    }
    return ordered;
  }

  public synchronized int size() {
    return entries.size();
  }
}
