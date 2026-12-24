/* (c) https://github.com/MontiCore/monticore */

package ftdt.commands;

import ftdt.FtdtManager;
import ftdt.service.RunController;
import java.util.ArrayList;
import java.util.List;
import umlp.backendrte.command.StatusResult;

/**
 * Starts a simulation run. The behaviour lives in {@link RunController}; a rejected start is
 * reported through the status message of the simulation service (SRS SIM-3), so the command
 * itself still succeeds.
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
  @umlp.jsweet.extension.annotation.BackendOnly(
      umlp.jsweet.extension.annotation.BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    RunController controller = RunController.getInstance();
    if (controller == null) {
      FtdtManager.getSimulationService().setStatusMessage("Run control is not available");
      return replyFail();
    }
    List<Double> multipliers = new ArrayList<>();
    multipliers.add(getMSortingLine01());
    multipliers.add(getMVacuumGripper02());
    multipliers.add(getMConveyorBelt01());
    multipliers.add(getMVacuumGripper01());
    multipliers.add(getMMultiProcessing01());
    multipliers.add(getMHighBay01());
    controller.start(getSimulationDays(), getSimulationHours(), getSimulationMinutes(),
        getSpeedMultiplier(), getPackageGenerationInterval(), multipliers);
    return replySuccess();
  }
}
