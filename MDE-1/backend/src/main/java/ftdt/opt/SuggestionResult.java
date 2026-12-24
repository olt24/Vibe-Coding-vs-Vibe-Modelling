/* (c) https://github.com/MontiCore/monticore */

package ftdt.opt;

/**
 * The best candidate for one goal (SRS OPT-3 step 4): its parameters, T and s of the run, and its
 * predictions.
 */
@jsweet.lang.Erased
public final class SuggestionResult {

  private final Objective objective;
  private final int days;
  private final int hours;
  private final int minutes;
  private final int speedMultiplier;
  private final double g;
  private final double[] m;
  private final double packagesPerHour;
  private final double energyPerHour;
  private final double energyPerPackage;

  SuggestionResult(Objective objective, RunVector run, double g, double[] m,
      double packagesPerHour, double energyPerHour, double energyPerPackage) {
    this.objective = objective;
    this.days = run.getDays();
    this.hours = run.getHours();
    this.minutes = run.getMinutes();
    this.speedMultiplier = run.getSpeedMultiplier();
    this.g = g;
    this.m = m.clone();
    this.packagesPerHour = packagesPerHour;
    this.energyPerHour = energyPerHour;
    this.energyPerPackage = energyPerPackage;
  }

  public Objective getObjective() {
    return objective;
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

  public double getPredictedPackagesPerHour() {
    return packagesPerHour;
  }

  public double getPredictedEnergyPerHour() {
    return energyPerHour;
  }

  public double getPredictedEnergyPerPackage() {
    return energyPerPackage;
  }
}
