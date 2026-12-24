/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.DtpsManager;
import dtps.Schedule;
import dtps.ScheduleDurationUnit;
import dtps.ScheduleRepeatUnit;
import dtps.SchedulingCommands;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.logic.ScheduleCalendar;
import gui.logic.ScheduleDates;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * The scheduling overview as a simulated client sees it: the form and its refusals, what a create
 * sends, the month navigation and the calendar's lists. Angular is not involved: layout, colours and
 * redrawing are checked in a browser.
 */
class SchedulingOverviewTest extends DtpsMockTestSetup {

  private final RecordingSchedulingHandler handler = new RecordingSchedulingHandler();

  /** What the page asked the backend for: one line per create. */
  private final List<String> creates = handler.creates;

  SchedulingOverviewTest() {
    super(ClientSetup.of(1));
  }

  @AfterEach
  void removeHandler() {
    SchedulingCommands.install(null);
  }

  /** The page of a day on which it is 24 December 2026, with a command handler that records. */
  private SchedulingOverview open() {
    SchedulingCommands.install(handler);
    getBackend().activate();
    getClients(0).activate();
    SchedulingOverview page = new SchedulingOverview() {
      @Override
      protected String todayText() {
        return "2026-12-24";
      }

      @Override
      protected long nowMinutes() {
        return ScheduleDates.parseMinutes("2026-12-24T12:00");
      }
    };
    page.setSchedules(DtpsManager.getScheduleList());
    page.init();
    return page;
  }

  private static void fill(SchedulingOverview page, String description, String machine, String date, String duration,
                           String durationUnit, String every, String repeatUnit) {
    page.setDescriptionEntry(description);
    page.setMachineEntry(machine);
    page.setDateEntry(date);
    page.setDurationEntry(duration);
    page.setDurationUnitEntry(durationUnit);
    page.setEveryEntry(every);
    page.setRepeatUnitEntry(repeatUnit);
  }

  private void backendSchedule(String description, String machine, String start, boolean confirmed) {
    getBackend().activate();
    DtpsManager.scheduleBuilder().description(description).machine(machine).duration(30)
        .durationUnit(ScheduleDurationUnit.MINUTES).repeatEvery(1).repeatUnit(ScheduleRepeatUnit.WEEKS)
        .startTime(start).exactTimeSpecified(confirmed).applyToMonitoring(false).build().orElseThrow();
    getClients(0).activate();
  }

  @Test
  void theFormStartsEmptyOnTheMonthOfToday() {
    SchedulingOverview page = open();

    assertEquals("", page.getDescriptionEntry());
    assertEquals("", page.getMachineEntry());
    assertEquals("", page.getDateEntry());
    assertEquals("", page.getDurationEntry());
    assertEquals("", page.getDurationUnitEntry());
    assertEquals("", page.getEveryEntry());
    assertEquals("", page.getRepeatUnitEntry());
    assertEquals(2026, page.getYear());
    assertEquals(12, page.getMonth());
    assertEquals("December 2026", page.getMonthTitle());
    assertEquals(List.of(), page.getProblemLines());
  }

  @Test
  void theChoicesAreTheSixMachinesAndTheUnitsAfterAnEmptyOffer() {
    SchedulingOverview page = open();

    assertEquals(7, page.getMachineOptions().size());
    assertEquals("", page.getMachineOptions().get(0).getValue());
    assertEquals("conveyorBelt", page.getMachineOptions().get(3).getValue());
    assertEquals("ConveyorBelt #1", page.getMachineOptions().get(3).getDisplay());
    assertEquals("vacuumGripper2", page.getMachineOptions().get(4).getValue());
    assertEquals(3, page.getDurationUnitOptions().size());
    assertEquals(6, page.getRepeatUnitOptions().size());
    assertEquals("weeks", page.getRepeatUnitOptions().get(3).getValue());
  }

  @Test
  void aRefusedFormSendsNothingAndKeepsWhatWasEntered() {
    SchedulingOverview page = open();
    fill(page, "  ", "conveyorBelt", "2026-02-31", "0", "minutes", "1", "weeks");

    page.createSchedule().accept(null);

    assertEquals(List.of(), creates);
    assertEquals(3, page.getProblemLines().size(), "" + page.getProblemLines());
    assertTrue(page.getProblemLines().get(0).contains("description"));
    assertEquals("conveyorBelt", page.getMachineEntry(), "the entered values stay");
    assertEquals("2026-02-31", page.getDateEntry());
    assertEquals("0", page.getDurationEntry());
  }

  @Test
  void anEmptyFormIsRefusedWithEveryProblem() {
    SchedulingOverview page = open();
    page.createSchedule().accept(null);

    assertEquals(List.of(), creates);
    assertEquals(7, page.getProblemLines().size());
  }

  @Test
  void aGoodFormSendsTheEnteredValuesAndClears() {
    SchedulingOverview page = open();
    fill(page, " Belt check ", "conveyorBelt", "2026-12-24", "30", "minutes", "1", "weeks");
    page.setMessageText("old");

    page.createSchedule().accept(null);

    assertEquals(List.of("Belt check|conveyorBelt|2026-12-24|30|minutes|1|weeks"), creates);
    assertEquals(List.of(), page.getProblemLines());
    assertEquals("", page.getDescriptionEntry());
    assertEquals("", page.getMachineEntry());
    assertEquals("", page.getDateEntry());
    assertEquals("", page.getDurationEntry());
    assertEquals("", page.getDurationUnitEntry());
    assertEquals("", page.getEveryEntry());
    assertEquals("", page.getRepeatUnitEntry());
  }

  @Test
  void aDateWithATimeFromTheDateInputIsSentAsADate() {
    SchedulingOverview page = open();
    fill(page, "d", "highBay", "2026-12-10T00:00:00", "1", "hours", "1", "days");

    page.createSchedule().accept(null);

    assertEquals(List.of("d|highBay|2026-12-10|1|hours|1|days"), creates);
  }

  @Test
  void aCommandThatIsRefusedByTheBackendKeepsTheFormAndSaysSo() {
    SchedulingOverview page = open();
    handler.answer = false;
    fill(page, "d", "highBay", "2026-12-24", "1", "hours", "1", "days");

    page.createSchedule().accept(null);

    assertEquals(List.of("The schedule could not be created."), page.getProblemLines());
    assertEquals("d", page.getDescriptionEntry());
  }

  @Test
  void theMonthMovesAcrossYearEndsAndTodayComesBack() {
    SchedulingOverview page = open();

    page.showNext().accept(null);
    assertEquals("January 2027", page.getMonthTitle());
    page.showNext().accept(null);
    assertEquals("February 2027", page.getMonthTitle());
    page.showPrevious().accept(null);
    page.showPrevious().accept(null);
    page.showPrevious().accept(null);
    assertEquals("November 2026", page.getMonthTitle());
    page.showToday().accept(null);
    assertEquals("December 2026", page.getMonthTitle());
  }

  @Test
  void theDaysAreTheWeeksOfTheMonthAndStayTheSameInstanceWhileTheMonthDoes() {
    SchedulingOverview page = open();

    List<String> december = page.getDays();
    assertEquals(35, december.size());
    assertSame(december, page.getDays());
    assertEquals(ScheduleCalendar.weekdayTexts(), page.getWeekdays());

    page.showNext().accept(null);
    assertEquals(35, page.getDays().size());
    assertEquals("2026-12-28", page.getDays().get(0));
  }

  @Test
  void theCsvOffersAllSchedulesInCreationOrderUnderItsFileName() {
    backendSchedule("first", "highBay", "2026-12-24T00:00", false);
    backendSchedule("second", "sortingLine", "2026-12-25T00:00", false);
    SchedulingOverview page = open();

    assertEquals("schedules.csv", page.getCsvFileName());
    String[] lines = page.getCsvText().split("\n");
    assertEquals(3, lines.length);
    assertTrue(lines[1].startsWith("\"highBay\",\"first\""));
    assertTrue(lines[2].startsWith("\"sortingLine\",\"second\""));
  }

  @Test
  void aCalendarDayListsTheOccurrencesOfEachMachineWithTheWarningMark() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    backendSchedule("Check", "highBay", "2026-12-24T08:00", true);
    SchedulingOverview page = open();

    CalendarDay day = new CalendarDay();
    day.setDayText("2026-12-24");
    day.setSchedules(page.getSchedules());
    day.init();

    assertEquals("24", day.getDayNumber());
    assertEquals(1, day.conveyorBeltEntries().size());
    assertEquals(ScheduleCalendar.WARNING_MARK + "00:00 Belt check (ConveyorBelt #1)",
        day.conveyorBeltLabel(day.conveyorBeltEntries().get(0)));
    assertEquals(1, day.highBayEntries().size());
    assertEquals("08:00 Check (HighBay #1)", day.highBayLabel(day.highBayEntries().get(0)));
    assertEquals(List.of(), day.sortingLineEntries());
    assertEquals(List.of(), day.vacuumGripper1Entries());
    assertEquals(List.of(), day.vacuumGripper2Entries());
    assertEquals(List.of(), day.multiProcessingEntries());
    assertSame(day.conveyorBeltEntries(), day.conveyorBeltEntries(), "the same instance while nothing changes");

    day.setDayText("2026-12-25");
    assertEquals(List.of(), day.conveyorBeltEntries());
    day.setDayText("2026-12-31");
    assertEquals(1, day.conveyorBeltEntries().size(), "a week later");
  }

  @Test
  void aCalendarDayWithoutItsInputsIsEmpty() {
    CalendarDay day = new CalendarDay();
    day.init();

    assertEquals("", day.getDayNumber());
    assertEquals(List.of(), day.highBayEntries());
  }

  @Test
  void selectingAnEntryReportsTheIdentifierOfItsScheduleThroughTheEvent() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    backendSchedule("Check", "highBay", "2026-12-24T08:00", true);
    SchedulingOverview page = open();
    List<String> reported = new ArrayList<>();
    CalendarDay day = new CalendarDay();
    day.setDayText("2026-12-24");
    day.setSchedules(page.getSchedules());
    day.setSelected(reported::add);
    day.init();

    day.selectConveyorBelt(day.conveyorBeltEntries().get(0)).accept(null);
    day.selectHighBay(day.highBayEntries().get(0)).accept(null);

    assertEquals(List.of("" + page.getSchedules().get(0).getGemId(), "" + page.getSchedules().get(1).getGemId()),
        reported);
  }

  // ---- the two lists

  private static List<String> descriptions(List<Schedule> schedules) {
    List<String> names = new ArrayList<>();
    for (Schedule schedule : schedules) {
      names.add(schedule.getDescription());
    }
    return names;
  }

  @Test
  void ac13TheBeltCheckIsListedAsUnconfirmedAndNotAsConfirmed() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    SchedulingOverview page = open();

    assertEquals(List.of("Belt check"), descriptions(page.getUnconfirmedSchedules()));
    assertEquals(List.of(), page.getConfirmedSchedules());
    assertEquals("⚠ Belt check: ConveyorBelt #1, 30 minutes",
        page.unconfirmedText(page.getUnconfirmedSchedules().get(0)));
  }

  @Test
  void theConfirmedListHoldsTheThreeSoonestSchedulesSoonestFirst() {
    backendSchedule("e", "highBay", "2027-03-01T08:00", true);
    backendSchedule("b", "highBay", "2026-12-26T08:00", true);
    backendSchedule("d", "highBay", "2027-01-15T08:00", true);
    backendSchedule("a", "conveyorBelt", "2026-12-24T13:00", true);
    backendSchedule("c", "sortingLine", "2026-12-30T08:00", true);
    SchedulingOverview page = open();

    assertEquals(List.of("a", "b", "c"), descriptions(page.getConfirmedSchedules()));
    assertSame(page.getConfirmedSchedules(), page.getConfirmedSchedules(), "the same instance while nothing changes");
    assertEquals("a: ConveyorBelt #1, 30 minutes, 2026-12-24 13:00",
        page.confirmedText(page.getConfirmedSchedules().get(0)));
  }

  @Test
  void theUnconfirmedListHoldsTheThreeFirstCreatedInTheirOrder() {
    for (String name : new String[] {"one", "two", "three", "four", "five"}) {
      backendSchedule(name, "highBay", "2026-12-30T00:00", false);
    }
    SchedulingOverview page = open();

    assertEquals(List.of("one", "two", "three"), descriptions(page.getUnconfirmedSchedules()));
  }

  // ---- the details

  @Test
  void selectingAnOccurrenceOpensTheDetailsOfItsSchedule() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    SchedulingOverview page = open();
    Schedule belt = page.getSchedules().get(0);

    page.openOccurrence().accept("" + belt.getGemId());

    assertTrue(page.isDetailsOpen());
    assertFalse(page.isEditing());
    assertEquals(List.of(belt), page.getSelection());
    assertSame(page.getSelection(), page.getSelection());
  }

  @Test
  void anOccurrenceOfAnUnknownScheduleOpensNothing() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    SchedulingOverview page = open();

    page.openOccurrence().accept("9999");

    assertFalse(page.isDetailsOpen());
    assertEquals(List.of(), page.getSelection());
  }

  @Test
  void aConfirmedEntryOpensItsDetails() {
    backendSchedule("Check", "highBay", "2026-12-25T08:00", true);
    SchedulingOverview page = open();

    page.openSchedule(page.getConfirmedSchedules().get(0)).accept(null);

    assertTrue(page.isDetailsOpen());
    assertFalse(page.isEditing());
    assertEquals(1, page.getSelection().size());
  }

  @Test
  void theDetailsComponentShowsTheScheduleAndTheHintWhileUnconfirmed() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    SchedulingOverview page = open();
    ScheduleDetails details = new ScheduleDetails();
    details.setSchedule(page.getSchedules().get(0));
    details.init();

    assertEquals("Belt check", details.getDescriptionLine());
    assertEquals("Machine: ConveyorBelt #1", details.getMachineLine());
    assertEquals("Start: 2026-12-24 00:00", details.getStartLine());
    assertEquals("Duration: 30 minutes", details.getDurationLine());
    assertEquals("Repeats every 1 week", details.getIntervalLine());
    assertEquals("Applied to monitoring: no", details.getMonitoringLine());
    assertTrue(details.hasHint());
    assertTrue(details.getHintLine().contains("not confirmed"));
  }

  @Test
  void theDetailsOfAConfirmedScheduleHaveNoHintAndAnEmptyOneIsEmpty() {
    backendSchedule("Check", "highBay", "2026-12-25T08:00", true);
    SchedulingOverview page = open();
    ScheduleDetails details = new ScheduleDetails();
    details.setSchedule(page.getSchedules().get(0));
    details.init();
    assertFalse(details.hasHint());

    ScheduleDetails empty = new ScheduleDetails();
    empty.init();
    assertEquals("", empty.getDescriptionLine());
    assertFalse(empty.hasHint());
  }

  // ---- editing

  @Test
  void theEditActionOfAnUnconfirmedEntryOpensTheEditFormFilledWithTheSchedule() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    SchedulingOverview page = open();

    page.editSchedule(page.getUnconfirmedSchedules().get(0)).accept(null);

    assertTrue(page.isDetailsOpen());
    assertTrue(page.isEditing());
    assertEquals("Belt check", page.getEditDescription());
    assertEquals("conveyorBelt", page.getEditMachine());
    assertEquals("2026-12-24", page.getEditDate());
    assertEquals("00:00", page.getEditTime());
    assertEquals("30", page.getEditDuration());
    assertEquals("minutes", page.getEditDurationUnit());
    assertEquals("1", page.getEditEvery());
    assertEquals("weeks", page.getEditRepeatUnit());
    assertFalse(page.isEditApply());
  }

  @Test
  void theEditButtonOfTheDetailsFillsTheFormAndCancelLeavesItWithoutSending() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    SchedulingOverview page = open();
    page.openOccurrence().accept("" + page.getSchedules().get(0).getGemId());

    page.startEdit().accept(null);
    assertTrue(page.isEditing());
    page.setEditDescription("changed");
    page.cancelEdit().accept(null);

    assertFalse(page.isEditing());
    assertTrue(page.isDetailsOpen());
    assertEquals(List.of(), handler.saves);
  }

  @Test
  void aGoodSaveSendsEveryFieldWithTheDateAndTimeReducedAndThePickedFlagFalse() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    SchedulingOverview page = open();
    Schedule belt = page.getSchedules().get(0);
    page.editSchedule(belt).accept(null);
    page.setEditDescription(" Renamed ");
    page.setEditMachine("highBay");
    page.setEditDate("2026-12-30T00:00:00");
    page.setEditTime("08:30:00");
    page.setEditDuration("2");
    page.setEditDurationUnit("hours");
    page.setEditEvery("3");
    page.setEditRepeatUnit("days");
    page.setEditApply(true);

    page.saveEdit().accept(null);

    assertEquals(List.of(belt.getGemId() + "|Renamed|highBay|2026-12-30|08:30|2|hours|3|days|true|false"),
        handler.saves);
    assertFalse(page.isEditing(), "the form closes");
    assertEquals(List.of(), page.getEditProblemLines());
  }

  @Test
  void anInvalidSaveSendsNothingAndNamesEveryProblem() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    SchedulingOverview page = open();
    page.editSchedule(page.getSchedules().get(0)).accept(null);
    page.setEditDescription("  ");
    page.setEditTime("25:00");
    page.setEditDuration("0");

    page.saveEdit().accept(null);

    assertEquals(List.of(), handler.saves);
    assertTrue(page.isEditing(), "the form stays open");
    assertEquals(3, page.getEditProblemLines().size(), "" + page.getEditProblemLines());
    assertTrue(page.getEditProblemLines().get(0).contains("description"));
    assertTrue(page.getEditProblemLines().get(2).contains("time of day"));
    assertEquals("25:00", page.getEditTime(), "the entered values stay");
  }

  @Test
  void aSaveThatTheBackendRefusesKeepsTheFormAndSaysSo() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    SchedulingOverview page = open();
    page.editSchedule(page.getSchedules().get(0)).accept(null);
    handler.answer = false;

    page.saveEdit().accept(null);

    assertEquals(1, handler.saves.size());
    assertTrue(page.isEditing());
    assertEquals(List.of("The schedule could not be saved."), page.getEditProblemLines());
  }

  // ---- the peak window and the suggested slots

  private SchedulingOverview editing() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    SchedulingOverview page = open();
    page.editSchedule(page.getSchedules().get(0)).accept(null);
    return page;
  }

  private static List<String> labels(SchedulingOverview page) {
    List<String> labels = new ArrayList<>();
    for (String suggestion : page.getSuggestions()) {
      labels.add(page.suggestionLabel(suggestion));
    }
    return labels;
  }

  @Test
  void theEditorOpensWithTheDefaultPeakWindowAndNoPickedTime() {
    SchedulingOverview page = editing();

    assertEquals("08:00", page.getPeakStartEntry());
    assertEquals("16:00", page.getPeakEndEntry());
    assertEquals("", page.getPickedTime());
    assertEquals("", page.getSuggestionNote());
  }

  @Test
  void theSuggestionsFollowTheDurationItsUnitAndTheWindow() {
    SchedulingOverview page = editing();

    page.setEditDuration("120");
    assertEquals(List.of("23:00-01:00 (6 %)", "00:15-02:15 (16 %)"), labels(page));
    page.setEditDuration("60");
    assertEquals(List.of("23:30-00:30 (3 %)", "00:30-01:30 (12 %)"), labels(page));
    page.setEditDuration("2");
    page.setEditDurationUnit("hours");
    assertEquals(List.of("23:00-01:00 (6 %)", "00:15-02:15 (16 %)"), labels(page), "2 hours");
    page.setEditDuration("abc");
    assertEquals(List.of("23:30-00:30 (3 %)", "00:30-01:30 (12 %)"), labels(page), "an invalid duration is 60");
    page.setEditDurationUnit("minutes");
    page.setEditDuration("60");
    page.setPeakStartEntry("20:00");
    page.setPeakEndEntry("22:00");
    assertEquals(2, labels(page).size());
    assertFalse(labels(page).get(0).startsWith("23:30"), "another window, other slots");
    assertSame(page.getSuggestions(), page.getSuggestions(), "the same instance while nothing changes");
  }

  @Test
  void aTimeInputThatHandsOverSecondsIsAccepted() {
    SchedulingOverview page = editing();
    page.setEditDuration("60");
    page.setPeakStartEntry("08:00:00");
    page.setPeakEndEntry("16:00:00");

    assertEquals(List.of("23:30-00:30 (3 %)", "00:30-01:30 (12 %)"), labels(page));
  }

  @Test
  void aWindowThatIsNotTwoTimesOfDayGivesNoSuggestionAndSaysSo() {
    SchedulingOverview page = editing();
    page.setPeakStartEntry("25:00");

    assertEquals(List.of(), page.getSuggestions());
    assertTrue(page.getSuggestionNote().contains("peak window"));
    page.setPeakStartEntry("");
    assertEquals(List.of(), page.getSuggestions());
    page.setPeakStartEntry("08:00");
    assertEquals(2, page.getSuggestions().size());
    assertEquals("", page.getSuggestionNote());
  }

  @Test
  void theChartHasTheProfileAndTheWindowAt96PointsAndStaysTheSameObject() {
    SchedulingOverview page = editing();

    assertEquals(2, page.getProfileChart().getEntriesList().size());
    assertEquals(96, page.getProfileChart().getEntriesList().get(0).getDataList().size());
    assertEquals(96, page.getProfileChart().getEntriesList().get(1).getDataList().size());
    assertEquals(96, page.getProfileChart().getLabelsList().size());
    assertSame(page.getProfileChart(), page.getProfileChart());
    Object before = page.getProfileChart();
    page.setPeakStartEntry("25:00");
    assertSame(before, page.getProfileChart(), "an invalid window keeps the last chart");
    page.setPeakStartEntry("07:00");
    assertFalse(before == page.getProfileChart(), "a new window draws a new chart");
  }

  @Test
  void pickingASlotSetsOnlyTheTimeOfDayAndNothingIsSentOrStored() {
    SchedulingOverview page = editing();
    page.setEditDuration("60");
    String date = page.getEditDate();

    page.pickSuggestion(page.getSuggestions().get(0)).accept(null);

    assertEquals("23:30", page.getEditTime());
    assertEquals("23:30", page.getPickedTime());
    assertEquals(date, page.getEditDate());
    assertEquals("60", page.getEditDuration());
    assertEquals("conveyorBelt", page.getEditMachine());
    assertEquals(List.of(), handler.saves);
    assertEquals("2026-12-24T00:00", page.getSchedules().get(0).getStartTime());
  }

  @Test
  void ac14PickTheBestSlotOf60MinutesAndSaveSendsThePickedFlag() {
    SchedulingOverview page = editing();
    Schedule belt = page.getSchedules().get(0);
    page.setEditDuration("120");
    page.setEditDuration("60");

    page.pickSuggestion(page.getSuggestions().get(0)).accept(null);
    page.saveEdit().accept(null);

    assertEquals(List.of(belt.getGemId() + "|Belt check|conveyorBelt|2026-12-24|23:30|60|minutes|1|weeks|false|true"),
        handler.saves);
    assertEquals("", page.getPickedTime(), "the flag is spent by the save");
  }

  @Test
  void aSlotThatStartsAtTheStoredTimeStillSendsTheFlag() {
    SchedulingOverview page = editing();
    page.setEditDuration("60");
    page.setPeakStartEntry("12:00");
    page.setPeakEndEntry("13:00");
    assertEquals("00:00-01:00", page.suggestionLabel(page.getSuggestions().get(0)).substring(0, 11));

    page.pickSuggestion(page.getSuggestions().get(0)).accept(null);
    page.saveEdit().accept(null);

    assertEquals(1, handler.saves.size());
    assertTrue(handler.saves.get(0).endsWith("|00:00|60|minutes|1|weeks|false|true"), handler.saves.get(0));
  }

  @Test
  void aTimeTypedAfterPickingWithdrawsTheFlag() {
    SchedulingOverview page = editing();
    page.setEditDuration("60");
    page.pickSuggestion(page.getSuggestions().get(0)).accept(null);

    page.setEditTime("09:15");
    page.saveEdit().accept(null);

    assertTrue(handler.saves.get(0).endsWith("|09:15|60|minutes|1|weeks|false|false"), handler.saves.get(0));
  }

  @Test
  void aTimeTypedAndThenTheSameAsThePickedOneCountsAsPicked() {
    SchedulingOverview page = editing();
    page.setEditDuration("60");
    page.pickSuggestion(page.getSuggestions().get(0)).accept(null);
    page.setEditTime("09:15");
    page.setEditTime("23:30");
    page.saveEdit().accept(null);

    assertTrue(handler.saves.get(0).endsWith("|23:30|60|minutes|1|weeks|false|true"), handler.saves.get(0));
  }

  @Test
  void cancellingClearsThePickAndOpeningAgainRestoresTheDefaultWindow() {
    SchedulingOverview page = editing();
    page.setEditDuration("60");
    page.setPeakStartEntry("10:00");
    page.pickSuggestion(page.getSuggestions().get(0)).accept(null);

    page.cancelEdit().accept(null);

    assertEquals("", page.getPickedTime());
    assertEquals(List.of(), handler.saves);
    page.startEdit().accept(null);
    assertEquals("08:00", page.getPeakStartEntry());
    assertEquals("", page.getPickedTime());
    assertEquals("00:00", page.getEditTime(), "the stored time again");
  }

  @Test
  void aSaveWithoutPickingSendsNoFlag() {
    SchedulingOverview page = editing();
    page.setEditTime("08:30");

    page.saveEdit().accept(null);

    assertTrue(handler.saves.get(0).endsWith("|08:30|30|minutes|1|weeks|false|false"), handler.saves.get(0));
  }

  // ---- deleting

  @Test
  void deletingSendsTheIdentifierAndClosesTheDetails() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    SchedulingOverview page = open();
    Schedule belt = page.getSchedules().get(0);
    page.openOccurrence().accept("" + belt.getGemId());

    page.deleteSelected().accept(null);

    assertEquals(List.of(belt.getGemId()), handler.deletes);
    assertFalse(page.isDetailsOpen());
  }

  @Test
  void aDeleteThatTheBackendRefusesKeepsTheDetailsOpenAndSaysSo() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    SchedulingOverview page = open();
    page.openOccurrence().accept("" + page.getSchedules().get(0).getGemId());
    handler.answer = false;

    page.deleteSelected().accept(null);

    assertTrue(page.isDetailsOpen());
    assertEquals(List.of("The schedule could not be deleted."), page.getEditProblemLines());
  }

  // ---- live

  @Test
  void aScheduleThatIsDeletedLeavesTheListsAndClosesItsOpenDetails() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    backendSchedule("Other", "highBay", "2026-12-25T00:00", false);
    SchedulingOverview page = open();
    Schedule belt = page.getSchedules().get(0);
    page.openOccurrence().accept("" + belt.getGemId());
    assertEquals(2, page.getUnconfirmedSchedules().size());

    getBackend().activate();
    DtpsManager.deleteSchedule(belt.getGemId());
    getClients(0).activate();
    page.notifyScheduleDeleted(belt.getGemId());

    assertEquals(List.of("Other"), descriptions(page.getUnconfirmedSchedules()));
    assertEquals(List.of(), page.getSelection());
    assertFalse(page.isDetailsOpen());
    assertFalse(page.isEditing());
  }

  @Test
  void aDeletedScheduleThatWasNotOpenLeavesTheDetailsOfAnotherOpen() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    backendSchedule("Other", "highBay", "2026-12-25T00:00", false);
    SchedulingOverview page = open();
    Schedule belt = page.getSchedules().get(0);
    Schedule other = page.getSchedules().get(1);
    page.openOccurrence().accept("" + other.getGemId());

    getBackend().activate();
    DtpsManager.deleteSchedule(belt.getGemId());
    getClients(0).activate();
    page.notifyScheduleDeleted(belt.getGemId());

    assertTrue(page.isDetailsOpen());
    assertEquals(1, page.getSelection().size());
  }

  @Test
  void aConfirmedScheduleMovesBetweenTheListsWhenItsValuesChange() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    SchedulingOverview page = open();
    assertEquals(1, page.getUnconfirmedSchedules().size());
    assertEquals(0, page.getConfirmedSchedules().size());

    getBackend().activate();
    Schedule belt = DtpsManager.getScheduleList().get(0);
    belt.setStartTime("2026-12-25T08:30");
    belt.setExactTimeSpecified(true);
    getClients(0).activate();

    assertEquals(0, page.getUnconfirmedSchedules().size());
    assertEquals(List.of("Belt check"), descriptions(page.getConfirmedSchedules()));
  }

  @Test
  void aScheduleAddedLaterReachesTheListsAndIsWatched() {
    SchedulingOverview page = open();
    assertEquals(0, page.getUnconfirmedSchedules().size());

    backendSchedule("Late", "highBay", "2026-12-30T00:00", false);
    page.notifyScheduleAdded(DtpsManager.getScheduleList().get(0));

    assertEquals(List.of("Late"), descriptions(page.getUnconfirmedSchedules()));
  }

  @Test
  void selectingWithoutAnEventDoesNothing() {
    backendSchedule("Belt check", "conveyorBelt", "2026-12-24T00:00", false);
    SchedulingOverview page = open();
    CalendarDay day = new CalendarDay();
    day.setDayText("2026-12-24");
    day.setSchedules(page.getSchedules());
    day.init();

    day.selectConveyorBelt(day.conveyorBeltEntries().get(0)).accept(null);
  }
}
