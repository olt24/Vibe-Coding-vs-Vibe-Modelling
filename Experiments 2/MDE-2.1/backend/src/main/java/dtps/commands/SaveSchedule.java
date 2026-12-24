/* (c) https://github.com/MontiCore/monticore */

package dtps.commands;

import dtps.SchedulingCommands;
import umlp.backendrte.command.StatusResult;

/** Saves all fields of the schedule with the identifier; what fails the checks changes nothing. */
public class SaveSchedule extends SaveScheduleTOP {

  public SaveSchedule(long scheduleGemId, String description, String machine, String startDate,
                      String startTimeOfDay, int duration, String durationUnit, int repeatEvery, String repeatUnit,
                      boolean applyToMonitoring, boolean timePicked) {
    super(scheduleGemId, description, machine, startDate, startTimeOfDay, duration, durationUnit, repeatEvery,
        repeatUnit, applyToMonitoring, timePicked);
  }

  @Override
  public StatusResult doAction() {
    SchedulingCommands.Handler handler = SchedulingCommands.handler();
    boolean done = handler != null && handler.saveSchedule(getScheduleGemId(), getDescription(), getMachine(),
        getStartDate(), getStartTimeOfDay(), getDuration(), getDurationUnit(), getRepeatEvery(), getRepeatUnit(),
        isApplyToMonitoring(), isTimePicked());
    return done ? replySuccess() : replyFail();
  }
}
