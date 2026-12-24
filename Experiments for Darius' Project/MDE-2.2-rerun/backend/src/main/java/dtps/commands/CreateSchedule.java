/* (c) https://github.com/MontiCore/monticore */

package dtps.commands;

import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

public class CreateSchedule extends CreateScheduleTOP {

  public CreateSchedule(String description, String machine, String startDate, int duration, String durationUnit,
      int repeatEvery, String repeatUnit) {
    super(description, machine, startDate, duration, durationUnit, repeatEvery, repeatUnit);
  }

  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    try {
      dtps.DomainWriter.locked(() -> dtps.schedules.ScheduleService.create(getDescription(), getMachine(),
          getStartDate(), getDuration(), getDurationUnit(), getRepeatEvery(), getRepeatUnit(), false));
      return StatusResult.ok(getId());
    } catch (IllegalArgumentException e) {
      de.se_rwth.commons.logging.Log.warn("No schedule was created: " + e.getMessage());
      return StatusResult.error(getId());
    }
  }
}
