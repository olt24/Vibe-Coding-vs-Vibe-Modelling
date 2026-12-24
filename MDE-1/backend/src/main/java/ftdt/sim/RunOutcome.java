/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

import ftdt.ingest.MachineCatalog;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * The results of a finished run that are stored (SRS Table 5.1). Values that are only needed live
 * (completed packages, packages per colour, average lead time, energy per package) are not part
 * of it. Plain Java, so the engine of later steps can fill it without generated types.
 */
@jsweet.lang.Erased
public final class RunOutcome {

  private final int expectedPackages;
  private final int generatedPackages;
  private final int estimatedThroughput;
  private final double realThroughput;
  private final int estimatedTimePerPackage;
  private final double realTimePerPackage;
  private final List<Integer> packagesPerHour;
  private final double totalEnergy;
  private final List<Double> energySeries;
  private final List<MachineOutcome> machines;

  public RunOutcome(int expectedPackages, int generatedPackages, int estimatedThroughput,
      double realThroughput, int estimatedTimePerPackage, double realTimePerPackage,
      List<Integer> packagesPerHour, double totalEnergy, List<Double> energySeries,
      List<MachineOutcome> machines) {
    if (packagesPerHour == null || energySeries == null) {
      throw new IllegalArgumentException("Packages per hour and the energy series are required");
    }
    List<String> names = MachineCatalog.machineNames();
    if (machines == null || machines.size() != names.size()) {
      throw new IllegalArgumentException("Exactly " + names.size()
          + " machine results are required, in process order");
    }
    for (int i = 0; i < names.size(); i++) {
      if (machines.get(i) == null || !names.get(i).equals(machines.get(i).getMachineName())) {
        throw new IllegalArgumentException("Machine result " + i + " must be for " + names.get(i));
      }
    }
    this.expectedPackages = expectedPackages;
    this.generatedPackages = generatedPackages;
    this.estimatedThroughput = estimatedThroughput;
    this.realThroughput = realThroughput;
    this.estimatedTimePerPackage = estimatedTimePerPackage;
    this.realTimePerPackage = realTimePerPackage;
    this.packagesPerHour = Collections.unmodifiableList(new ArrayList<>(packagesPerHour));
    this.totalEnergy = totalEnergy;
    this.energySeries = Collections.unmodifiableList(new ArrayList<>(energySeries));
    this.machines = Collections.unmodifiableList(new ArrayList<>(machines));
  }

  public int getExpectedPackages() {
    return expectedPackages;
  }

  public int getGeneratedPackages() {
    return generatedPackages;
  }

  public int getEstimatedThroughput() {
    return estimatedThroughput;
  }

  public double getRealThroughput() {
    return realThroughput;
  }

  public int getEstimatedTimePerPackage() {
    return estimatedTimePerPackage;
  }

  public double getRealTimePerPackage() {
    return realTimePerPackage;
  }

  public List<Integer> getPackagesPerHour() {
    return packagesPerHour;
  }

  public double getTotalEnergy() {
    return totalEnergy;
  }

  public List<Double> getEnergySeries() {
    return energySeries;
  }

  /** The six machine results in process order. */
  public List<MachineOutcome> getMachines() {
    return machines;
  }
}
