/* (c) https://github.com/MontiCore/monticore */

package dtps.commands;

import dtps.SimulationCommands;
import umlp.backendrte.command.StatusResult;

/** Stops a run that works; it then ends as FAILED with "Stopped by user". Anything else changes nothing. */
public class StopSimulation extends StopSimulationTOP {

  public StopSimulation(long simulationGemId) {
    super(simulationGemId);
  }

  @Override
  public StatusResult doAction() {
    SimulationCommands.Handler handler = SimulationCommands.handler();
    return handler != null && handler.stop(getSimulationGemId()) ? replySuccess() : replyFail();
  }
}
