/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.DtpsManager;
import dtps.Schedule;
import dtps.ScheduleAllObserver;
import dtps.SchedulingService;
import gui.logic.ScheduleCalendar;
import gui.logic.ScheduleCsv;
import gui.logic.ScheduleDates;
import gui.logic.ScheduleForm;
import gui.logic.ScheduleLists;
import gui.logic.SimulationForm;
import gui.logic.SlotSuggestions;
import gui.logic.UiConstants;
import mc.fenix.charts.gemlinecharttypes.GemLineChartData;
import mc.fenix.charts.gemlinecharttypes.GemLineChartDataBuilder;
import mc.fenix.charts.gemlinecharttypes.GemLineChartEntryBuilder;
import mc.fenix.input.gemdropdowninputtypes.Option;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

/**
 * The create form, the month calendar with the two lists beside it, the dialog with the details and the
 * edit form of a schedule, and the CSV export. The checks, the dates, the lists and the texts are in
 * {@code gui.logic}; the calendar's days are drawn by {@link CalendarDay}, the details by
 * {@link ScheduleDetails}. The lists and the calendar read the schedules in plain Java, which the view
 * does not observe: every schedule is watched, and when one changes the list is handed on again.
 */
@umlp.jsweet.extension.annotation.Component
public class SchedulingOverview extends SchedulingOverviewTOP {

  private List<Option> machineOptions = new ArrayList<>();
  private List<Option> durationUnitOptions = new ArrayList<>();
  private List<Option> repeatUnitOptions = new ArrayList<>();
  private List<String> weekdays = new ArrayList<>();
  private List<String> days = new ArrayList<>();
  private int daysOf = 0;
  private List<String> problemLines = new ArrayList<>();
  private String problemLinesOf = "";
  private List<Option> editMachineOptions = new ArrayList<>();
  private List<Option> editDurationUnitOptions = new ArrayList<>();
  private List<Option> editRepeatUnitOptions = new ArrayList<>();
  private List<Schedule> watched = new ArrayList<>();
  private List<Schedule> confirmedShown = new ArrayList<>();
  private List<Schedule> unconfirmedShown = new ArrayList<>();
  private List<Schedule> selection = new ArrayList<>();
  private GemLineChartData profileChart = null;
  private String profileChartOf = "";
  private List<String> suggestions = new ArrayList<>();
  private List<String> editProblemLines = new ArrayList<>();
  private String editProblemLinesOf = "";

  @Override
  public void init() {
    // the option lists are built here, not in field initialisers: those run in the browser constructor
    machineOptions = new ArrayList<>();
    machineOptions.add(new Option("", ""));
    for (int i = 0; i < ScheduleForm.MACHINE_KEYS.length; i++) {
      machineOptions.add(new Option(ScheduleForm.MACHINE_KEYS[i], ScheduleForm.MACHINE_NAMES[i]));
    }
    durationUnitOptions = options(ScheduleForm.durationUnitTexts());
    repeatUnitOptions = options(ScheduleForm.repeatUnitTexts());
    freshEditOptions("", "", "");
    weekdays = ScheduleCalendar.weekdayTexts();
    // the generated page leaves parameters without a value null
    int[] today = ScheduleDates.parseDate(todayText());
    setYearInternal(today[0]);
    setMonthInternal(today[1]);
    clearForm();
    setMessageTextInternal("");
    setDetailsOpenInternal(false);
    setSelectedScheduleIdInternal("");
    setEditingInternal(false);
    setEditDescriptionInternal("");
    setEditMachineInternal("");
    setEditDateInternal("");
    setEditTimeInternal("");
    setEditDurationInternal("");
    setEditDurationUnitInternal("");
    setEditEveryInternal("");
    setEditRepeatUnitInternal("");
    setEditApplyInternal(false);
    setEditMessageInternal("");
    setPeakStartEntryInternal(SlotSuggestions.DEFAULT_WINDOW_START);
    setPeakEndEntryInternal(SlotSuggestions.DEFAULT_WINDOW_END);
    setPickedTimeInternal("");
    super.init();
  }

  /**
   * Today's date as yyyy-MM-dd in the browser's local time; a test gives the page another one. The
   * body is the browser's own Date: the translation of java.util.Date's month is not usable.
   */
  @jsweet.lang.Replace("const d = new Date(); const two = (n: number): string => (n < 10 ? '0' : '') + n; "
      + "return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate());")
  protected String todayText() {
    return null;
  }

  /**
   * The browser's local time as minutes since 1970-01-01 00:00 local time; a test gives the page
   * another one. The body is the browser's own Date, as with {@link #todayText()}.
   */
  @jsweet.lang.Replace("const d = new Date(); return Math.floor(d.getTime() / 60000) - d.getTimezoneOffset();")
  protected long nowMinutes() {
    return 0;
  }

  // ---- the schedules

  /**
   * A schedule was created. The page redraws only when a parameter notifies, and a new element of the
   * loaded list does not: the list is handed on as a new instance, copied from the manager (a copy of
   * the page's own copy would miss schedules created since).
   */
  @Override
  public void notifyScheduleAdded(Schedule schedule) {
    setSchedules(currentSchedules());
  }

  /** A schedule was deleted: the views drop it, and the details of a schedule that is gone close. */
  @Override
  public void notifyScheduleDeleted(Long gemId) {
    setSchedules(currentSchedules());
    if (getSelection().size() == 0) {
      setEditing(false);
      setDetailsOpen(false);
    }
  }

  /** Whenever the schedules are set, new ones are watched. */
  @Override
  public void setSchedules(List<Schedule> val) {
    super.setSchedules(val);
    watchNewSchedules();
  }

  /** The loaded schedules are set this way, not through the public setter. */
  @Override
  protected void setSchedulesInternal(List<Schedule> val) {
    super.setSchedulesInternal(val);
    watchNewSchedules();
  }

  private void watchNewSchedules() {
    if (getSchedules() == null) {
      return;
    }
    for (Schedule schedule : getSchedules()) {
      if (!watched.contains(schedule)) {
        watched.add(schedule);
        schedule.addObserver(new ScheduleAllObserver(event -> refresh()));
      }
    }
  }

  /** A new instance of all schedules the client knows: always start from the manager, not from the page's copy. */
  private List<Schedule> currentSchedules() {
    return new ArrayList<>(DtpsManager.getScheduleList());
  }

  /** A watched schedule changed: the calendar and the lists are recomputed from a new list. */
  private void refresh() {
    setSchedules(currentSchedules());
  }

  // ---- the two lists

  /** The confirmed schedules by next occurrence; the same list while the schedules in it are the same. */
  public List<Schedule> getConfirmedSchedules() {
    List<Schedule> fresh = ScheduleLists.confirmed(getSchedules(), nowMinutes(), UiConstants.PREVIEW_COUNT);
    if (!ScheduleLists.sameSchedules(fresh, confirmedShown)) {
      confirmedShown = fresh;
    }
    return confirmedShown;
  }

  /** The unconfirmed schedules in the order of their creation. */
  public List<Schedule> getUnconfirmedSchedules() {
    List<Schedule> fresh = ScheduleLists.unconfirmed(getSchedules(), UiConstants.PREVIEW_COUNT);
    if (!ScheduleLists.sameSchedules(fresh, unconfirmedShown)) {
      unconfirmedShown = fresh;
    }
    return unconfirmedShown;
  }

  public String confirmedText(Schedule schedule) {
    return ScheduleLists.confirmedText(schedule, nowMinutes());
  }

  public String unconfirmedText(Schedule schedule) {
    return ScheduleLists.unconfirmedText(schedule);
  }

  /** A confirmed entry opens the details of its schedule. */
  public Consumer<Void> openSchedule(Schedule schedule) {
    return event -> openDetails("" + schedule.getGemId(), false);
  }

  /** The action of an unconfirmed entry: the schedule opens in the edit form. */
  public Consumer<Void> editSchedule(Schedule schedule) {
    return event -> openDetails("" + schedule.getGemId(), true);
  }

  /** The calendar reports the selected occurrence by the identifier of its schedule. */
  public Consumer<String> openOccurrence() {
    return id -> openDetails(id, false);
  }

  // ---- the details and the edit form

  private void openDetails(String id, boolean edit) {
    setSelectedScheduleId(id);
    setDetailsOpen(true);
    setEditing(false);
    setEditMessage("");
    List<Schedule> chosen = getSelection();
    if (chosen.size() == 0) {
      setDetailsOpen(false);
    } else if (edit) {
      fillEditForm(chosen.get(0));
    }
  }

  public Consumer<Void> closeDetails() {
    return event -> {
      setDetailsOpen(false);
      setEditing(false);
    };
  }

  /** The schedule of the details, none or one; the same list while the choice is the same. */
  public List<Schedule> getSelection() {
    List<Schedule> chosen = new ArrayList<>();
    if (getSchedules() != null) {
      for (Schedule schedule : getSchedules()) {
        if (("" + schedule.getGemId()).equals(getSelectedScheduleId())) {
          chosen.add(schedule);
        }
      }
    }
    if (!ScheduleLists.sameSchedules(chosen, selection)) {
      selection = chosen;
    }
    return selection;
  }

  public Consumer<Void> startEdit() {
    return event -> {
      List<Schedule> chosen = getSelection();
      if (chosen.size() > 0) {
        fillEditForm(chosen.get(0));
      }
    };
  }

  /**
   * The option lists of the edit form's dropdowns, with the value to show first. A dropdown that is
   * built selects its first option and reports it, so the first one must be the value that is shown:
   * built with the empty choice first it would clear what the form was filled with.
   */
  private void freshEditOptions(String machine, String durationUnit, String repeatUnit) {
    editMachineOptions = new ArrayList<>();
    if (machine.length() == 0) {
      editMachineOptions.add(new Option("", ""));
    } else {
      editMachineOptions.add(new Option(machine, ScheduleForm.machineName(machine)));
    }
    for (int i = 0; i < ScheduleForm.MACHINE_KEYS.length; i++) {
      if (!ScheduleForm.MACHINE_KEYS[i].equals(machine)) {
        editMachineOptions.add(new Option(ScheduleForm.MACHINE_KEYS[i], ScheduleForm.MACHINE_NAMES[i]));
      }
    }
    editDurationUnitOptions = optionsFirst(ScheduleForm.durationUnitTexts(), durationUnit);
    editRepeatUnitOptions = optionsFirst(ScheduleForm.repeatUnitTexts(), repeatUnit);
  }

  private static List<Option> optionsFirst(List<String> texts, String first) {
    List<Option> options = new ArrayList<>();
    options.add(new Option(first, first));
    for (String text : texts) {
      if (!text.equals(first)) {
        options.add(new Option(text, text));
      }
    }
    return options;
  }

  private void fillEditForm(Schedule schedule) {
    freshEditOptions(schedule.getMachine(), ScheduleCalendar.durationUnitText(schedule),
        ScheduleCalendar.unitText(schedule));
    setEditDescription(schedule.getDescription());
    setEditMachine(schedule.getMachine());
    setEditDate(ScheduleForm.dateOfStart(schedule.getStartTime()));
    setEditTime(ScheduleForm.timeOfStart(schedule.getStartTime()));
    setEditDuration("" + schedule.getDuration());
    setEditDurationUnit(ScheduleCalendar.durationUnitText(schedule));
    setEditEvery("" + schedule.getRepeatEvery());
    setEditRepeatUnit(ScheduleCalendar.unitText(schedule));
    setEditApply(schedule.isApplyToMonitoring());
    setEditMessage("");
    // the peak window starts as the default each time the form opens; it is stored nowhere
    setPeakStartEntry(SlotSuggestions.DEFAULT_WINDOW_START);
    setPeakEndEntry(SlotSuggestions.DEFAULT_WINDOW_END);
    setPickedTime("");
    setEditing(true);
  }

  public Consumer<Void> cancelEdit() {
    return event -> {
      setEditing(false);
      setEditMessage("");
      setPickedTime("");
    };
  }

  /**
   * Saves what the form holds: the checks of a create and a real time of day; nothing is sent if one
   * fails. The save says that a time was picked while the form's time is the one that a suggested slot gave.
   */
  public Consumer<Void> saveEdit() {
    return event -> save();
  }

  private void save() {
    List<Schedule> chosen = getSelection();
    if (chosen.size() == 0) {
      return;
    }
    List<String> problems = ScheduleForm.saveProblems(getEditDescription(), getEditMachine(), getEditDate(),
        getEditTime(), getEditDuration(), getEditDurationUnit(), getEditEvery(), getEditRepeatUnit());
    if (problems.size() > 0) {
      setEditMessage(join(problems));
      return;
    }
    boolean saved = SchedulingService.executeSaveSchedule(chosen.get(0).getGemId(), getEditDescription().trim(),
        getEditMachine(), ScheduleForm.dateOf(getEditDate()), ScheduleForm.timeOf(getEditTime()),
        (int) SimulationForm.parseWhole(getEditDuration()), getEditDurationUnit(),
        (int) SimulationForm.parseWhole(getEditEvery()), getEditRepeatUnit(), isEditApply(), isPickedTime()).wasSuccessful();
    if (saved) {
      setEditing(false);
      setEditMessage("");
      setPickedTime("");
    } else {
      setEditMessage("The schedule could not be saved.");
    }
  }

  public Consumer<Void> deleteSelected() {
    return event -> delete();
  }

  private void delete() {
    List<Schedule> chosen = getSelection();
    if (chosen.size() == 0) {
      return;
    }
    if (SchedulingService.executeDeleteSchedule(chosen.get(0).getGemId()).wasSuccessful()) {
      setEditMessage("");
      setEditing(false);
      setDetailsOpen(false);
    } else {
      setEditMessage("The schedule could not be deleted.");
    }
  }

  // ---- the peak window and the suggested slots

  /** Whether the time of day in the form is the start of the slot that was picked, and has not been changed since. */
  private boolean isPickedTime() {
    return getPickedTime() != null && getPickedTime().length() > 0
        && getPickedTime().equals(ScheduleForm.timeOf(getEditTime()));
  }

  /**
   * The suggested slots for the duration and unit in the form and the peak window, best first; the
   * same list while the texts are the same.
   */
  public List<String> getSuggestions() {
    List<String> fresh = SlotSuggestions.suggestionTexts(ScheduleForm.timeOf(getPeakStartEntry()),
        ScheduleForm.timeOf(getPeakEndEntry()), getEditDuration(), getEditDurationUnit());
    if (!ScheduleCalendar.sameTexts(fresh, suggestions)) {
      suggestions = fresh;
    }
    return suggestions;
  }

  public String suggestionLabel(String suggestion) {
    return SlotSuggestions.suggestionLabel(suggestion);
  }

  /** Picking a slot sets only the time of day of the start; the save then says that a time was picked. */
  public Consumer<Void> pickSuggestion(String suggestion) {
    return event -> {
      int start = SlotSuggestions.suggestionStart(suggestion);
      if (start >= 0) {
        String time = SlotSuggestions.timeText(start);
        setEditTime(time);
        setPickedTime(time);
      }
    };
  }

  /** Empty while the window is two real times of day; otherwise what is wrong with it. */
  public String getSuggestionNote() {
    boolean valid = SlotSuggestions.minuteOfDay(ScheduleForm.timeOf(getPeakStartEntry())) >= 0
        && SlotSuggestions.minuteOfDay(ScheduleForm.timeOf(getPeakEndEntry())) >= 0;
    return valid ? "" : "The peak window needs two times of day (HH:mm): no slot is suggested.";
  }

  /**
   * The daily throughput profile and the peak window, 96 points every 15 minutes. The same object while
   * the window is the same; a window that is not valid keeps the chart of the last valid one.
   */
  public GemLineChartData getProfileChart() {
    String start = ScheduleForm.timeOf(getPeakStartEntry());
    String end = ScheduleForm.timeOf(getPeakEndEntry());
    int from = SlotSuggestions.minuteOfDay(start);
    int to = SlotSuggestions.minuteOfDay(end);
    if (from >= 0 && to >= 0 && (profileChart == null || !(start + "|" + end).equals(profileChartOf))) {
      SlotSuggestions window = new SlotSuggestions(from, to, SlotSuggestions.DEFAULT_SLOT_MINUTES);
      GemLineChartDataBuilder data = new GemLineChartDataBuilder();
      data.labels(SlotSuggestions.pointLabels());
      data.addEntries(new GemLineChartEntryBuilder().label("Throughput").data(window.profilePoints())
          .borderColor("#00549F").backgroundColor("#00549F").pointBackgroundColor("#00549F"));
      data.addEntries(new GemLineChartEntryBuilder().label("Peak window").data(window.windowPoints())
          .borderColor("#CC071E").backgroundColor("#CC071E").pointBackgroundColor("#CC071E"));
      profileChart = data;
      profileChartOf = start + "|" + end;
    }
    return profileChart;
  }

  /** The edit form offers the same choices as the create form, in lists of its own. */
  public List<Option> getEditMachineOptions() {
    return editMachineOptions;
  }

  public List<Option> getEditDurationUnitOptions() {
    return editDurationUnitOptions;
  }

  public List<Option> getEditRepeatUnitOptions() {
    return editRepeatUnitOptions;
  }

  /** The lines of the edit message; the same list while the text is the same. */
  public List<String> getEditProblemLines() {
    String text = getEditMessage() == null ? "" : getEditMessage();
    if (!text.equals(editProblemLinesOf)) {
      editProblemLinesOf = text;
      editProblemLines = new ArrayList<>();
      if (text.length() > 0) {
        String[] lines = text.split("\n");
        for (String line : lines) {
          editProblemLines.add(line);
        }
      }
    }
    return editProblemLines;
  }

  // ---- the form

  public List<Option> getMachineOptions() {
    return machineOptions;
  }

  public List<Option> getDurationUnitOptions() {
    return durationUnitOptions;
  }

  public List<Option> getRepeatUnitOptions() {
    return repeatUnitOptions;
  }

  private void clearForm() {
    setDescriptionEntryInternal("");
    setMachineEntryInternal("");
    setDateEntryInternal("");
    setDurationEntryInternal("");
    setDurationUnitEntryInternal("");
    setEveryEntryInternal("");
    setRepeatUnitEntryInternal("");
  }

  public Consumer<Void> createSchedule() {
    return event -> create();
  }

  private void create() {
    List<String> problems = ScheduleForm.problems(getDescriptionEntry(), getMachineEntry(), getDateEntry(),
        getDurationEntry(), getDurationUnitEntry(), getEveryEntry(), getRepeatUnitEntry());
    if (problems.size() > 0) {
      setMessageText(join(problems));
      return;
    }
    boolean created = SchedulingService.executeCreateSchedule(getDescriptionEntry().trim(), getMachineEntry(),
        ScheduleForm.dateOf(getDateEntry()), (int) SimulationForm.parseWhole(getDurationEntry()), getDurationUnitEntry(),
        (int) SimulationForm.parseWhole(getEveryEntry()), getRepeatUnitEntry()).wasSuccessful();
    if (created) {
      // the form clears for the next schedule; the new one reaches the calendar through notifyScheduleAdded
      setDescriptionEntry("");
      setMachineEntry("");
      setDateEntry("");
      setDurationEntry("");
      setDurationUnitEntry("");
      setEveryEntry("");
      setRepeatUnitEntry("");
      setMessageText("");
    } else {
      setMessageText("The schedule could not be created.");
    }
  }

  /** The lines of the message text; the same list while the text is the same. */
  public List<String> getProblemLines() {
    String text = getMessageText() == null ? "" : getMessageText();
    if (!text.equals(problemLinesOf)) {
      problemLinesOf = text;
      problemLines = new ArrayList<>();
      if (text.length() > 0) {
        String[] lines = text.split("\n");
        for (String line : lines) {
          problemLines.add(line);
        }
      }
    }
    return problemLines;
  }

  // ---- the calendar

  public String getMonthTitle() {
    return ScheduleCalendar.monthTitle(getYear(), getMonth());
  }

  public List<String> getWeekdays() {
    return weekdays;
  }

  /** The days of the weeks that cover the shown month; the same list while the month is the same. */
  public List<String> getDays() {
    int month = getYear() * 100 + getMonth();
    if (month != daysOf) {
      daysOf = month;
      days = ScheduleCalendar.days(getYear(), getMonth());
    }
    return days;
  }

  public Consumer<Void> showPrevious() {
    return event -> {
      int[] month = ScheduleCalendar.previous(getYear(), getMonth());
      setYear(month[0]);
      setMonth(month[1]);
    };
  }

  public Consumer<Void> showNext() {
    return event -> {
      int[] month = ScheduleCalendar.next(getYear(), getMonth());
      setYear(month[0]);
      setMonth(month[1]);
    };
  }

  public Consumer<Void> showToday() {
    return event -> {
      int[] today = ScheduleDates.parseDate(todayText());
      setYear(today[0]);
      setMonth(today[1]);
    };
  }

  // ---- the export

  public String getCsvFileName() {
    return ScheduleCsv.FILE_NAME;
  }

  public String getCsvText() {
    return ScheduleCsv.text(getSchedules());
  }

  // ---- helpers

  private static List<Option> options(List<String> texts) {
    List<Option> options = new ArrayList<>();
    options.add(new Option("", ""));
    for (String text : texts) {
      options.add(new Option(text, text));
    }
    return options;
  }

  private static String join(List<String> lines) {
    String text = "";
    for (String line : lines) {
      text = text + (text.length() == 0 ? "" : "\n") + line;
    }
    return text;
  }
}
