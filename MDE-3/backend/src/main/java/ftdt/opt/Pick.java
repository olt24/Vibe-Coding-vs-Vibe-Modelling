package ftdt.opt;

/** The best candidate for one goal with its predictions (SRS OPT-3 step 4). */
@jsweet.lang.Erased
public final class Pick {

  public final OptimizationGoal goal;
  public final RunVector vector;
  public final double packagesPerHour;
  public final double energyPerHour;
  public final double energyPerPackage;

  public Pick(OptimizationGoal goal, RunVector vector, double packagesPerHour,
      double energyPerHour, double energyPerPackage) {
    this.goal = goal;
    this.vector = vector;
    this.packagesPerHour = packagesPerHour;
    this.energyPerHour = energyPerHour;
    this.energyPerPackage = energyPerPackage;
  }
}
