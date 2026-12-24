package ftdt.commands;

import ftdt.sim.RunController;
import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

/** Stops the active simulation run (SRS SIM-4); without an active run nothing happens. */
public class StopRun extends StopRunTOP {

  public StopRun() {
    super();
  }

  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    RunController.instance().stop();
    return replySuccess();
  }
}
