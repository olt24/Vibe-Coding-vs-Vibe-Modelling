package gui.scheduling;

import dtps.Schedule;
import gui.logic.CalendarMath;
import gui.logic.MonthView;
import gui.logic.ScheduleCsv;
import gui.logic.ScheduleLists;
import umlp.jsweet.extension.annotation.Component;

import java.time.LocalDateTime;
import java.util.List;
import java.util.function.Consumer;

@Component
public class SchedulingOverview extends SchedulingOverviewTOP {

  /** Shows the current month. */
  @Override
  public void init() {
    super.init();
    setShownMonth(MonthView.monthOf(today()));
  }

  /** The local date and time as {@code yyyy-MM-ddTHH:mm} (interpretation I-7); tests replace it. */
  protected String now() {
    LocalDateTime time = LocalDateTime.now();
    return CalendarMath.formatDate(time.getYear(), time.getMonthValue(), time.getDayOfMonth()) + "T"
        + CalendarMath.formatTime(time.getHour() * 60 + time.getMinute());
  }

  private String today() {
    return now().substring(0, 10);
  }

  @Override
  public List<Schedule> getUpcoming(List<Schedule> schedules) {
    return ScheduleLists.upcoming(followed(schedules), now());
  }

  @Override
  public List<Schedule> getUnconfirmed(List<Schedule> schedules) {
    return ScheduleLists.unconfirmed(followed(schedules));
  }

  @Override
  public String getSideTitle(Schedule schedule) {
    return MonthView.machineName(schedule.getMachine()) + ": " + schedule.getDescription();
  }

  @Override
  public String getDurationText(Schedule schedule) {
    return ScheduleLists.durationText(schedule);
  }

  @Override
  public String getNextText(Schedule schedule) {
    return ScheduleLists.nextText(schedule, now());
  }

  @Override
  public Consumer<Void> openDetails(Schedule schedule) {
    return event -> open(schedule, false);
  }

  @Override
  public Consumer<Void> openEditor(Schedule schedule) {
    return event -> open(schedule, true);
  }

  /** The edit action of the details; an event handler can be bound in one place of a view only. */
  @Override
  public Consumer<Void> switchToEditor(Schedule schedule) {
    return event -> open(schedule, true);
  }

  @Override
  public Consumer<Void> closeDialog() {
    return event -> setDetailsOpen(false);
  }

  @Override
  public Boolean isEditorShown(Boolean editing) {
    return editing != null && editing;
  }

  /** The schedule the dialog shows: none or one. */
  @Override
  public List<Schedule> getChosen(List<Schedule> schedules, Long selectedId) {
    return ScheduleCsv.withId(schedules, selectedId);
  }

  private void open(Schedule schedule, boolean edit) {
    setSelectedId(schedule.getGemId());
    setEditing(edit);
    setDetailsOpen(true);
  }

  @Override
  public Consumer<Void> showPrevious() {
    return event -> setShownMonth(MonthView.shifted(getShownMonth(), -1));
  }

  @Override
  public Consumer<Void> showNext() {
    return event -> setShownMonth(MonthView.shifted(getShownMonth(), 1));
  }

  @Override
  public Consumer<Void> showToday() {
    return event -> setShownMonth(MonthView.monthOf(today()));
  }

  @Override
  public String getMonthTitle(String shownMonth) {
    return MonthView.title(shownMonth);
  }

  @Override
  public List<String> getDays(String shownMonth) {
    return MonthView.days(shownMonth);
  }

  @Override
  public String getDayNumber(String day) {
    return MonthView.dayNumberText(day);
  }

  @Override
  public List<Schedule> getSchedulesOn(List<Schedule> schedules, String day) {
    return MonthView.schedulesOn(ScheduleCsv.inOrderOfCreation(followed(schedules)), day);
  }

  @Override
  public String getCsv(List<Schedule> schedules) {
    return ScheduleCsv.text(followed(schedules));
  }

  /**
   * The schedules, each of them walked over here, so that what a view builds from them is built again when one
   * of them changes; the plain helpers register nothing. The method has to return a value: the transpiled
   * code does not let a method without one register anything.
   */
  private List<Schedule> followed(List<Schedule> schedules) {
    if (schedules != null) {
      for (Schedule schedule : schedules) {
        isConfirmed(schedule);
      }
    }
    return schedules;
  }

  private boolean isConfirmed(Schedule schedule) {
    return schedule.isExactTimeSpecified();
  }
}
