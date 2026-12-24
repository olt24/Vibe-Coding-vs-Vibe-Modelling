/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.MonitoringMachine;

import java.util.ArrayList;
import java.util.List;

/** The orders in which the UI lists machines. Each method returns a new list. JSweet-safe. */
public class MachineOrder {

  /** By the stored position in line order (I-14). */
  public static List<MonitoringMachine> inLineOrder(List<MonitoringMachine> machines) {
    List<MonitoringMachine> sorted = new ArrayList<>();
    if (machines == null) {
      return sorted;
    }
    for (MonitoringMachine machine : machines) {
      int position = 0;
      while (position < sorted.size() && sorted.get(position).getLineIndex() < machine.getLineIndex()) {
        position++;
      }
      sorted.add(position, machine);
    }
    return sorted;
  }

  /** By the position in the machine configuration. */
  public static List<MonitoringMachine> inRegistrationOrder(List<MonitoringMachine> machines) {
    List<MonitoringMachine> sorted = new ArrayList<>();
    if (machines == null) {
      return sorted;
    }
    for (MonitoringMachine machine : machines) {
      int position = 0;
      while (position < sorted.size()
          && sorted.get(position).getRegistrationIndex() < machine.getRegistrationIndex()) {
        position++;
      }
      sorted.add(position, machine);
    }
    return sorted;
  }

  /** The machine at a position in line order (I-14), or null if no machine holds that position. */
  public static MonitoringMachine atLinePosition(List<MonitoringMachine> machines, int linePosition) {
    if (machines == null) {
      return null;
    }
    for (MonitoringMachine machine : machines) {
      if (machine.getLineIndex() == linePosition) {
        return machine;
      }
    }
    return null;
  }

  /** The first {@link UiConstants#PREVIEW_COUNT} machines in registration order. */
  public static List<MonitoringMachine> preview(List<MonitoringMachine> machines) {
    List<MonitoringMachine> registered = inRegistrationOrder(machines);
    List<MonitoringMachine> first = new ArrayList<>();
    for (int i = 0; i < registered.size() && i < UiConstants.PREVIEW_COUNT; i++) {
      first.add(registered.get(i));
    }
    return first;
  }
}
