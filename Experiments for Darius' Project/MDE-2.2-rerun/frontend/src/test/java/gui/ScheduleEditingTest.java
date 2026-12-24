/* (c) https://github.com/MontiCore/monticore */

package gui;

import dtps.DtpsManager;
import dtps.Schedule;
import dtps.commands.CreateSchedule;
import dtps.commands.DeleteSchedule;
import dtps.commands.SaveSchedule;
import dtps.commands.Schedule_subscribeManagerEvents;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.logic.ScheduleCsv;
import gui.scheduling.NextEntry;
import gui.scheduling.ScheduleBoard;
import gui.scheduling.ScheduleDetails;
import gui.scheduling.ScheduleEditor;
import gui.scheduling.ScheduleSideLists;
import gui.scheduling.ScheduleWatch;
import gui.scheduling.SlotSuggestions;
import gui.scheduling.UnconfirmedEntry;
import mc.fenix.charts.gemlinecharttypes.GemLineChartData;
import org.junit.jupiter.api.Test;
import umlp.backendrte.command.CommandManager;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Editing, deleting and listing schedules, by command and observed on a client. */
class ScheduleEditingTest extends DtpsMockTestSetup {

  private static final String NOW = "2026-12-10T12:00:00";

  ScheduleEditingTest() {
    super(ClientSetup.of(1));
  }

  private static final class Lists extends ScheduleSideLists {
    @Override
    public String now() {
      return NOW;
    }
  }

  private static final class Next extends NextEntry {
    @Override
    public String now() {
      return NOW;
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
    return ScheduleCsv.inOrderOfCreation(list);
  }

  private static Schedule create(String description, String date) {
    CommandManager.executeCommand(new CreateSchedule(description, "conveyorBelt", date, 30, "MINUTES", 1, "WEEKS"));
    List<Schedule> all = schedules();
    return all.get(all.size() - 1);
  }

  private static void save(Schedule s, String date, String time, boolean picked) {
    CommandManager.executeCommand(new SaveSchedule(s.getGemId(), s.getDescription(), s.getMachine(), date, time,
        s.getDuration(), s.getDurationUnit().name(), s.getRepeatEvery(), s.getRepeatUnit().name(), false, picked));
  }

  private static List<String> names(List<Schedule> list) {
    List<String> names = new ArrayList<>();
    for (Schedule schedule : list) {
      names.add(schedule.getDescription());
    }
    return names;
  }

  @Test
  void aNewTimeOfDayConfirmsAndAConfirmedScheduleStaysSo() {
    startClient();
    Schedule schedule = create("Belt check", "2026-12-05");

    save(schedule, "2026-12-08", "00:00", false);
    assertEquals("2026-12-08T00:00", schedule.getStartTime());
    assertFalse(schedule.isExactTimeSpecified(), "a new date alone does not confirm");

    save(schedule, "2026-12-08", "23:30", false);
    assertTrue(schedule.isExactTimeSpecified());

    save(schedule, "2026-12-08", "00:00", false);
    save(schedule, "2026-12-09", "00:00", false);
    assertTrue(schedule.isExactTimeSpecified(), "never unconfirmed again");
  }

  @Test
  void aPickedTimeConfirmsAlsoWhenItIsTheStoredOne() {
    startClient();
    Schedule schedule = create("Belt check", "2026-12-05");
    save(schedule, "2026-12-05", "00:00", false);
    assertFalse(schedule.isExactTimeSpecified());
    save(schedule, "2026-12-05", "00:00", true);
    assertTrue(schedule.isExactTimeSpecified());
  }

  @Test
  void savingReplacesEveryField() {
    startClient();
    Schedule schedule = create("Belt check", "2026-12-05");
    CommandManager.executeCommand(new SaveSchedule(schedule.getGemId(), "Rails", "highBay", "2027-01-31", "06:15", 2,
        "HOURS", 3, "MONTHS", true, false));
    assertEquals("\"highBay\",\"Rails\",\"2027-01-31T06:15\",\"2\",\"hours\",\"3\",\"months\",\"true\"",
        ScheduleCsv.text(schedules()).split("\n")[1]);
    assertTrue(schedule.isApplyToMonitoring());
  }

  @Test
  void anInvalidSaveChangesNothing() {
    startClient();
    Schedule schedule = create("Belt check", "2026-12-05");
    String before = ScheduleCsv.text(schedules());
    long id = schedule.getGemId();
    for (SaveSchedule wrong : List.of(
        new SaveSchedule(id, " ", "highBay", "2027-01-01", "10:00", 1, "HOURS", 1, "DAYS", true, true),
        new SaveSchedule(id, "x", "oven", "2027-01-01", "10:00", 1, "HOURS", 1, "DAYS", true, true),
        new SaveSchedule(id, "x", "highBay", "2027-02-29", "10:00", 1, "HOURS", 1, "DAYS", true, true),
        new SaveSchedule(id, "x", "highBay", "2027-01-01", "24:00", 1, "HOURS", 1, "DAYS", true, true),
        new SaveSchedule(id, "x", "highBay", "2027-01-01", "10:00", 0, "HOURS", 1, "DAYS", true, true),
        new SaveSchedule(id, "x", "highBay", "2027-01-01", "10:00", 1, "DAYS", 1, "DAYS", true, true),
        new SaveSchedule(id, "x", "highBay", "2027-01-01", "10:00", 1, "HOURS", 0, "DAYS", true, true),
        new SaveSchedule(id, "x", "highBay", "2027-01-01", "10:00", 1, "HOURS", 1, "MINUTES", true, true),
        new SaveSchedule(id + 9999, "x", "highBay", "2027-01-01", "10:00", 1, "HOURS", 1, "DAYS", true, true))) {
      CommandManager.executeCommand(wrong);
    }
    assertEquals(before, ScheduleCsv.text(schedules()));
    assertFalse(schedule.isApplyToMonitoring());
  }

  @Test
  void deletingRemovesTheScheduleWithTheIdentifierOnly() {
    startClient();
    create("first", "2026-12-05");
    Schedule second = create("second", "2026-12-05");
    create("third", "2026-12-05");

    CommandManager.executeCommand(new DeleteSchedule(second.getGemId() + 9999));
    assertEquals(List.of("first", "second", "third"), names(schedules()));
    CommandManager.executeCommand(new DeleteSchedule(second.getGemId()));
    assertEquals(List.of("first", "third"), names(schedules()));
    getBackend().activate();
    assertEquals(2, schedules().size());
  }

  @Test
  void theListsHoldThreeEachInTheirOrder() {
    startClient();
    // confirmed ones, created in another order than they occur
    for (String[] one : new String[][] {{"e", "2026-12-20"}, {"b", "2026-12-12"}, {"old", "2001-01-06"},
        {"c", "2026-12-14"}, {"a", "2026-12-11"}}) {
      save(create(one[0], one[1]), one[1], "08:00", false);
    }
    for (String open : List.of("u1", "u2", "u3", "u4")) {
      create(open, "2026-12-05");
    }
    ScheduleSideLists lists = new Lists();
    assertEquals(List.of("a", "b", "old"), names(lists.nextConfirmed(schedules(), 0)),
        "'old' started in 2001, a Saturday, and next occurs on 12 December");
    assertEquals(List.of("u1", "u2", "u3"), names(lists.unconfirmed(schedules())));
    assertFalse(lists.hasNoConfirmed(schedules(), 0));
    assertTrue(lists.hasNoConfirmed(new ArrayList<>(), 0));

    NextEntry entry = new Next();
    entry.setSchedule(lists.nextConfirmed(schedules(), 0).get(2));
    entry.init();
    assertEquals("ConveyorBelt #1", entry.getNextMachineValue());
    assertEquals("30 minutes", entry.getNextDurationValue());
    assertEquals("2026-12-12 08:00", entry.getNextTimeValue());
  }

  @Test
  void anUnconfirmedEntryOpensTheEditorAndSavingATimeTakesItOffTheList() {
    startClient();
    Schedule schedule = create("Belt check", "2026-12-05");
    ScheduleBoard board = new ScheduleBoard();
    board.setSchedules(schedules());
    board.init();

    UnconfirmedEntry entry = new UnconfirmedEntry();
    entry.setSchedule(schedule);
    entry.init();
    entry.requestEdit(schedule, board.openEditor()).accept(null);
    assertTrue(board.isDialogOpen());
    assertTrue(board.isEditing());
    assertEquals(List.of(schedule), board.chosenSchedules(schedules(), board.getSelectedId()));

    ScheduleEditor editor = new ScheduleEditor();
    editor.setSchedule(schedule);
    editor.setDone(board.closeDialog());
    editor.init();
    assertEquals(List.of("Belt check", "conveyorBelt", "2026-12-05", "00:00", "30", "MINUTES", "1", "WEEKS"),
        List.of(editor.getDescription(), editor.getMachine(), editor.getStartDate(), editor.getStartTime(),
            editor.getDuration(), editor.getDurationUnit(), editor.getRepeatEvery(), editor.getRepeatUnit()));

    editor.setDuration("0");
    editor.saveChanges().accept(null);
    assertEquals("Duration must be a whole number of 1 or more.", editor.getProblem());
    assertTrue(board.isDialogOpen());

    // as the inputs hand over date and time
    editor.setDuration("30");
    editor.setStartDate("2026-12-06T00:00:00");
    editor.setStartTime("1970-01-01T23:30:00");
    editor.saveChanges().accept(null);
    assertFalse(board.isDialogOpen());
    assertEquals("2026-12-06T23:30", schedule.getStartTime());
    assertTrue(schedule.isExactTimeSpecified());
    assertTrue(new Lists().unconfirmed(schedules()).isEmpty());
  }

  @Test
  void theDetailsShowAScheduleAndDeleteIt() {
    startClient();
    Schedule schedule = create("Belt check", "2026-12-05");
    ScheduleBoard board = new ScheduleBoard();
    board.init();
    board.showDetails().accept(schedule);
    assertFalse(board.isEditing());

    ScheduleDetails details = new ScheduleDetails();
    details.setSchedule(schedule);
    details.init();
    assertEquals(List.of("Belt check", "ConveyorBelt #1", "2026-12-05 00:00", "30 minutes", "every 1 week", "no"),
        List.of(details.getDescriptionValueValue(), details.getMachineValueValue(), details.getStartValueValue(),
            details.getDurationValueValue(), details.getIntervalValueValue(), details.getAppliedValueValue()));
    assertTrue(details.isUnconfirmed(schedule.isExactTimeSpecified()));
    board.startEditing().accept(null);
    assertTrue(board.isEditing());

    assertFalse(board.isGone(schedules(), board.getSelectedId()));
    assertTrue(board.isGone(new ArrayList<>(), board.getSelectedId()), "deleted elsewhere");
    assertFalse(board.isGone(new ArrayList<>(), ""));

    details.removeSchedule(schedule, board.closeDialog()).accept(null);
    assertFalse(board.isDialogOpen());
    assertTrue(schedules().isEmpty());
  }

  @Test
  void ac14PickingTheBestSlotConfirmsTheSchedule() {
    startClient();
    Schedule schedule = create("Belt check", "2026-12-05");
    ScheduleEditor editor = new ScheduleEditor();
    editor.setSchedule(schedule);
    editor.setDone(nothing -> { });
    editor.init();
    SlotSuggestions slots = new SlotSuggestions();
    slots.setPicked(editor.pickSlot());
    slots.init();
    assertEquals(List.of("08:00", "16:00"), List.of(slots.getPeakStart(), slots.getPeakEnd()));

    editor.setDuration("120");
    assertEquals("Best slot: 23:00\u201301:00, depletion 6 %",
        slots.bestLabel(editor.getDuration(), editor.getDurationUnit(), "08:00", "16:00"));
    assertEquals("Alternative: 00:15\u201302:15, depletion 16 %",
        slots.alternativeLabel(editor.getDuration(), editor.getDurationUnit(), "08:00", "16:00"));
    editor.setDuration("60");
    assertEquals("Best slot: 23:30\u201300:30, depletion 3 %",
        slots.bestLabel(editor.getDuration(), editor.getDurationUnit(), "08:00", "16:00"));
    assertEquals("Alternative: 00:30\u201301:30, depletion 12 %",
        slots.alternativeLabel(editor.getDuration(), editor.getDurationUnit(), "08:00", "16:00"));

    slots.pickBest(editor.getDuration(), editor.getDurationUnit(), "08:00", "16:00").accept(null);
    assertEquals("23:30", editor.getStartTime());
    assertEquals("2026-12-05", editor.getStartDate(), "only the time of day");
    assertTrue(editor.isTimeWasPicked());
    editor.saveChanges().accept(null);
    assertEquals("2026-12-05T23:30", schedule.getStartTime());
    assertEquals(60, schedule.getDuration());
    assertTrue(schedule.isExactTimeSpecified());
  }

  @Test
  void aPickedSlotConfirmsAlsoWhenItIsTheStoredTime() {
    startClient();
    Schedule schedule = create("Belt check", "2026-12-05");
    ScheduleEditor editor = new ScheduleEditor();
    editor.setSchedule(schedule);
    editor.setDone(nothing -> { });
    editor.init();
    editor.pickSlot().accept("00:00");
    editor.saveChanges().accept(null);
    assertEquals("2026-12-05T00:00", schedule.getStartTime());
    assertTrue(schedule.isExactTimeSpecified());
  }

  @Test
  void theChartShowsTheProfileAndTheWindowAndAMissingWindowSuggestsNothing() {
    SlotSuggestions slots = new SlotSuggestions();
    slots.init();
    GemLineChartData data = slots.profileData("08:00", "16:00");
    assertEquals(96, data.getLabelsList().size());
    assertEquals(2, data.getEntriesList().size());
    assertEquals(0.0, data.getEntries(0).getDataList().get(0));
    assertEquals(100.0, data.getEntries(0).getDataList().get(32), "08:00");
    assertEquals(0.0, data.getEntries(1).getDataList().get(31));
    assertEquals(100.0, data.getEntries(1).getDataList().get(32));
    assertEquals(0.0, data.getEntries(1).getDataList().get(64), "16:00 is outside the window");

    assertTrue(slots.isWindow("08:00", "1970-01-01T16:00:00"));
    assertFalse(slots.isWindow("", "16:00"));
    assertEquals("", slots.bestLabel("60", "MINUTES", "", "16:00"));
    assertFalse(slots.hasAlternative("60", "MINUTES", "08:00", ""));
  }

  @Test
  void aWatchedChangeRaisesTheRevision() {
    startClient();
    Schedule schedule = create("Belt check", "2026-12-05");
    ScheduleBoard board = new ScheduleBoard();
    board.init();
    ScheduleWatch watch = new ScheduleWatch();
    watch.setSchedule(schedule);
    watch.setChanged(board.noteChange());
    watch.init();
    watch.getWatchStampValue();
    watch.getWatchStampValue();
    assertEquals(0, board.getRevision(), "nothing changed");

    save(schedule, "2026-12-07", "00:00", false);
    watch.getWatchStampValue();
    watch.getWatchStampValue();
    assertEquals(1, board.getRevision());
  }
}
