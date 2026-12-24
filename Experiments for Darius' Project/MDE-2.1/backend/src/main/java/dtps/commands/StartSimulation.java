/* (c) https://github.com/MontiCore/monticore */

package dtps.commands;

import dtps.SimulationCommands;
import umlp.backendrte.command.StatusResult;

/** Starts a run from the parameters of SRS Table 3.3; what no run can have creates nothing. */
public class StartSimulation extends StartSimulationTOP {

  public StartSimulation(String simulationName, int simulationSpeed, boolean allMachines, String machineKeys,
                         int errorChancePercent, int nonRecoverableErrorChancePercent, int maxRetriesPerPackage,
                         int errorRecoveryTimeSec, int redPackagesCount, int bluePackagesCount,
                         String packageOrder, int randomSeed, boolean verboseLog) {
    super(simulationName, simulationSpeed, allMachines, machineKeys, errorChancePercent,
        nonRecoverableErrorChancePercent, maxRetriesPerPackage, errorRecoveryTimeSec, redPackagesCount,
        bluePackagesCount, packageOrder, randomSeed, verboseLog);
  }

  @Override
  public StatusResult doAction() {
    SimulationCommands.Handler handler = SimulationCommands.handler();
    boolean done = handler != null && handler.start(getSimulationName(), getSimulationSpeed(), isAllMachines(),
        getMachineKeys(), getErrorChancePercent(), getNonRecoverableErrorChancePercent(),
        getMaxRetriesPerPackage(), getErrorRecoveryTimeSec(), getRedPackagesCount(), getBluePackagesCount(),
        getPackageOrder(), getRandomSeed(), isVerboseLog());
    return done ? replySuccess() : replyFail();
  }
}
