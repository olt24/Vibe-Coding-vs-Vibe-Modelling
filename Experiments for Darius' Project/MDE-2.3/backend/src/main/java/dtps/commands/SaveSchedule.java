package dtps.commands;

import dtps.ScheduleActions;
import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

/** Saves the changed fields of a schedule (SCH-5). */
public class SaveSchedule extends SaveScheduleTOP {

  public SaveSchedule(long scheduleGemId, String description, String machine, String startDate, String startTime,
                      int duration, String durationUnit, int repeatEvery, String repeatUnit, boolean applyToMonitoring,
                      boolean timeWasPicked) {
    super(scheduleGemId, description, machine, startDate, startTime, duration, durationUnit, repeatEvery, repeatUnit,
        applyToMonitoring, timeWasPicked);
  }

  /** The browser only sends the command; schedules are changed in the backend. */
  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    return ScheduleActions.installed().saveSchedule(this) ? replySuccess() : replyFail();
  }
}
