/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.SchedulingCommands;

import java.util.ArrayList;
import java.util.List;

/**
 * A scheduling command handler for page tests: it records what the page asked for, one line each,
 * and answers with {@link #answer}. (In a mock test a command sent by the simulated client runs on
 * the client's manager, so it cannot create or change backend objects.)
 */
class RecordingSchedulingHandler implements SchedulingCommands.Handler {

  final List<String> creates = new ArrayList<>();
  final List<String> saves = new ArrayList<>();
  final List<Long> deletes = new ArrayList<>();
  boolean answer = true;

  @Override
  public boolean createSchedule(String description, String machine, String startDate, int duration,
                                String durationUnit, int repeatEvery, String repeatUnit) {
    creates.add(description + "|" + machine + "|" + startDate + "|" + duration + "|" + durationUnit + "|"
        + repeatEvery + "|" + repeatUnit);
    return answer;
  }

  @Override
  public boolean saveSchedule(long scheduleGemId, String description, String machine, String startDate,
                              String startTimeOfDay, int duration, String durationUnit, int repeatEvery,
                              String repeatUnit, boolean applyToMonitoring, boolean timePicked) {
    saves.add(scheduleGemId + "|" + description + "|" + machine + "|" + startDate + "|" + startTimeOfDay + "|"
        + duration + "|" + durationUnit + "|" + repeatEvery + "|" + repeatUnit + "|" + applyToMonitoring + "|"
        + timePicked);
    return answer;
  }

  @Override
  public boolean deleteSchedule(long scheduleGemId) {
    deletes.add(scheduleGemId);
    return answer;
  }
}
