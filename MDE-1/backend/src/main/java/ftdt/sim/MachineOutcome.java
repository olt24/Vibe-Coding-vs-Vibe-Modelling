/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

import ftdt.ingest.MachineCatalog;

/** The stored result of one machine for a finished run (SRS Table 5.1). */
@jsweet.lang.Erased
public final class MachineOutcome {

  private final String machineName;
  private final double energy;
  private final int overheatingCounter;
  private final int processedSteps;

  public MachineOutcome(String machineName, double energy, int overheatingCounter,
      int processedSteps) {
    if (!MachineCatalog.isKnownMachine(machineName)) {
      throw new IllegalArgumentException("Unknown machine " + machineName);
    }
    if (energy < 0 || overheatingCounter < 0 || processedSteps < 0) {
      throw new IllegalArgumentException("Results of " + machineName + " must not be negative");
    }
    this.machineName = machineName;
    this.energy = energy;
    this.overheatingCounter = overheatingCounter;
    this.processedSteps = processedSteps;
  }

  public String getMachineName() {
    return machineName;
  }

  /** Energy in Wh. */
  public double getEnergy() {
    return energy;
  }

  public int getOverheatingCounter() {
    return overheatingCounter;
  }

  public int getProcessedSteps() {
    return processedSteps;
  }
}
