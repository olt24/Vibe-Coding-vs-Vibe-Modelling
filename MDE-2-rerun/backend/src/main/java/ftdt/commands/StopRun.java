package ftdt.commands;

import ftdt.sim.RunController;
import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

/** {@code SimulationService.stopRun} (SIM-4). */
public class StopRun extends StopRunTOP {

  public StopRun() {
    super();
  }

  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    RunController.shared().stop();
    return StatusResult.ok(getId());
  }
}
