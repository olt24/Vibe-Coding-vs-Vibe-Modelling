package dtps;

import dtps.commands.CreateSchedule;
import dtps.commands.DeleteSchedule;
import dtps.commands.SaveSchedule;
import dtps.schedules.ScheduleService;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.scheduling.CalendarEntry;
import gui.scheduling.ScheduleDetails;
import gui.scheduling.ScheduleEditor;
import gui.scheduling.ScheduleForm;
import gui.scheduling.SchedulingOverview;
import gui.scheduling.SlotAdvisor;
import org.junit.jupiter.api.Test;
import umlp.backendrte.command.CommandManager;
import umlp.backendrte.command.StatusResult;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SchedulingTest extends DtpsMockTestSetup {

  private static final String TODAY = "2027-03-10";

  SchedulingTest() {
    super(ClientSetup.of(1));
  }

  private SchedulingOverview openPage() {
    ScheduleService.install(new ScheduleService(() -> {
    }));
    getClients(0).activate();
    SchedulingOverview page = new SchedulingOverview() {
      @Override
      protected String now() {
        return TODAY + "T12:00";
      }
    };
    page.init();
    return page;
  }

  private static ScheduleForm beltCheck() {
    ScheduleForm form = new ScheduleForm();
    form.init();
    form.setDescription("Belt check");
    form.setMachine("conveyorBelt");
    // as the date input passes it on
    form.setStartDate(TODAY + "T00:00:00");
    form.setDuration("30");
    form.setInterval("1");
    return form;
  }

  private static boolean create(String description, String machine, String date, int duration, int every) {
    return ((StatusResult) CommandManager.executeCommand(
        new CreateSchedule(description, machine, date, duration, "HOURS", every, "MONTHS"))).isSuccessful();
  }

  private static List<String> entries(SchedulingOverview page, String day) {
    List<String> entries = new ArrayList<>();
    for (Schedule schedule : page.getSchedulesOn(page.getSchedules(), day)) {
      CalendarEntry entry = new CalendarEntry();
      entry.setSchedule(schedule);
      entry.setDay(day);
      entry.setSelected(event -> {
      });
      entry.init();
      for (String time : entry.getTimes(schedule, day)) {
        entries.add(entry.getLabel(schedule, time));
      }
    }
    return entries;
  }

  @Test
  void createsAScheduleFromTheFormAndClearsIt() {
    SchedulingOverview page = openPage();
    ScheduleForm form = beltCheck();
    assertEquals(6, form.getMachineOptions().size());

    form.submit().accept(null);

    assertEquals("", form.getFormMessage());
    assertEquals(List.of("", "", "", "", "MINUTES", "", "WEEKS"), List.of(form.getDescription(), form.getMachine(),
        form.getStartDate(), form.getDuration(), form.getDurationUnit(), form.getInterval(), form.getIntervalUnit()));
    assertEquals(1, page.getSchedules().size());
    Schedule schedule = page.getSchedules().get(0);
    assertEquals("conveyorBelt", schedule.getMachine());
    assertEquals(TODAY + "T00:00", schedule.getStartTime());
    assertEquals(DurationUnit.MINUTES, schedule.getDurationUnit());
    assertEquals(RepeatUnit.WEEKS, schedule.getRepeatUnit());
    assertFalse(schedule.isExactTimeSpecified());
    assertFalse(schedule.isApplyToMonitoring());
  }

  @Test
  void createsNothingFromInvalidInput() {
    SchedulingOverview page = openPage();
    ScheduleForm form = beltCheck();
    form.setStartDate("");

    form.submit().accept(null);

    assertEquals("Enter a start date", form.getFormMessage());
    assertEquals("Belt check", form.getDescription());
    assertFalse(create(" ", "conveyorBelt", TODAY, 1, 1));
    assertFalse(create("d", "press", TODAY, 1, 1));
    assertFalse(create("d", "highBay", "2027-02-30", 1, 1));
    assertFalse(create("d", "highBay", TODAY, 0, 1));
    assertFalse(create("d", "highBay", TODAY, 1, 0));
    assertTrue(page.getSchedules().isEmpty());
  }

  @Test
  void showsEveryOccurrenceInTheCalendarWithAWarningMark() {
    SchedulingOverview page = openPage();
    assertEquals("March 2027", page.getMonthTitle(page.getShownMonth()));
    beltCheck().submit().accept(null);
    assertTrue(create("Oil", "highBay", TODAY, 2, 1));

    assertEquals(List.of("⚠ 00:00 Belt check · ConveyorBelt #1", "⚠ 00:00 Oil · HighBay #1"), entries(page, TODAY));
    assertEquals(List.of("⚠ 00:00 Belt check · ConveyorBelt #1"), entries(page, "2027-03-17"));
    assertEquals(List.of(), entries(page, "2027-03-18"));
    assertEquals(List.of(), entries(page, "2027-03-03"));

    page.showNext().accept(null);
    assertEquals("April 2027", page.getMonthTitle(page.getShownMonth()));
    assertEquals(List.of("⚠ 00:00 Oil · HighBay #1"), entries(page, "2027-04-10"));
    page.showPrevious().accept(null);
    page.showPrevious().accept(null);
    assertEquals("February 2027", page.getMonthTitle(page.getShownMonth()));
    page.showToday().accept(null);
    assertEquals("March 2027", page.getMonthTitle(page.getShownMonth()));
  }

  @Test
  void exportsAllSchedulesInTheOrderOfCreation() {
    SchedulingOverview page = openPage();
    beltCheck().submit().accept(null);
    assertTrue(create("Say \"when\", then", "vacuumGripper2", "2028-02-29", 2, 3));

    assertEquals("machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified\n"
        + "\"conveyorBelt\",\"Belt check\",\"" + TODAY + "T00:00\",\"30\",\"minutes\",\"1\",\"weeks\",\"false\"\n"
        + "\"vacuumGripper2\",\"Say \"\"when\"\", then\",\"2028-02-29T00:00\",\"2\",\"hours\",\"3\",\"months\",\"false\"\n",
        page.getCsv(page.getSchedules()));
  }

  private static Schedule newest(SchedulingOverview page) {
    return page.getSchedules().stream().max((a, b) -> Long.compare(a.getGemId(), b.getGemId())).orElseThrow();
  }

  private static Schedule add(SchedulingOverview page, String description, String date) {
    assertTrue(create(description, "highBay", date, 1, 1));
    return newest(page);
  }

  private static boolean save(Schedule s, String date, String time, boolean picked) {
    return ((StatusResult) CommandManager.executeCommand(new SaveSchedule(s.getGemId(), s.getDescription(),
        s.getMachine(), date, time, s.getDuration(), s.getDurationUnit().name(), s.getRepeatEvery(),
        s.getRepeatUnit().name(), s.isApplyToMonitoring(), picked))).isSuccessful();
  }

  private static List<String> names(List<Schedule> schedules) {
    return schedules.stream().map(Schedule::getDescription).toList();
  }

  private static ScheduleEditor editor(Schedule schedule, List<String> closings) {
    ScheduleEditor editor = new ScheduleEditor();
    editor.setSchedule(schedule);
    editor.setClosed(event -> closings.add("closed"));
    editor.init();
    return editor;
  }

  @Test
  void listsThreeConfirmedByNextOccurrenceAndThreeUnconfirmedByAge() {
    SchedulingOverview page = openPage();
    // monthly from these days; now is 2027-03-10T12:00
    Schedule later = add(page, "later", "2027-01-20");
    Schedule soon = add(page, "soon", "2026-12-11");
    Schedule far = add(page, "far", "2027-06-01");
    Schedule today = add(page, "today", "2025-01-10");
    for (String name : List.of("open1", "open2", "open3", "open4")) {
      add(page, name, "2027-03-01");
    }
    for (Schedule schedule : List.of(later, soon, far, today)) {
      assertTrue(save(schedule, schedule.getStartTime().substring(0, 10), "13:00", false));
    }

    assertEquals(List.of("today", "soon", "later"), names(page.getUpcoming(page.getSchedules())));
    assertEquals(List.of("open1", "open2", "open3"), names(page.getUnconfirmed(page.getSchedules())));
    assertEquals("2027-03-10 13:00", page.getNextText(today));
    assertEquals("2027-03-11 13:00", page.getNextText(soon));
    assertEquals("HighBay #1: today", page.getSideTitle(today));
    assertEquals("1 hour", page.getDurationText(today));
  }

  @Test
  void confirmsByANewTimeOrAPickedOneOnly() {
    SchedulingOverview page = openPage();
    Schedule schedule = add(page, "d", "2027-04-01");

    assertTrue(save(schedule, "2027-04-02", "00:00", false));
    assertEquals("2027-04-02T00:00", schedule.getStartTime());
    assertFalse(schedule.isExactTimeSpecified());

    assertTrue(save(schedule, "2027-04-02", "08:30", false));
    assertTrue(schedule.isExactTimeSpecified());
    assertTrue(save(schedule, "2027-04-02", "00:00", false));
    assertTrue(schedule.isExactTimeSpecified());

    Schedule picked = add(page, "p", "2027-04-01");
    assertTrue(save(picked, "2027-04-01", "00:00", true));
    assertTrue(picked.isExactTimeSpecified());
    assertTrue(save(picked, "2027-04-01", "00:00", false));
    assertTrue(picked.isExactTimeSpecified());
  }

  @Test
  void editsEveryFieldThroughTheEditor() {
    SchedulingOverview page = openPage();
    beltCheck().submit().accept(null);
    Schedule schedule = newest(page);
    List<String> closings = new ArrayList<>();
    ScheduleEditor editor = editor(schedule, closings);
    assertEquals(List.of("Belt check", "conveyorBelt", TODAY + "T00:00", TODAY + "T00:00", "30", "MINUTES", "1",
        "WEEKS"), List.of(editor.getDescription(), editor.getMachine(), editor.getStartDate(), editor.getStartTime(),
        editor.getDuration(), editor.getDurationUnit(), editor.getInterval(), editor.getIntervalUnit()));
    assertFalse(editor.isApplyToMonitoring());

    editor.setDescription("");
    editor.submit().accept(null);
    assertEquals("Enter a description", editor.getFormMessage());
    editor.setDescription("Oil");
    editor.setStartTime("");
    editor.submit().accept(null);
    assertEquals("Enter a start time", editor.getFormMessage());
    assertEquals("Belt check", schedule.getDescription());
    assertTrue(closings.isEmpty());

    editor.setMachine("highBay");
    editor.setStartDate("2027-05-01T00:00:00");
    editor.setStartTime("1970-01-01T08:30:00");
    editor.setDuration("2");
    editor.setDurationUnit("HOURS");
    editor.setInterval("3");
    editor.setIntervalUnit("MONTHS");
    editor.setApplyToMonitoring(true);
    editor.submit().accept(null);

    assertEquals(List.of("closed"), closings);
    ScheduleDetails details = new ScheduleDetails();
    details.setSchedule(schedule);
    details.init();
    assertEquals(List.of("Oil", "HighBay #1", "2027-05-01 08:30", "2 hours", "every 3 months", "yes"),
        details.getDetailLabels().stream().map(label -> details.getDetailValue(schedule, label)).toList());
    assertFalse(details.isUnconfirmed(schedule));
    assertEquals(List.of("Oil"), names(page.getUpcoming(page.getSchedules())));
    assertTrue(page.getUnconfirmed(page.getSchedules()).isEmpty());
    assertEquals(List.of("08:30 Oil · HighBay #1"), entries(page, "2027-05-01"));
  }

  @Test
  void changesNothingOnAnInvalidSave() {
    SchedulingOverview page = openPage();
    Schedule schedule = add(page, "d", "2027-04-01");

    assertFalse(save(schedule, "2027-02-30", "08:00", false));
    assertFalse(save(schedule, "2027-04-01", "25:00", true));
    assertFalse(((StatusResult) CommandManager.executeCommand(new SaveSchedule(schedule.getGemId(), "x", "highBay",
        "2027-04-01", "08:00", 0, "HOURS", 1, "DAYS", true, true))).isSuccessful());
    assertFalse(((StatusResult) CommandManager.executeCommand(new SaveSchedule(schedule.getGemId() + 999, "x",
        "highBay", "2027-04-01", "08:00", 1, "HOURS", 1, "DAYS", true, true))).isSuccessful());

    assertEquals("d", schedule.getDescription());
    assertEquals("2027-04-01T00:00", schedule.getStartTime());
    assertFalse(schedule.isExactTimeSpecified());
    assertFalse(schedule.isApplyToMonitoring());
  }

  @Test
  void deletesByIdentifierFromTheDetails() {
    SchedulingOverview page = openPage();
    Schedule gone = add(page, "gone", "2027-04-01");
    add(page, "stays", "2027-04-01");
    long id = gone.getGemId();
    page.openDetails(gone).accept(null);
    assertTrue(page.isDetailsOpen());
    assertFalse(page.isEditorShown(page.isEditing()));
    assertEquals(List.of("gone"), names(page.getChosen(page.getSchedules(), page.getSelectedId())));
    page.switchToEditor(gone).accept(null);
    assertTrue(page.isEditorShown(page.isEditing()));
    ScheduleDetails details = new ScheduleDetails();
    details.setSchedule(gone);
    details.setClosed(page.closeDialog());
    details.init();

    details.discard(gone).accept(null);

    assertFalse(page.isDetailsOpen());
    assertEquals(List.of("stays"), names(page.getSchedules()));
    assertEquals(List.of("stays"), names(page.getUnconfirmed(page.getSchedules())));
    assertTrue(page.getChosen(page.getSchedules(), page.getSelectedId()).isEmpty());
    assertFalse(page.getCsv(page.getSchedules()).contains("gone"));
    assertFalse(((StatusResult) CommandManager.executeCommand(new DeleteSchedule(id))).isSuccessful());
  }

  /** The advisor as the editor shows it, with the editor's duration and its pick. */
  private static SlotAdvisor advisor(ScheduleEditor editor) {
    SlotAdvisor advisor = new SlotAdvisor();
    advisor.setPicked(editor.pickTime());
    advisor.setDuration(editor.getDuration());
    advisor.setDurationUnit(editor.getDurationUnit());
    advisor.init();
    return advisor;
  }

  @Test
  void picksASuggestedSlotAndConfirmsTheScheduleBySaving() {
    SchedulingOverview page = openPage();
    beltCheck().submit().accept(null);
    Schedule schedule = newest(page);
    ScheduleEditor editor = editor(schedule, new ArrayList<>());
    editor.setDuration("120");
    SlotAdvisor advisor = advisor(editor);
    String from = advisor.getPeakStart();
    String to = advisor.getPeakEnd();
    assertEquals("Best slot: 23:00\u201301:00, 6 % depletion",
        advisor.getBestText("120", "MINUTES", from, to));
    assertEquals("Alternative: 00:15\u201302:15, 16 % depletion",
        advisor.getAlternativeText("120", "MINUTES", from, to));

    editor.setDuration("60");
    advisor.setDuration("60");
    advisor.pickBest().accept(null);

    assertEquals(TODAY + "T23:30", editor.getStartTime());
    assertFalse(schedule.isExactTimeSpecified());
    assertEquals("30", "" + schedule.getDuration());

    editor.submit().accept(null);

    assertTrue(schedule.isExactTimeSpecified());
    assertEquals(TODAY + "T23:30", schedule.getStartTime());
    assertEquals(60, schedule.getDuration());
  }

  @Test
  void countsAPickOfTheUnchangedTimeAndForgetsACancelledOne() {
    SchedulingOverview page = openPage();
    Schedule schedule = add(page, "d", "2027-04-01");
    ScheduleEditor cancelled = editor(schedule, new ArrayList<>());
    advisor(cancelled).pickAlternative().accept(null);
    cancelled.cancel().accept(null);
    assertEquals("2027-04-01T00:00", schedule.getStartTime());
    assertFalse(schedule.isExactTimeSpecified());

    ScheduleEditor editor = editor(schedule, new ArrayList<>());
    editor.pickTime().accept("00:00");
    editor.submit().accept(null);

    assertEquals("2027-04-01T00:00", schedule.getStartTime());
    assertTrue(schedule.isExactTimeSpecified());
  }

  @Test
  void keepsTheChartDataWhileTheWindowStays() {
    SlotAdvisor advisor = new SlotAdvisor();
    advisor.init();
    Object data = advisor.getProfileData("08:00", "16:00");
    assertTrue(data == advisor.getProfileData("1970-01-01T08:00:00", "16:00"));
    assertFalse(data == advisor.getProfileData("09:00", "16:00"));
    assertTrue(advisor.lacksWindow("", "16:00"));
    assertFalse(advisor.hasAlternative("60", "MINUTES", "08:00", "08:00"));
  }
}
