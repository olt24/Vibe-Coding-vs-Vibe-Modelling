/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

import ftdt.ingest.MachineCatalog;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * The parameters of a simulation run (SRS Table 3.2): the duration as days, hours and minutes,
 * the speed multiplier s, the package generation interval g in minutes and the six machine power
 * multipliers m in process order. Plain Java; the ranges are checked by the run control, this
 * class only checks that the shape is complete.
 */
@jsweet.lang.Erased
public final class RunParameters {

  private final int simulationDays;
  private final int simulationHours;
  private final int simulationMinutes;
  private final int speedMultiplier;
  private final double packageGenerationInterval;
  private final List<Double> machinePowerMultipliers;

  public RunParameters(int simulationDays, int simulationHours, int simulationMinutes,
      int speedMultiplier, double packageGenerationInterval, List<Double> machinePowerMultipliers) {
    if (machinePowerMultipliers == null
        || machinePowerMultipliers.size() != MachineCatalog.machineNames().size()) {
      throw new IllegalArgumentException("Exactly " + MachineCatalog.machineNames().size()
          + " machine power multipliers are required, in process order");
    }
    for (Double multiplier : machinePowerMultipliers) {
      if (multiplier == null) {
        throw new IllegalArgumentException("A machine power multiplier is missing");
      }
    }
    this.simulationDays = simulationDays;
    this.simulationHours = simulationHours;
    this.simulationMinutes = simulationMinutes;
    this.speedMultiplier = speedMultiplier;
    this.packageGenerationInterval = packageGenerationInterval;
    this.machinePowerMultipliers = Collections.unmodifiableList(
        new ArrayList<>(machinePowerMultipliers));
  }

  public int getSimulationDays() {
    return simulationDays;
  }

  public int getSimulationHours() {
    return simulationHours;
  }

  public int getSimulationMinutes() {
    return simulationMinutes;
  }

  public int getSpeedMultiplier() {
    return speedMultiplier;
  }

  public double getPackageGenerationInterval() {
    return packageGenerationInterval;
  }

  /** The six multipliers in process order, not modifiable. */
  public List<Double> getMachinePowerMultipliers() {
    return machinePowerMultipliers;
  }
}
