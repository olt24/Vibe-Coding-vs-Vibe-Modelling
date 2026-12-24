package dtps.commands;

import dtps.RunActions;
import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

/** Stops a running run (SIM-6, MOD-7). */
public class StopSimulation extends StopSimulationTOP {

  public StopSimulation(long simulationGemId) {
    super(simulationGemId);
  }

  /** The browser only sends the command; the runs it acts on exist in the backend. */
  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    return RunActions.installed().stopRun(getSimulationGemId()) ? replySuccess() : replyFail();
  }
}
