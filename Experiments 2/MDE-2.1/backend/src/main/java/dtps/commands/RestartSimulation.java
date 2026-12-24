/* (c) https://github.com/MontiCore/monticore */

package dtps.commands;

import dtps.SimulationCommands;
import umlp.backendrte.command.StatusResult;

/** Starts a new run like an ended one (same name, parameters and seed); the old run stays. */
public class RestartSimulation extends RestartSimulationTOP {

  public RestartSimulation(long simulationGemId) {
    super(simulationGemId);
  }

  @Override
  public StatusResult doAction() {
    SimulationCommands.Handler handler = SimulationCommands.handler();
    return handler != null && handler.restart(getSimulationGemId()) ? replySuccess() : replyFail();
  }
}
