/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.DurationUnit;
import dtps.RepeatUnit;
import gui.logic.LocalNow;
import gui.logic.ScheduleLists;
import gui.logic.ScheduleMachines;
import gui.logic.ScheduleText;
import umlp.jsweet.extension.annotation.Component;

@Component()
public class NextEntry extends NextEntryTOP {

  /** {@code yyyy-MM-ddTHH:mm:ss}; replaced in tests. */
  public String now() {
    return LocalNow.text();
  }

  @Override
  public String machineName(String key) {
    return ScheduleMachines.displayName(key);
  }

  @Override
  public String duration(Integer duration, DurationUnit unit) {
    return ScheduleText.duration(duration, unit);
  }

  @Override
  public String upcoming(String startTime, Integer every, RepeatUnit unit, Integer ticks) {
    return ScheduleLists.nextText(startTime, every, unit, now());
  }
}
