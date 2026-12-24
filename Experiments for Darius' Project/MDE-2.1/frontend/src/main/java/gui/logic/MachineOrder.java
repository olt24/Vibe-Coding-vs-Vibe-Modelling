/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.MonitoringMachine;

import java.util.ArrayList;
import java.util.List;

/**
 * Line order for the browser (SRS Table 1.2, Interpretation I-14): the six machines of the
 * table first, any further ones in registration order. The backend's MachineRegistry holds
 * the same list; a test keeps the two in step.
 */
public class MachineOrder {

  private static final String[] LINE_ORDER = {
      "SortingLine01", "VacuumGripper01", "ConveyorBelt01", "VacuumGripper02", "MultiProcessing01", "HighBay01"};

  /** A new list of the machines in line order; the given list is not changed. */
  public static List<MonitoringMachine> inLineOrder(List<MonitoringMachine> machines) {
    List<MonitoringMachine> sorted = new ArrayList<>();
    if (machines == null) {
      return sorted;
    }
    for (MonitoringMachine machine : machines) {
      int position = 0;
      while (position < sorted.size() && !comesBefore(machine, sorted.get(position))) {
        position++;
      }
      sorted.add(position, machine);
    }
    return sorted;
  }

  /**
   * The first machines in registration order, the order of the machine configuration (SRS
   * Table 3.2); fewer if there are not that many. The given list is not changed.
   */
  public static List<MonitoringMachine> firstRegistered(List<MonitoringMachine> machines, int count) {
    List<MonitoringMachine> sorted = new ArrayList<>();
    if (machines == null) {
      return sorted;
    }
    for (MonitoringMachine machine : machines) {
      int position = 0;
      while (position < sorted.size()
          && sorted.get(position).getRegistrationOrder() < machine.getRegistrationOrder()) {
        position++;
      }
      sorted.add(position, machine);
    }
    List<MonitoringMachine> first = new ArrayList<>();
    for (int i = 0; i < sorted.size() && i < count; i++) {
      first.add(sorted.get(i));
    }
    return first;
  }

  /** The machine with this MQTT topic: a list of none or one, as a view iterates over it. */
  public static List<MonitoringMachine> withTopic(List<MonitoringMachine> machines, String topic) {
    List<MonitoringMachine> chosen = new ArrayList<>();
    if (machines == null) {
      return chosen;
    }
    for (MonitoringMachine machine : machines) {
      if (machine.getMqttTopic().equals(topic)) {
        chosen.add(machine);
      }
    }
    return chosen;
  }

  /** The machine ID at a position of the line, 0 to 5, in the order of SRS Table 1.2. */
  public static String lineId(int position) {
    return LINE_ORDER[position];
  }

  /** The machine with this machine ID: a list of none or one. */
  public static List<MonitoringMachine> withMachineId(List<MonitoringMachine> machines, String machineId) {
    List<MonitoringMachine> chosen = new ArrayList<>();
    if (machines == null) {
      return chosen;
    }
    for (MonitoringMachine machine : machines) {
      if (machineIdOf(machine).equals(machineId)) {
        chosen.add(machine);
      }
    }
    return chosen;
  }

  /** Whether both lists hold the same machine objects in the same order. */
  public static boolean sameMachines(List<MonitoringMachine> first, List<MonitoringMachine> second) {
    if (first.size() != second.size()) {
      return false;
    }
    for (int i = 0; i < first.size(); i++) {
      if (first.get(i) != second.get(i)) {
        return false;
      }
    }
    return true;
  }

  private static boolean comesBefore(MonitoringMachine machine, MonitoringMachine other) {
    int index = lineIndex(machine);
    int otherIndex = lineIndex(other);
    if (index != otherIndex) {
      return index < otherIndex;
    }
    return machine.getRegistrationOrder() < other.getRegistrationOrder();
  }

  /** The machine ID: the last segment of the topic. */
  private static String machineIdOf(MonitoringMachine machine) {
    String topic = machine.getMqttTopic();
    return topic.substring(topic.lastIndexOf("/") + 1);
  }

  /** The position of the machine ID in the line; behind all six if unknown. */
  private static int lineIndex(MonitoringMachine machine) {
    String machineId = machineIdOf(machine);
    for (int i = 0; i < LINE_ORDER.length; i++) {
      if (LINE_ORDER[i].equals(machineId)) {
        return i;
      }
    }
    return LINE_ORDER.length;
  }
}
