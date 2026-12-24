/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.DtpsManager;
import dtps.Schedule;
import dtps.ScheduleDurationUnit;
import dtps.ScheduleRepeatUnit;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The two lists beside the calendar and the details texts (SRS SCH-3, SCH-4; I-4, I-8). */
class ScheduleListsTest extends DtpsMockTestSetup {

  /** 2026-12-24 12:00, the minute "now" of these tests. */
  private static final long NOW = ScheduleDates.parseMinutes("2026-12-24T12:00");

  ScheduleListsTest() {
    super(ClientSetup.of(0));
  }

  private static Schedule schedule(String description, String start, boolean confirmed) {
    return DtpsManager.scheduleBuilder().description(description).machine("conveyorBelt").duration(30)
        .durationUnit(ScheduleDurationUnit.MINUTES).repeatEvery(1).repeatUnit(ScheduleRepeatUnit.WEEKS)
        .startTime(start).exactTimeSpecified(confirmed).applyToMonitoring(false).build().orElseThrow();
  }

  private static List<String> names(List<Schedule> schedules) {
    List<String> names = new ArrayList<>();
    for (Schedule schedule : schedules) {
      names.add(schedule.getDescription());
    }
    return names;
  }

  // ---- the confirmed list

  @Test
  void theThreeSoonestConfirmedSchedulesAreListedSoonestFirst() {
    List<Schedule> schedules = new ArrayList<>();
    schedules.add(schedule("e", "2027-03-01T08:00", true));
    schedules.add(schedule("b", "2026-12-26T08:00", true));
    schedules.add(schedule("d", "2027-01-15T08:00", true));
    schedules.add(schedule("a", "2026-12-24T13:00", true));
    schedules.add(schedule("c", "2026-12-30T08:00", true));

    assertEquals(List.of("a", "b", "c"), names(ScheduleLists.confirmed(schedules, NOW, 3)));
  }

  @Test
  void aWeeklyScheduleThatStartedEarlierIsOrderedByItsNextOccurrence() {
    List<Schedule> schedules = new ArrayList<>();
    // started on Thursday 2026-12-03 08:00: next on Thursday 2026-12-31 08:00
    schedules.add(schedule("weekly", "2026-12-03T08:00", true));
    schedules.add(schedule("later", "2027-01-05T08:00", true));
    schedules.add(schedule("sooner", "2026-12-25T08:00", true));

    List<Schedule> shown = ScheduleLists.confirmed(schedules, NOW, 3);

    assertEquals(List.of("sooner", "weekly", "later"), names(shown));
    assertTrue(ScheduleLists.confirmedText(shown.get(1), NOW).endsWith("2026-12-31 08:00"));
  }

  @Test
  void fewerThanThreeAreAllListed() {
    List<Schedule> schedules = new ArrayList<>();
    schedules.add(schedule("only", "2026-12-25T08:00", true));

    assertEquals(List.of("only"), names(ScheduleLists.confirmed(schedules, NOW, 3)));
    assertEquals(0, ScheduleLists.confirmed(new ArrayList<>(), NOW, 3).size());
    assertEquals(0, ScheduleLists.confirmed(null, NOW, 3).size());
  }

  @Test
  void sameNextOccurrenceKeepsTheOrderOfCreation() {
    List<Schedule> schedules = new ArrayList<>();
    schedules.add(schedule("first", "2026-12-25T08:00", true));
    schedules.add(schedule("second", "2026-12-25T08:00", true));
    schedules.add(schedule("third", "2026-12-25T08:00", true));
    // the list may arrive in another order: the identifier decides
    List<Schedule> shuffled = new ArrayList<>();
    shuffled.add(schedules.get(2));
    shuffled.add(schedules.get(0));
    shuffled.add(schedules.get(1));

    assertEquals(List.of("first", "second", "third"), names(ScheduleLists.confirmed(shuffled, NOW, 3)));
  }

  @Test
  void unconfirmedSchedulesAreNotInTheConfirmedList() {
    List<Schedule> schedules = new ArrayList<>();
    schedules.add(schedule("open", "2026-12-25T00:00", false));
    schedules.add(schedule("fixed", "2026-12-26T08:00", true));

    assertEquals(List.of("fixed"), names(ScheduleLists.confirmed(schedules, NOW, 3)));
  }

  @Test
  void theEntryShowsMachineDurationAndDateAndTime() {
    Schedule belt = schedule("Belt check", "2026-12-24T08:00", true);
    // next occurrence: Thursday 2026-12-31 08:00 (this week's 08:00 has passed)
    assertEquals("Belt check: ConveyorBelt #1, 30 minutes, 2026-12-31 08:00",
        ScheduleLists.confirmedText(belt, NOW));
  }

  // ---- the unconfirmed list

  @Test
  void theThreeFirstCreatedUnconfirmedSchedulesAreListedOldestFirst() {
    List<Schedule> schedules = new ArrayList<>();
    for (String name : new String[] {"one", "two", "three", "four", "five"}) {
      schedules.add(schedule(name, "2026-12-30T00:00", false));
    }
    schedules.add(schedule("confirmed", "2026-12-30T08:00", true));

    assertEquals(List.of("one", "two", "three"), names(ScheduleLists.unconfirmed(schedules, 3)));
  }

  @Test
  void theUnconfirmedEntryHasTheWarningMark() {
    Schedule belt = schedule("Belt check", "2026-12-24T00:00", false);

    assertEquals("⚠ Belt check: ConveyorBelt #1, 30 minutes", ScheduleLists.unconfirmedText(belt));
    assertTrue(ScheduleLists.unconfirmedText(belt).startsWith(ScheduleCalendar.WARNING_MARK));
  }

  @Test
  void ac13TheBeltCheckIsUnconfirmedAndNotConfirmed() {
    List<Schedule> schedules = new ArrayList<>();
    schedules.add(schedule("Belt check", "2026-12-24T00:00", false));

    assertEquals(List.of("Belt check"), names(ScheduleLists.unconfirmed(schedules, 3)));
    assertEquals(0, ScheduleLists.confirmed(schedules, NOW, 3).size());
  }

  @Test
  void confirmingMovesAScheduleBetweenTheLists() {
    Schedule belt = schedule("Belt check", "2026-12-24T00:00", false);
    List<Schedule> schedules = new ArrayList<>();
    schedules.add(belt);
    assertEquals(1, ScheduleLists.unconfirmed(schedules, 3).size());

    belt.setStartTime("2026-12-24T08:30");
    belt.setExactTimeSpecified(true);

    assertEquals(0, ScheduleLists.unconfirmed(schedules, 3).size());
    assertEquals(List.of("Belt check"), names(ScheduleLists.confirmed(schedules, NOW, 3)));
  }

  @Test
  void aScheduleThatHasNotArrivedGivesEmptyTexts() {
    assertEquals("", ScheduleLists.confirmedText(null, NOW));
    assertEquals("", ScheduleLists.unconfirmedText(null));
    assertEquals("", ScheduleLists.durationText(null));
    assertEquals(-1, ScheduleLists.nextOccurrence(null, NOW));
  }

  @Test
  void durationsAreWrittenOutAndSingularForOne() {
    assertEquals("1 minute", ScheduleLists.count(1, "minutes"));
    assertEquals("30 minutes", ScheduleLists.count(30, "minutes"));
    assertEquals("1 week", ScheduleLists.count(1, "weeks"));
    assertEquals("2 hours", ScheduleLists.count(2, "hours"));
  }

  // ---- the details texts

  @Test
  void theDetailsOfAnUnconfirmedScheduleCarryTheHint() {
    Schedule belt = schedule("Belt check", "2026-12-24T00:00", false);

    assertEquals("Belt check", ScheduleDetailText.descriptionLine(belt));
    assertEquals("Machine: ConveyorBelt #1", ScheduleDetailText.machineLine(belt));
    assertEquals("Start: 2026-12-24 00:00", ScheduleDetailText.startLine(belt));
    assertEquals("Duration: 30 minutes", ScheduleDetailText.durationLine(belt));
    assertEquals("Repeats every 1 week", ScheduleDetailText.intervalLine(belt));
    assertEquals("Applied to monitoring: no", ScheduleDetailText.monitoringLine(belt));
    assertTrue(ScheduleDetailText.hintLine(belt).contains("not confirmed"));
  }

  @Test
  void theDetailsOfAConfirmedScheduleHaveNoHint() {
    Schedule belt = schedule("Belt check", "2026-12-24T08:30", true);
    belt.setApplyToMonitoring(true);

    assertEquals("", ScheduleDetailText.hintLine(belt));
    assertEquals("Applied to monitoring: yes", ScheduleDetailText.monitoringLine(belt));
  }

  @Test
  void theDetailsTextsAcceptASchedulethatHasNotArrived() {
    assertEquals("", ScheduleDetailText.descriptionLine(null));
    assertEquals("", ScheduleDetailText.machineLine(null));
    assertEquals("", ScheduleDetailText.startLine(null));
    assertEquals("", ScheduleDetailText.durationLine(null));
    assertEquals("", ScheduleDetailText.intervalLine(null));
    assertEquals("", ScheduleDetailText.monitoringLine(null));
    assertEquals("", ScheduleDetailText.hintLine(null));
    assertFalse(ScheduleDetailText.isLoaded(null));
  }

  // ---- the calendar's entries carry their schedule

  @Test
  void aCalendarEntryCarriesTheIdentifierOfItsSchedule() {
    Schedule belt = schedule("Belt check", "2026-12-24T00:00", false);
    List<Schedule> schedules = new ArrayList<>();
    schedules.add(belt);

    List<String> entries = ScheduleCalendar.entryTexts(schedules, "2026-12-31", "conveyorBelt");

    assertEquals(1, entries.size());
    assertEquals("" + belt.getGemId(), ScheduleCalendar.entryId(entries.get(0)));
    assertEquals(ScheduleCalendar.WARNING_MARK + "00:00 Belt check (ConveyorBelt #1)",
        ScheduleCalendar.entryLabel(entries.get(0)));
    assertEquals(0, ScheduleCalendar.entryTexts(schedules, "2026-12-31", "highBay").size());
    assertEquals(List.of(ScheduleCalendar.entryLabel(entries.get(0))),
        ScheduleCalendar.entries(schedules, "2026-12-31", "conveyorBelt"));
  }

  @Test
  void aLabelWithAColonKeepsItsWholeTextAndAnEmptyEntryHasNone() {
    assertEquals("12", ScheduleCalendar.entryId("12:08:00 a: b (x)"));
    assertEquals("08:00 a: b (x)", ScheduleCalendar.entryLabel("12:08:00 a: b (x)"));
    assertEquals("", ScheduleCalendar.entryId(null));
    assertEquals("", ScheduleCalendar.entryLabel("no colon"));
  }
}
