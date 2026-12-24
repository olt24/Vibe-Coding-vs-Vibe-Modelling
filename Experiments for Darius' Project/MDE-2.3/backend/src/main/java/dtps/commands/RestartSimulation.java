package dtps.commands;

import dtps.RunActions;
import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

/** Starts an ended run again as a new one with the same parameters and seed (SIM-6). */
public class RestartSimulation extends RestartSimulationTOP {

  public RestartSimulation(long simulationGemId) {
    super(simulationGemId);
  }

  /** The browser only sends the command; the runs it acts on exist in the backend. */
  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    return RunActions.installed().restartRun(getSimulationGemId()) ? replySuccess() : replyFail();
  }
}
