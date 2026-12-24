/* (c) https://github.com/MontiCore/monticore */

package ftdt.opt;

/**
 * The parameters of a run as the optimizer sees them: T (days, hours, minutes), the speed
 * multiplier s, the package generation interval g and the six machine power multipliers in process
 * order (SRS Table 1.2).
 */
@jsweet.lang.Erased
public final class RunVector {

  /** The number of machines. */
  public static final int MACHINES = 6;

  private final int days;
  private final int hours;
  private final int minutes;
  private final int speedMultiplier;
  private final double g;
  private final double[] m;

  public RunVector(int days, int hours, int minutes, int speedMultiplier, double g, double[] m) {
    if (m == null || m.length != MACHINES) {
      throw new IllegalArgumentException("Six machine power multipliers are needed");
    }
    this.days = days;
    this.hours = hours;
    this.minutes = minutes;
    this.speedMultiplier = speedMultiplier;
    this.g = g;
    this.m = m.clone();
  }

  public int getDays() {
    return days;
  }

  public int getHours() {
    return hours;
  }

  public int getMinutes() {
    return minutes;
  }

  public int getSpeedMultiplier() {
    return speedMultiplier;
  }

  public double getG() {
    return g;
  }

  /** The multiplier of the machine with the given index in process order. */
  public double getM(int machine) {
    return m[machine];
  }

  /** T in hours. */
  public double totalHours() {
    return (days * 1440.0 + hours * 60.0 + minutes) / 60.0;
  }

  /**
   * The vector of the distance computation: g and the multipliers of SortingLine01,
   * ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01 and HighBay01, in this
   * order (SRS OPT-3), which is not the process order.
   */
  public static double[] distanceVector(double g, double[] processOrder) {
    return new double[] {g, processOrder[0], processOrder[2], processOrder[3], processOrder[1],
        processOrder[4], processOrder[5]};
  }
}
