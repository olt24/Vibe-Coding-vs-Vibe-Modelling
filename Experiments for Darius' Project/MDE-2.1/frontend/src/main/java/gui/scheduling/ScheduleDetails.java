/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import gui.logic.ScheduleDetailText;

/**
 * The details of one schedule. The texts are in {@code gui.logic.ScheduleDetailText}; this class reads
 * the schedule, so that the view redraws when it changes. A nested component is drawn once before its
 * schedule has arrived: everything accepts null and an empty placeholder.
 */
@umlp.jsweet.extension.annotation.Component
public class ScheduleDetails extends ScheduleDetailsTOP {

  public String getDescriptionLine() {
    return ScheduleDetailText.descriptionLine(getSchedule());
  }

  public String getMachineLine() {
    return ScheduleDetailText.machineLine(getSchedule());
  }

  public String getStartLine() {
    return ScheduleDetailText.startLine(getSchedule());
  }

  public String getDurationLine() {
    return ScheduleDetailText.durationLine(getSchedule());
  }

  public String getIntervalLine() {
    return ScheduleDetailText.intervalLine(getSchedule());
  }

  public String getMonitoringLine() {
    return ScheduleDetailText.monitoringLine(getSchedule());
  }

  public String getHintLine() {
    return ScheduleDetailText.hintLine(getSchedule());
  }

  /** The hint is drawn only while the schedule's time is not confirmed. */
  public Boolean hasHint() {
    return ScheduleDetailText.hintLine(getSchedule()).length() > 0;
  }
}
