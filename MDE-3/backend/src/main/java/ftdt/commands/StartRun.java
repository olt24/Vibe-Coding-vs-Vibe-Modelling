package ftdt.commands;

import ftdt.sim.RunController;
import ftdt.sim.RunParameters;
import java.util.Arrays;
import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

/**
 * Starts a simulation run (SRS SIM-3). The work is done by the plain-Java run controller; a
 * rejected start answers with an error result and the reason in the status message of the
 * SimulationService.
 */
public class StartRun extends StartRunTOP {

  public StartRun(int simulationDays, int simulationHours, int simulationMinutes,
      int speedMultiplier, double packageGenerationInterval, double mSortingLine01,
      double mVacuumGripper02, double mConveyorBelt01, double mVacuumGripper01,
      double mMultiProcessing01, double mHighBay01) {
    super(simulationDays, simulationHours, simulationMinutes, speedMultiplier,
        packageGenerationInterval, mSortingLine01, mVacuumGripper02, mConveyorBelt01,
        mVacuumGripper01, mMultiProcessing01, mHighBay01);
  }

  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    RunParameters parameters = new RunParameters(getSimulationDays(), getSimulationHours(),
        getSimulationMinutes(), getSpeedMultiplier(), getPackageGenerationInterval(),
        Arrays.asList(getMSortingLine01(), getMVacuumGripper02(), getMConveyorBelt01(),
            getMVacuumGripper01(), getMMultiProcessing01(), getMHighBay01()));
    return RunController.instance().start(parameters) ? replySuccess() : replyFail();
  }
}
