/* (c) https://github.com/MontiCore/monticore */

package dtps.commands;

import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

public class SaveSchedule extends SaveScheduleTOP {

  public SaveSchedule(long scheduleId, String description, String machine, String startDate, String startTime,
      int duration, String durationUnit, int repeatEvery, String repeatUnit, boolean applyToMonitoring,
      boolean timeWasPicked) {
    super(scheduleId, description, machine, startDate, startTime, duration, durationUnit, repeatEvery, repeatUnit,
        applyToMonitoring, timeWasPicked);
  }

  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    try {
      dtps.DomainWriter.locked(() -> {
        dtps.schedules.ScheduleService.save(getScheduleId(), getDescription(), getMachine(), getStartDate(),
            getStartTime(), getDuration(), getDurationUnit(), getRepeatEvery(), getRepeatUnit(),
            isApplyToMonitoring(), isTimeWasPicked());
        return null;
      });
      return StatusResult.ok(getId());
    } catch (IllegalArgumentException e) {
      de.se_rwth.commons.logging.Log.warn("The schedule was not saved: " + e.getMessage());
      return StatusResult.error(getId());
    }
  }
}
