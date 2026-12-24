package ftdt.sim;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * The parameters of a run (SRS Table 3.2) as plain values: the simulated duration split into
 * days, hours and minutes, the speed multiplier s, the package generation interval g in simulated
 * minutes and the six machine power multipliers in process order (Table 1.2).
 */
@jsweet.lang.Erased
public final class RunParameters {

  private final int simulationDays;
  private final int simulationHours;
  private final int simulationMinutes;
  private final int speedMultiplier;
  private final double packageGenerationInterval;
  private final List<Double> machinePowerMultipliers;

  /**
   * @param machinePowerMultipliers one multiplier per machine in process order
   * @throws IllegalArgumentException if there are not exactly six multipliers
   */
  public RunParameters(int simulationDays, int simulationHours, int simulationMinutes,
      int speedMultiplier, double packageGenerationInterval, List<Double> machinePowerMultipliers) {
    if (machinePowerMultipliers == null
        || machinePowerMultipliers.size() != SimConstants.MACHINES.size()) {
      throw new IllegalArgumentException("Exactly " + SimConstants.MACHINES.size()
          + " machine power multipliers are needed, one per machine in process order");
    }
    this.simulationDays = simulationDays;
    this.simulationHours = simulationHours;
    this.simulationMinutes = simulationMinutes;
    this.speedMultiplier = speedMultiplier;
    this.packageGenerationInterval = packageGenerationInterval;
    this.machinePowerMultipliers = Collections.unmodifiableList(
        new ArrayList<>(machinePowerMultipliers));
  }

  public int simulationDays() {
    return simulationDays;
  }

  public int simulationHours() {
    return simulationHours;
  }

  public int simulationMinutes() {
    return simulationMinutes;
  }

  public int speedMultiplier() {
    return speedMultiplier;
  }

  public double packageGenerationInterval() {
    return packageGenerationInterval;
  }

  /** The six multipliers in process order. */
  public List<Double> machinePowerMultipliers() {
    return machinePowerMultipliers;
  }

  /** The simulated duration T in minutes. */
  public long totalMinutes() {
    return simulationDays * 1440L + simulationHours * 60L + simulationMinutes;
  }
}
