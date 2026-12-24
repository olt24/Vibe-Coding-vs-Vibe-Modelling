package ftdt.sim;

import ftdt.FtdtManager;
import ftdt.SimulationService;

/**
 * Writes the status into the SimulationService singleton through its generated setters. Only
 * attributes that differ from what was written last are set, so unchanged values cause no
 * synchronisation traffic.
 */
@jsweet.lang.Erased
public final class ServiceStatusSink implements RunStatusSink {

  private RunStatus last;

  @Override
  public synchronized void publish(RunStatus s) {
    SimulationService t = FtdtManager.getSimulationService();
    RunStatus l = last;
    if (l == null || l.runActive != s.runActive) {
      t.setRunActive(s.runActive);
    }
    if (l == null || l.activeRunId != s.activeRunId) {
      t.setActiveRunId(s.activeRunId);
    }
    if (l == null || !l.statusMessage.equals(s.statusMessage)) {
      t.setStatusMessage(s.statusMessage);
    }
    if (l == null || l.elapsedSimSeconds != s.elapsedSimSeconds) {
      t.setElapsedSimSeconds(s.elapsedSimSeconds);
    }
    if (l == null || l.totalSimSeconds != s.totalSimSeconds) {
      t.setTotalSimSeconds(s.totalSimSeconds);
    }
    if (l == null || l.expectedPackages != s.expectedPackages) {
      t.setExpectedPackages(s.expectedPackages);
    }
    if (l == null || l.generatedPackages != s.generatedPackages) {
      t.setGeneratedPackages(s.generatedPackages);
    }
    if (l == null || l.completedPackages != s.completedPackages) {
      t.setCompletedPackages(s.completedPackages);
    }
    if (l == null || l.overheatingEvents != s.overheatingEvents) {
      t.setOverheatingEvents(s.overheatingEvents);
    }
    if (l == null || l.packagesRed != s.packagesRed) {
      t.setPackagesRed(s.packagesRed);
    }
    if (l == null || l.packagesBlue != s.packagesBlue) {
      t.setPackagesBlue(s.packagesBlue);
    }
    if (l == null || l.packagesWhite != s.packagesWhite) {
      t.setPackagesWhite(s.packagesWhite);
    }
    if (l == null || l.averageLeadTimeSeconds != s.averageLeadTimeSeconds) {
      t.setAverageLeadTimeSeconds(s.averageLeadTimeSeconds);
    }
    if (l == null || l.realThroughput != s.realThroughput) {
      t.setRealThroughput(s.realThroughput);
    }
    if (l == null || l.lastEndedRunId != s.lastEndedRunId) {
      t.setLastEndedRunId(s.lastEndedRunId);
    }
    last = s.copy();
  }

  @Override
  public synchronized void invalidate() {
    last = null;
  }
}
