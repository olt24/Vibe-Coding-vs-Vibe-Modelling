/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

import java.util.ArrayList;
import java.util.List;

/**
 * A package of the active run as it is shown (SRS SIM-8): identifier, colour, the machine holding
 * it and the progress along the package path. Immutable copy of the engine's package at one
 * moment.
 */
@jsweet.lang.Erased
public final class PackageSnapshot {

  /** The number of transfers of a package along the path (progress = transfers / 6). */
  public static final int PATH_TRANSFERS = 6;

  private final long packageId;
  private final PackageColour colour;
  private final String machineName;
  private final int progressPercent;
  private final boolean completed;

  public PackageSnapshot(long packageId, PackageColour colour, String machineName,
      int progressPercent, boolean completed) {
    this.packageId = packageId;
    this.colour = colour;
    this.machineName = machineName;
    this.progressPercent = progressPercent;
    this.completed = completed;
  }

  public long getPackageId() {
    return packageId;
  }

  public PackageColour getColour() {
    return colour;
  }

  /** The machine holding the package; HighBay01 (the last machine) once it is completed. */
  public String getMachineName() {
    return machineName;
  }

  public int getProgressPercent() {
    return progressPercent;
  }

  public boolean isCompleted() {
    return completed;
  }

  /**
   * The snapshots of the most recent packages of the engine, at most {@code max}, ordered by
   * increasing identifier.
   */
  public static List<PackageSnapshot> latest(SimulationEngine engine, int max) {
    List<LinePackage> all = engine.getPackages();
    int from = Math.max(0, all.size() - max);
    List<PackageSnapshot> result = new ArrayList<>();
    String last = engine.getMachineName(engine.getMachineCount() - 1);
    for (int i = from; i < all.size(); i++) {
      LinePackage p = all.get(i);
      String machine;
      int percent;
      if (p.isCompleted()) {
        machine = last;
        percent = 100;
      } else {
        machine = engine.getMachineName(p.getHolder() < 0 ? 0 : p.getHolder());
        percent = Math.min(100, p.getTransfers() * 100 / PATH_TRANSFERS);
      }
      result.add(new PackageSnapshot(p.getId(), p.getColour(), machine, percent, p.isCompleted()));
    }
    return result;
  }
}
