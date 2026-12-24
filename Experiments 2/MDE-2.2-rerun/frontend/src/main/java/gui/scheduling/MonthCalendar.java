/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import gui.logic.CalendarDates;
import gui.logic.RunForm;
import gui.logic.ScheduleCalendar;
import umlp.jsweet.extension.annotation.Component;

import java.time.LocalDate;
import java.util.List;
import java.util.function.Consumer;

@Component()
public class MonthCalendar extends MonthCalendarTOP {

  @Override
  public void init() {
    super.init();
    showMonthOfToday();
  }

  /** Today in the local time of the browser (I-7), {@code yyyy-MM-dd}; replaced in tests. */
  public String today() {
    LocalDate now = LocalDate.now();
    return CalendarDates.date(now.getYear(), now.getMonthValue(), now.getDayOfMonth());
  }

  private void showMonthOfToday() {
    String today = today();
    setYear(RunForm.wholeNumber(today.substring(0, 4)));
    setMonth(RunForm.wholeNumber(today.substring(5, 7)));
  }

  @Override
  public Consumer<Void> previousMonth() {
    return event -> {
      if (getMonth() > 1) {
        setMonth(getMonth() - 1);
      } else if (getYear() > 1) {
        setYear(getYear() - 1);
        setMonth(12);
      }
    };
  }

  @Override
  public Consumer<Void> nextMonth() {
    return event -> {
      if (getMonth() < 12) {
        setMonth(getMonth() + 1);
      } else {
        setYear(getYear() + 1);
        setMonth(1);
      }
    };
  }

  @Override
  public Consumer<Void> showToday() {
    return event -> showMonthOfToday();
  }

  @Override
  public String title(Integer year, Integer month) {
    return ScheduleCalendar.title(year, month);
  }

  @Override
  public List<String> weeks(Integer year, Integer month) {
    return ScheduleCalendar.weeks(year, month);
  }

  @Override
  public List<String> cells(Integer year, Integer month, String week) {
    return ScheduleCalendar.cells(year, month, week);
  }
}
