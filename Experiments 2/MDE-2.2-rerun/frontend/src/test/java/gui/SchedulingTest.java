/* (c) https://github.com/MontiCore/monticore */

package gui;

import dtps.DtpsManager;
import dtps.Schedule;
import dtps.commands.CreateSchedule;
import dtps.commands.Schedule_subscribeManagerEvents;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.logic.ScheduleCsv;
import gui.scheduling.CalendarChip;
import gui.scheduling.CalendarDay;
import gui.scheduling.MonthCalendar;
import gui.scheduling.NewScheduleForm;
import gui.scheduling.ScheduleExport;
import gui.scheduling.SchedulingOverview;
import org.junit.jupiter.api.Test;
import umlp.backendrte.command.CommandManager;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Creating schedules by command, and the form, calendar and export observed on a client. */
class SchedulingTest extends DtpsMockTestSetup {

  SchedulingTest() {
    super(ClientSetup.of(1));
  }

  private static final class Calendar extends MonthCalendar {
    @Override
    public String today() {
      return "2026-12-05";
    }
  }

  private void startClient() {
    getClients(0).activate();
    CommandManager.executeCommand(new Schedule_subscribeManagerEvents());
  }

  private static List<Schedule> schedules() {
    List<Schedule> list = new ArrayList<>();
    for (Schedule schedule : DtpsManager.getScheduleList()) {
      list.add(schedule);
    }
    return new SchedulingOverview().current(list);
  }

  private static NewScheduleForm beltCheck() {
    NewScheduleForm form = new NewScheduleForm();
    form.init();
    form.setDescription("Belt check");
    form.setMachine("conveyorBelt");
    // as the date input hands it over
    form.setStartDate("2026-12-05T00:00:00");
    form.setDuration("30");
    form.setRepeatEvery("1");
    return form;
  }

  @Test
  void theFormCreatesAnUnconfirmedScheduleAndClears() {
    startClient();
    NewScheduleForm form = beltCheck();
    form.createSchedule().accept(null);

    assertEquals("", form.getProblem());
    Schedule schedule = schedules().get(0);
    assertEquals("Belt check", schedule.getDescription());
    assertEquals("conveyorBelt", schedule.getMachine());
    assertEquals("2026-12-05T00:00", schedule.getStartTime());
    assertEquals(30, schedule.getDuration());
    assertEquals("MINUTES", schedule.getDurationUnit().name());
    assertEquals(1, schedule.getRepeatEvery());
    assertEquals("WEEKS", schedule.getRepeatUnit().name());
    assertEquals(false, schedule.isExactTimeSpecified());
    assertEquals(false, schedule.isApplyToMonitoring());
    assertEquals(List.of("", "", "", "", "", "MINUTES", "WEEKS"), List.of(form.getDescription(), form.getMachine(),
        form.getStartDate(), form.getDuration(), form.getRepeatEvery(), form.getDurationUnit(),
        form.getRepeatUnit()));
  }

  @Test
  void invalidInputCreatesNothingInTheFormAndInTheCommand() {
    startClient();
    NewScheduleForm form = beltCheck();
    form.setDescription(" ");
    form.createSchedule().accept(null);
    assertEquals("Enter a description.", form.getProblem());
    assertEquals("conveyorBelt", form.getMachine(), "the input stays for correction");

    for (CreateSchedule wrong : List.of(
        new CreateSchedule(" ", "highBay", "2026-12-05", 1, "HOURS", 1, "DAYS"),
        new CreateSchedule("x", "oven", "2026-12-05", 1, "HOURS", 1, "DAYS"),
        new CreateSchedule("x", "highBay", "2027-02-29", 1, "HOURS", 1, "DAYS"),
        new CreateSchedule("x", "highBay", "+12026-01-01", 1, "HOURS", 1, "DAYS"),
        new CreateSchedule("x", "highBay", "2026-12-05", 0, "HOURS", 1, "DAYS"),
        new CreateSchedule("x", "highBay", "2026-12-05", 1, "HOURS", -1, "DAYS"),
        new CreateSchedule("x", "highBay", "2026-12-05", 1, "WEEKS", 1, "DAYS"),
        new CreateSchedule("x", "highBay", "2026-12-05", 1, "HOURS", 1, "MINUTES"))) {
      CommandManager.executeCommand(wrong);
    }
    assertTrue(schedules().isEmpty());
    getBackend().activate();
    assertTrue(!DtpsManager.getScheduleList().iterator().hasNext());
  }

  @Test
  void theCalendarShowsTheScheduleOnItsDaysWithAWarning() {
    startClient();
    beltCheck().createSchedule().accept(null);
    Schedule schedule = schedules().get(0);

    MonthCalendar calendar = new Calendar();
    calendar.setSchedules(schedules());
    calendar.init();
    assertEquals("December 2026", calendar.getMonthTitleValue());
    calendar.nextMonth().accept(null);
    assertEquals("January 2027", calendar.getMonthTitleValue());
    calendar.showToday().accept(null);
    calendar.previousMonth().accept(null);
    assertEquals("November 2026", calendar.getMonthTitleValue());

    CalendarDay day = new CalendarDay();
    assertEquals(List.of(schedule), day.onDay(schedules(), "2026-12-05"));
    assertEquals(List.of(schedule), day.onDay(schedules(), "2026-12-12"));
    assertTrue(day.onDay(schedules(), "2026-12-06").isEmpty());

    CalendarChip chip = new CalendarChip();
    chip.setSchedule(schedule);
    chip.setCell("2026-12-12");
    chip.init();
    assertEquals("00:00 Belt check · ConveyorBelt #1", chip.getChipLabelValue());
    assertTrue(chip.isUnconfirmed(schedule.isExactTimeSpecified()));
    assertTrue(chip.isConveyorBelt(schedule.getMachine()));
    assertEquals("00:00, 06:00, 12:00, 18:00 x · HighBay #1", chip.label("2026-12-05T00:00", 6,
        dtps.RepeatUnit.HOURS, "2026-12-07", "x", "highBay"), "every occurrence of the day in one entry");
  }

  @Test
  void theExportHoldsOneRowPerScheduleInTheOrderOfCreation() {
    startClient();
    beltCheck().createSchedule().accept(null);
    CommandManager.executeCommand(new CreateSchedule("a \"quoted\", name", "vacuumGripper1", "2027-01-31", 2,
        "HOURS", 3, "MONTHS"));

    assertEquals("machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified\n"
        + "\"conveyorBelt\",\"Belt check\",\"2026-12-05T00:00\",\"30\",\"minutes\",\"1\",\"weeks\",\"false\"\n"
        + "\"vacuumGripper1\",\"a \"\"quoted\"\", name\",\"2027-01-31T00:00\",\"2\",\"hours\",\"3\",\"months\",\"false\"\n",
        new ScheduleExport().csv(schedules()));
    List<Schedule> reversed = new ArrayList<>(schedules());
    java.util.Collections.reverse(reversed);
    assertEquals(ScheduleCsv.text(schedules()), ScheduleCsv.text(reversed));
  }
}
