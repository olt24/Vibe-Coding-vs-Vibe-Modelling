package ftdt.commands;

import ftdt.sim.RunController;
import ftdt.sim.RunParameters;
import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

import java.util.List;

/** {@code SimulationService.startRun}: whether the run started shows on the service (SIM-3). */
public class StartRun extends StartRunTOP {

  public StartRun(int simulationDays, int simulationHours, int simulationMinutes, int speedMultiplier,
                  double packageGenerationInterval, double mSortingLine01, double mVacuumGripper02,
                  double mConveyorBelt01, double mVacuumGripper01, double mMultiProcessing01, double mHighBay01) {
    super(simulationDays, simulationHours, simulationMinutes, speedMultiplier, packageGenerationInterval,
        mSortingLine01, mVacuumGripper02, mConveyorBelt01, mVacuumGripper01, mMultiProcessing01, mHighBay01);
  }

  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    RunController.shared().start(new RunParameters(getSimulationDays(), getSimulationHours(), getSimulationMinutes(),
        getSpeedMultiplier(), getPackageGenerationInterval(),
        List.of(getMSortingLine01(), getMVacuumGripper02(), getMConveyorBelt01(), getMVacuumGripper01(),
            getMMultiProcessing01(), getMHighBay01())));
    return StatusResult.ok(getId());
  }
}
