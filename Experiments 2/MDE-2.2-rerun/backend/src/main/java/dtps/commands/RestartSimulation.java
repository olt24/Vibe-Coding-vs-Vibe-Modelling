/* (c) https://github.com/MontiCore/monticore */

package dtps.commands;

import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

public class RestartSimulation extends RestartSimulationTOP {

  public RestartSimulation(long simulationGemId) {
    super(simulationGemId);
  }

  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    try {
      dtps.DomainWriter.locked(() -> {
        dtps.runs.RunService.installed().restart(getSimulationGemId());
        return null;
      });
      return StatusResult.ok(getId());
    } catch (IllegalStateException e) {
      de.se_rwth.commons.logging.Log.warn("The run was not restarted: " + e.getMessage());
      return StatusResult.error(getId());
    }
  }
}
