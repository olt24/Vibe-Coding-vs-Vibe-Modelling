/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import mc.fenix.input.gemdropdowninputtypes.Option;

import java.util.ArrayList;
import java.util.List;

/** The choices of the schedule forms. Each method returns a new list. */
public class ScheduleOptions {

  public static List<Option> machines() {
    List<Option> machines = new ArrayList<>();
    for (int i = 0; i < ScheduleMachines.KEYS.length; i++) {
      machines.add(new Option(ScheduleMachines.KEYS[i], ScheduleMachines.displayName(ScheduleMachines.KEYS[i])));
    }
    return machines;
  }

  public static List<Option> durationUnits() {
    List<Option> units = new ArrayList<>();
    units.add(new Option("MINUTES", "minutes"));
    units.add(new Option("HOURS", "hours"));
    return units;
  }

  public static List<Option> repeatUnits() {
    List<Option> units = new ArrayList<>();
    units.add(new Option("HOURS", "hours"));
    units.add(new Option("DAYS", "days"));
    units.add(new Option("WEEKS", "weeks"));
    units.add(new Option("MONTHS", "months"));
    units.add(new Option("YEARS", "years"));
    return units;
  }
}
