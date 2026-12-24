/* (c) https://github.com/MontiCore/monticore */

package dtps.commands;

import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

public class DeleteSchedule extends DeleteScheduleTOP {

  public DeleteSchedule(long scheduleId) {
    super(scheduleId);
  }

  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    try {
      dtps.DomainWriter.locked(() -> {
        dtps.schedules.ScheduleService.delete(getScheduleId());
        return null;
      });
      return StatusResult.ok(getId());
    } catch (IllegalArgumentException e) {
      de.se_rwth.commons.logging.Log.warn("No schedule was deleted: " + e.getMessage());
      return StatusResult.error(getId());
    }
  }
}
