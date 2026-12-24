/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.Schedule;
import gui.logic.ScheduleCsv;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;

@Component()
public class SchedulingOverview extends SchedulingOverviewTOP {

  @Override
  public List<Schedule> current(List<Schedule> schedules) {
    return ScheduleCsv.inOrderOfCreation(schedules);
  }
}
