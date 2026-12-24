package ftdt.sim;

/**
 * The status of run control as shown to the UI: the attributes of the SimulationService singleton.
 * A plain value holder; the controller keeps one and hands copies to the sink.
 */
@jsweet.lang.Erased
public final class RunStatus {

  public boolean runActive;
  public long activeRunId;
  public String statusMessage = "";
  public long elapsedSimSeconds;
  public long totalSimSeconds;
  public int expectedPackages;
  public int generatedPackages;
  public int completedPackages;
  public int overheatingEvents;
  public int packagesRed;
  public int packagesBlue;
  public int packagesWhite;
  public double averageLeadTimeSeconds;
  public double realThroughput;
  public long lastEndedRunId;

  public RunStatus copy() {
    RunStatus c = new RunStatus();
    c.runActive = runActive;
    c.activeRunId = activeRunId;
    c.statusMessage = statusMessage;
    c.elapsedSimSeconds = elapsedSimSeconds;
    c.totalSimSeconds = totalSimSeconds;
    c.expectedPackages = expectedPackages;
    c.generatedPackages = generatedPackages;
    c.completedPackages = completedPackages;
    c.overheatingEvents = overheatingEvents;
    c.packagesRed = packagesRed;
    c.packagesBlue = packagesBlue;
    c.packagesWhite = packagesWhite;
    c.averageLeadTimeSeconds = averageLeadTimeSeconds;
    c.realThroughput = realThroughput;
    c.lastEndedRunId = lastEndedRunId;
    return c;
  }
}
