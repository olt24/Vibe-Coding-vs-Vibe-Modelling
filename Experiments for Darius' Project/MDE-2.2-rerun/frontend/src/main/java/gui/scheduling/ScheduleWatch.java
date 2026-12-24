/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.DurationUnit;
import dtps.RepeatUnit;
import umlp.jsweet.extension.annotation.Component;

@Component()
public class ScheduleWatch extends ScheduleWatchTOP {

  /** The values seen last, or null before the first look. */
  private String seen;

  @Override
  public String stamp(String description, String machine, String startTime, Integer duration,
      DurationUnit durationUnit, Integer repeatEvery, RepeatUnit repeatUnit, Boolean exactTimeSpecified,
      Boolean applyToMonitoring) {
    String now = description + "\n" + machine + "\n" + startTime + "\n" + duration + "\n" + durationUnit + "\n"
        + repeatEvery + "\n" + repeatUnit + "\n" + exactTimeSpecified + "\n" + applyToMonitoring;
    boolean differs = seen != null && !seen.equals(now);
    seen = now;
    if (differs && getChanged() != null) {
      getChanged().accept(null);
    }
    return "";
  }
}
