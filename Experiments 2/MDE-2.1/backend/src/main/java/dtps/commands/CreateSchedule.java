/* (c) https://github.com/MontiCore/monticore */

package dtps.commands;

import dtps.SchedulingCommands;
import umlp.backendrte.command.StatusResult;

/** Creates a schedule that starts at 00:00 of its date; what no schedule can be creates nothing. */
public class CreateSchedule extends CreateScheduleTOP {

  public CreateSchedule(String description, String machine, String startDate, int duration, String durationUnit,
                        int repeatEvery, String repeatUnit) {
    super(description, machine, startDate, duration, durationUnit, repeatEvery, repeatUnit);
  }

  @Override
  public StatusResult doAction() {
    SchedulingCommands.Handler handler = SchedulingCommands.handler();
    boolean done = handler != null && handler.createSchedule(getDescription(), getMachine(), getStartDate(),
        getDuration(), getDurationUnit(), getRepeatEvery(), getRepeatUnit());
    return done ? replySuccess() : replyFail();
  }
}
