/* (c) https://github.com/MontiCore/monticore */

package ftdt.opt;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * An in-memory list of the stored runs for the optimizer (SRS OPT-3, PER-4): id, parameter
 * vector, generated packages, total energy and T. It is loaded when the application starts and
 * updated when a run is created and finished. All methods are synchronized; the optimizer works
 * on a snapshot.
 */
@jsweet.lang.Erased
public final class RunIndex {

  private static final RunIndex SHARED = new RunIndex();

  private final List<IndexEntry> entries = new ArrayList<>();
  private final Map<Long, IndexEntry> byId = new HashMap<>();

  /** The index of the application. */
  public static RunIndex shared() {
    return SHARED;
  }

  /** Adds an entry; an entry with the same run id is replaced. */
  public synchronized void add(IndexEntry entry) {
    IndexEntry old = byId.put(entry.getRunId(), entry);
    if (old != null) {
      entries.remove(old);
    }
    entries.add(entry);
  }

  /** Sets the results of a finished run; false if the run is not in the index. */
  public synchronized boolean update(long runId, int generatedPackages, double totalEnergy) {
    IndexEntry entry = byId.get(runId);
    if (entry == null) {
      return false;
    }
    entry.setResults(generatedPackages, totalEnergy);
    return true;
  }

  public synchronized IndexEntry get(long runId) {
    return byId.get(runId);
  }

  public synchronized int size() {
    return entries.size();
  }

  public synchronized void clear() {
    entries.clear();
    byId.clear();
  }

  /** A copy of the entries, for the computation. */
  public synchronized IndexEntry[] snapshot() {
    return entries.toArray(new IndexEntry[0]);
  }
}
