/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

/** The progress and the live statistics of a run at one moment (SRS SIM-7). */
@jsweet.lang.Erased
public final class RunProgress {

  private final long elapsedSimSeconds;
  private final long totalSimSeconds;
  private final int expectedPackages;
  private final int generatedPackages;
  private final int completedPackages;
  private final int overheatingEvents;
  private final int packagesRed;
  private final int packagesBlue;
  private final int packagesWhite;
  private final double averageLeadTimeSeconds;
  private final double realThroughput;

  public RunProgress(long elapsedSimSeconds, long totalSimSeconds, int expectedPackages,
      int generatedPackages, int completedPackages, int overheatingEvents, int packagesRed,
      int packagesBlue, int packagesWhite, double averageLeadTimeSeconds, double realThroughput) {
    this.elapsedSimSeconds = elapsedSimSeconds;
    this.totalSimSeconds = totalSimSeconds;
    this.expectedPackages = expectedPackages;
    this.generatedPackages = generatedPackages;
    this.completedPackages = completedPackages;
    this.overheatingEvents = overheatingEvents;
    this.packagesRed = packagesRed;
    this.packagesBlue = packagesBlue;
    this.packagesWhite = packagesWhite;
    this.averageLeadTimeSeconds = averageLeadTimeSeconds;
    this.realThroughput = realThroughput;
  }

  public long getElapsedSimSeconds() {
    return elapsedSimSeconds;
  }

  public long getTotalSimSeconds() {
    return totalSimSeconds;
  }

  public int getExpectedPackages() {
    return expectedPackages;
  }

  public int getGeneratedPackages() {
    return generatedPackages;
  }

  public int getCompletedPackages() {
    return completedPackages;
  }

  public int getOverheatingEvents() {
    return overheatingEvents;
  }

  public int getPackagesRed() {
    return packagesRed;
  }

  public int getPackagesBlue() {
    return packagesBlue;
  }

  public int getPackagesWhite() {
    return packagesWhite;
  }

  public double getAverageLeadTimeSeconds() {
    return averageLeadTimeSeconds;
  }

  public double getRealThroughput() {
    return realThroughput;
  }
}
