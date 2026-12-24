/* (c) https://github.com/MontiCore/monticore */

package dtps.commands;

import dtps.SchedulingCommands;
import umlp.backendrte.command.StatusResult;

/** Deletes the schedule with the identifier; an identifier that no schedule has changes nothing. */
public class DeleteSchedule extends DeleteScheduleTOP {

  public DeleteSchedule(long scheduleGemId) {
    super(scheduleGemId);
  }

  @Override
  public StatusResult doAction() {
    SchedulingCommands.Handler handler = SchedulingCommands.handler();
    return handler != null && handler.deleteSchedule(getScheduleGemId()) ? replySuccess() : replyFail();
  }
}
