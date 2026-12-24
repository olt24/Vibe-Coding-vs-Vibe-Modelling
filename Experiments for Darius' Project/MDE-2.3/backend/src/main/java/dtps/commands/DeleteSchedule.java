package dtps.commands;

import dtps.ScheduleActions;
import umlp.backendrte.command.StatusResult;
import umlp.jsweet.extension.annotation.BackendOnly;
import umlp.jsweet.extension.annotation.BackendOnlyModes;

/** Deletes a schedule (SCH-4). */
public class DeleteSchedule extends DeleteScheduleTOP {

  public DeleteSchedule(long scheduleGemId) {
    super(scheduleGemId);
  }

  /** The browser only sends the command; schedules are deleted in the backend. */
  @Override
  @BackendOnly(BackendOnlyModes.THROW_ERROR)
  public StatusResult doAction() {
    return ScheduleActions.installed().deleteSchedule(getScheduleGemId()) ? replySuccess() : replyFail();
  }
}
