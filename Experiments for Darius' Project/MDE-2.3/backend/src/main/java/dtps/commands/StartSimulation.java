package dtps.commands;

import dtps.RunActions;
import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

/** Creates a run from the parameters of SRS Table 3.3 and starts it (SIM-3). */
public class StartSimulation extends StartSimulationTOP {

  public StartSimulation(String simulationName, int simulationSpeed, boolean allMachines, String machineKeys,
                         int errorChancePercent, int nonRecoverableErrorChancePercent, int maxRetriesPerPackage,
                         int errorRecoveryTimeSec, int redPackagesCount, int bluePackagesCount, String packageOrder,
                         int randomSeed, boolean verboseLog) {
    super(simulationName, simulationSpeed, allMachines, machineKeys, errorChancePercent,
        nonRecoverableErrorChancePercent, maxRetriesPerPackage, errorRecoveryTimeSec, redPackagesCount,
        bluePackagesCount, packageOrder, randomSeed, verboseLog);
  }

  /** The browser only sends the command; the runs it acts on exist in the backend. */
  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    return RunActions.installed().startRun(this) ? replySuccess() : replyFail();
  }
}
