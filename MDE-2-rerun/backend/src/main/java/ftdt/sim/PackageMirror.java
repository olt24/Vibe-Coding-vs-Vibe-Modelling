package ftdt.sim;

import ftdt.FtdtManager;
import ftdt.SimPackage;
import ftdt.ingest.MachineCatalog;
import jsweet.lang.Erased;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Keeps the most recent {@link SimConstants#MAX_PACKETS} packages of a run as {@code SimPackage}
 * objects, so that views can follow them (SIM-8). Older ones are removed, so that a long run does
 * not grow the database. One mirror belongs to one run.
 */
@Erased
public final class PackageMirror {

  /** Where a completed package is shown. */
  private static final String COMPLETED_AT = "HighBay01";

  /** The object of each tracked package by package ID, oldest first. */
  private final Map<Long, SimPackage> mirrored = new LinkedHashMap<>();

  /** Removes every tracked package, of this or an earlier run. */
  public static void deleteAll() {
    // the objects are held until deleted: the manager's delete fails for one it has let go
    List<SimPackage> all = new ArrayList<>(FtdtManager.getSimPackageList());
    all.forEach(shown -> FtdtManager.deleteSimPackage(shown.getGemId()));
  }

  /** Brings the objects up to date with the packages of the engine; only changes are written. */
  void update(SimulationEngine engine) {
    List<Package> all = engine.packages();
    List<Package> recent = all.subList(Math.max(0, all.size() - SimConstants.MAX_PACKETS), all.size());
    if (recent.isEmpty()) {
      return;
    }
    long oldest = recent.get(0).id();
    Iterator<Map.Entry<Long, SimPackage>> tracked = mirrored.entrySet().iterator();
    while (tracked.hasNext()) {
      Map.Entry<Long, SimPackage> entry = tracked.next();
      if (entry.getKey() < oldest) {
        FtdtManager.deleteSimPackage(entry.getValue().getGemId());
        tracked.remove();
      }
    }

    Map<Long, String> holders = new HashMap<>();
    for (String machine : MachineCatalog.machineNames()) {
      engine.packageAt(machine).ifPresent(p -> holders.put(p.id(), machine));
    }
    for (Package p : recent) {
      // a package that is not completed is held by a machine
      String machine = p.isCompleted() ? COMPLETED_AT : holders.get(p.id());
      int progress = p.isCompleted() ? 100 : (int) Math.round(p.transfers() * 100.0 / MachineModel.EDGES.size());
      SimPackage shown = mirrored.get(p.id());
      if (shown == null) {
        mirrored.put(p.id(), FtdtManager.simPackageBuilder()
            .packageId(p.id())
            .colour(p.colour())
            .machineName(machine)
            .progressPercent(progress)
            .completed(p.isCompleted())
            .build()
            .orElseThrow());
        continue;
      }
      if (!shown.getMachineName().equals(machine)) {
        shown.setMachineName(machine);
      }
      if (shown.getProgressPercent() != progress) {
        shown.setProgressPercent(progress);
      }
      if (shown.isCompleted() != p.isCompleted()) {
        shown.setCompleted(p.isCompleted());
      }
    }
  }
}
