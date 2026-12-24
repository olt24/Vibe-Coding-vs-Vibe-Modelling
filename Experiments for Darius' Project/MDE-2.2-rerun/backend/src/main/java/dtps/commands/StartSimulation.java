/* (c) https://github.com/MontiCore/monticore */

package dtps.commands;

import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

public class StartSimulation extends StartSimulationTOP {

  public StartSimulation(String simulationName, int simulationSpeed, boolean allMachines, String machineKeys,
      int errorChancePercent, int nonRecoverableErrorChancePercent, int maxRetriesPerPackage,
      int errorRecoveryTimeSec, int redPackagesCount, int bluePackagesCount, String packageOrder,
      int randomSeed, boolean verboseLog) {
    super(simulationName, simulationSpeed, allMachines, machineKeys, errorChancePercent,
        nonRecoverableErrorChancePercent, maxRetriesPerPackage, errorRecoveryTimeSec, redPackagesCount,
        bluePackagesCount, packageOrder, randomSeed, verboseLog);
  }

  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    try {
      dtps.DomainWriter.locked(() -> dtps.runs.RunService.installed().start(new dtps.runs.RunRequest(
          getSimulationName(), getSimulationSpeed(), isAllMachines(), getMachineKeys(), getErrorChancePercent(),
          getNonRecoverableErrorChancePercent(), getMaxRetriesPerPackage(), getErrorRecoveryTimeSec(),
          getRedPackagesCount(), getBluePackagesCount(), getPackageOrder(), getRandomSeed(), isVerboseLog())));
      return StatusResult.ok(getId());
    } catch (IllegalArgumentException | IllegalStateException e) {
      de.se_rwth.commons.logging.Log.warn("No run was started: " + e.getMessage());
      return StatusResult.error(getId());
    }
  }
}
