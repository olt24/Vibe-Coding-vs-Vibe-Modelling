/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.Schedule;
import gui.logic.ScheduleCsv;
import umlp.jsweet.extension.annotation.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

@Component()
public class ScheduleBoard extends ScheduleBoardTOP {

  /** A new list of the schedules whenever one of them has changed. */
  @Override
  public List<Schedule> renewed(List<Schedule> schedules, Integer revision) {
    return ScheduleCsv.inOrderOfCreation(schedules);
  }

  @Override
  public Consumer<Void> noteChange() {
    return event -> setRevision(getRevision() + 1);
  }

  @Override
  public Consumer<Schedule> showDetails() {
    return schedule -> open(schedule, false);
  }

  @Override
  public Consumer<Schedule> openEditor() {
    return schedule -> open(schedule, true);
  }

  private void open(Schedule schedule, boolean edit) {
    setEditing(edit);
    setSelectedId("" + schedule.getGemId());
    setDialogOpen(true);
  }

  @Override
  public Consumer<Void> startEditing() {
    return event -> setEditing(true);
  }

  @Override
  public Consumer<Void> closeDialog() {
    return event -> {
      setDialogOpen(false);
      setSelectedId("");
      setEditing(false);
    };
  }

  /** Whether the dialog's schedule is gone, deleted from elsewhere. */
  @Override
  public Boolean isGone(List<Schedule> schedules, String selectedId) {
    return selectedId != null && selectedId.length() > 0 && chosenSchedules(schedules, selectedId).isEmpty();
  }

  /** The schedule with the identifier, as a list of one, or an empty list. */
  @Override
  public List<Schedule> chosenSchedules(List<Schedule> schedules, String selectedId) {
    List<Schedule> chosen = new ArrayList<>();
    if (schedules != null) {
      for (Schedule schedule : schedules) {
        if (("" + schedule.getGemId()).equals(selectedId)) {
          chosen.add(schedule);
        }
      }
    }
    return chosen;
  }
}
