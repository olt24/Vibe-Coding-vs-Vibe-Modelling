package ftdt.sim;

import ftdt.Colour;
import ftdt.FtdtManager;
import ftdt.SimPackage;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

/**
 * Keeps at most {@link SimConstants#MAX_PACKETS} {@link SimPackage} objects, always the packages
 * with the highest IDs. A sync touches only that window: it creates missing objects, sets only
 * the attributes that changed and deletes objects that fell out of the window, so its cost does
 * not depend on how many packages a long run has created.
 */
@jsweet.lang.Erased
public final class SimPackageMirror implements PackageMirror {

  private final Map<Integer, SimPackage> objects = new HashMap<>();
  private int lastSyncWrites;

  /** Number of creations, attribute changes and deletions of the last sync (for tests). */
  public synchronized int lastSyncWrites() {
    return lastSyncWrites;
  }

  @Override
  public synchronized void clear() {
    for (SimPackage p : new ArrayList<>(FtdtManager.getSimPackageList())) {
      FtdtManager.deleteSimPackage(p.getGemId());
    }
    objects.clear();
  }

  @Override
  public synchronized void sync(SimulationEngine engine) {
    lastSyncWrites = 0;
    List<Package> all = engine.packages();
    int first = Math.max(0, all.size() - SimConstants.MAX_PACKETS);
    String completedMachine = SimConstants.MACHINES.get(MachineModel.HIGH_BAY);
    for (int i = first; i < all.size(); i++) {
      Package p = all.get(i);
      boolean completed = p.isCompleted();
      int holder = engine.holderOf(p);
      SimPackage object = objects.get(p.id());
      String machine;
      if (completed) {
        machine = completedMachine;
      } else if (holder >= 0) {
        machine = SimConstants.MACHINES.get(holder);
      } else if (object != null) {
        machine = object.getMachineName();
      } else {
        machine = SimConstants.MACHINES.get(0);
      }
      int progress = completed ? 100 : (int) Math.round(p.transfers() * 100.0 / 6.0);
      if (object == null) {
        object = FtdtManager.simPackageBuilder().packageId((long) p.id()).colour(colour(p))
            .machineName(machine).progressPercent(progress).completed(completed).build().get();
        objects.put(p.id(), object);
        lastSyncWrites++;
        continue;
      }
      if (!machine.equals(object.getMachineName())) {
        object.setMachineName(machine);
        lastSyncWrites++;
      }
      if (object.getProgressPercent() != progress) {
        object.setProgressPercent(progress);
        lastSyncWrites++;
      }
      if (object.isCompleted() != completed) {
        object.setCompleted(completed);
        lastSyncWrites++;
      }
    }
    Iterator<Map.Entry<Integer, SimPackage>> it = objects.entrySet().iterator();
    while (it.hasNext()) {
      Map.Entry<Integer, SimPackage> entry = it.next();
      if (entry.getKey() < first) {
        FtdtManager.deleteSimPackage(entry.getValue().getGemId());
        it.remove();
        lastSyncWrites++;
      }
    }
  }

  private static Colour colour(Package p) {
    switch (p.colour()) {
      case RED:
        return Colour.RED;
      case BLUE:
        return Colour.BLUE;
      default:
        return Colour.WHITE;
    }
  }
}
