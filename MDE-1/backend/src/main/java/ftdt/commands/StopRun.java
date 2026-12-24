/* (c) https://github.com/MontiCore/monticore */

package ftdt.commands;

import ftdt.FtdtManager;
import ftdt.service.RunController;
import umlp.backendrte.command.StatusResult;

/** Stops the active simulation run. The behaviour lives in {@link RunController}. */
public class StopRun extends StopRunTOP {

  public StopRun() {
    super();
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
    controller.stop();
    return replySuccess();
  }
}
