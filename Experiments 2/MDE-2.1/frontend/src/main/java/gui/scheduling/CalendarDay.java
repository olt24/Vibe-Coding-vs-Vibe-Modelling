/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import gui.logic.ScheduleCalendar;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

/**
 * One day of the month calendar: its number and, for each machine, the occurrences of the schedules on
 * that day as buttons; a button reports the identifier of its schedule through the event {@code selected}.
 * A nested component is drawn once before its inputs have arrived: everything accepts null. Each list
 * stays the same instance while its entries are the same.
 */
@umlp.jsweet.extension.annotation.Component
public class CalendarDay extends CalendarDayTOP {

  private List<String> sortingLine = new ArrayList<>();
  private List<String> vacuumGripper1 = new ArrayList<>();
  private List<String> conveyorBelt = new ArrayList<>();
  private List<String> vacuumGripper2 = new ArrayList<>();
  private List<String> multiProcessing = new ArrayList<>();
  private List<String> highBay = new ArrayList<>();

  public String getDayNumber() {
    return ScheduleCalendar.dayNumber(getDayText());
  }

  public List<String> sortingLineEntries() {
    List<String> fresh = ScheduleCalendar.entryTexts(getSchedules(), getDayText(), "sortingLine");
    if (!ScheduleCalendar.sameTexts(fresh, sortingLine)) {
      sortingLine = fresh;
    }
    return sortingLine;
  }

  public String sortingLineLabel(String entry) {
    return ScheduleCalendar.entryLabel(entry);
  }

  public Consumer<Void> selectSortingLine(String entry) {
    return event -> report(entry);
  }

  public List<String> vacuumGripper1Entries() {
    List<String> fresh = ScheduleCalendar.entryTexts(getSchedules(), getDayText(), "vacuumGripper1");
    if (!ScheduleCalendar.sameTexts(fresh, vacuumGripper1)) {
      vacuumGripper1 = fresh;
    }
    return vacuumGripper1;
  }

  public String vacuumGripper1Label(String entry) {
    return ScheduleCalendar.entryLabel(entry);
  }

  public Consumer<Void> selectVacuumGripper1(String entry) {
    return event -> report(entry);
  }

  public List<String> conveyorBeltEntries() {
    List<String> fresh = ScheduleCalendar.entryTexts(getSchedules(), getDayText(), "conveyorBelt");
    if (!ScheduleCalendar.sameTexts(fresh, conveyorBelt)) {
      conveyorBelt = fresh;
    }
    return conveyorBelt;
  }

  public String conveyorBeltLabel(String entry) {
    return ScheduleCalendar.entryLabel(entry);
  }

  public Consumer<Void> selectConveyorBelt(String entry) {
    return event -> report(entry);
  }

  public List<String> vacuumGripper2Entries() {
    List<String> fresh = ScheduleCalendar.entryTexts(getSchedules(), getDayText(), "vacuumGripper2");
    if (!ScheduleCalendar.sameTexts(fresh, vacuumGripper2)) {
      vacuumGripper2 = fresh;
    }
    return vacuumGripper2;
  }

  public String vacuumGripper2Label(String entry) {
    return ScheduleCalendar.entryLabel(entry);
  }

  public Consumer<Void> selectVacuumGripper2(String entry) {
    return event -> report(entry);
  }

  public List<String> multiProcessingEntries() {
    List<String> fresh = ScheduleCalendar.entryTexts(getSchedules(), getDayText(), "multiProcessing");
    if (!ScheduleCalendar.sameTexts(fresh, multiProcessing)) {
      multiProcessing = fresh;
    }
    return multiProcessing;
  }

  public String multiProcessingLabel(String entry) {
    return ScheduleCalendar.entryLabel(entry);
  }

  public Consumer<Void> selectMultiProcessing(String entry) {
    return event -> report(entry);
  }

  public List<String> highBayEntries() {
    List<String> fresh = ScheduleCalendar.entryTexts(getSchedules(), getDayText(), "highBay");
    if (!ScheduleCalendar.sameTexts(fresh, highBay)) {
      highBay = fresh;
    }
    return highBay;
  }

  public String highBayLabel(String entry) {
    return ScheduleCalendar.entryLabel(entry);
  }

  public Consumer<Void> selectHighBay(String entry) {
    return event -> report(entry);
  }

  private void report(String entry) {
    if (getSelected() != null) {
      getSelected().accept(ScheduleCalendar.entryId(entry));
    }
  }
}
