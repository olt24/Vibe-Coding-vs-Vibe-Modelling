package dtps.commands;

import dtps.ScheduleActions;
import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

/** Creates a maintenance schedule (SCH-1). */
public class CreateSchedule extends CreateScheduleTOP {

  public CreateSchedule(String description, String machine, String startDate, int duration, String durationUnit,
                        int repeatEvery, String repeatUnit) {
    super(description, machine, startDate, duration, durationUnit, repeatEvery, repeatUnit);
  }

  /** The browser only sends the command; schedules are created in the backend. */
  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    return ScheduleActions.installed().createSchedule(this) ? replySuccess() : replyFail();
  }
}
