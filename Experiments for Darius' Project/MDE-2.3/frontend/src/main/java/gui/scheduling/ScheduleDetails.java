package gui.scheduling;

import dtps.Schedule;
import dtps.commands.DeleteSchedule;
import gui.logic.ScheduleLists;
import umlp.backendrte.command.CommandManager;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;
import java.util.function.Consumer;

@Component
public class ScheduleDetails extends ScheduleDetailsTOP {

  @Override
  public List<String> getDetailLabels() {
    return ScheduleLists.detailLabels();
  }

  @Override
  public String getDetailValue(Schedule schedule, String label) {
    return ScheduleLists.detail(schedule, label);
  }

  @Override
  public Boolean isUnconfirmed(Schedule schedule) {
    return !schedule.isExactTimeSpecified();
  }

  @Override
  public Consumer<Void> edit() {
    return event -> getEditRequested().accept(null);
  }

  /** Closes the details first, so that no view of the deleted schedule stays open. */
  @Override
  public Consumer<Void> discard(Schedule schedule) {
    return event -> {
      long gemId = schedule.getGemId();
      getClosed().accept(null);
      CommandManager.executeCommand(new DeleteSchedule(gemId));
    };
  }

  @Override
  public Consumer<Void> close() {
    return event -> getClosed().accept(null);
  }
}
