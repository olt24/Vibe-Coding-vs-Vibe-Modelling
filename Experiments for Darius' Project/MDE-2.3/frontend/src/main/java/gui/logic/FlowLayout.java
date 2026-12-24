package gui.logic;

import dtps.MonitoringMachine;

import java.util.ArrayList;
import java.util.List;

/**
 * Which machine stands where on the machine flow (MON-4). Machines are told apart by their ID of SRS
 * Table 1.2, not by line index, which shifts when a machine of the line is not configured. Plain Java
 * that JSweet can transpile, testable on the JVM.
 */
public class FlowLayout {

  public static final String SORTING_LINE = "SortingLine01";
  public static final String FIRST_GRIPPER = "VacuumGripper01";
  public static final String CONVEYOR_BELT = "ConveyorBelt01";
  public static final String SECOND_GRIPPER = "VacuumGripper02";
  public static final String MULTI_PROCESSING = "MultiProcessing01";
  public static final String HIGH_BAY = "HighBay01";

  /** The machine with the ID, as a list of none or one, to iterate over in a view. */
  public static List<MonitoringMachine> withMachineId(List<MonitoringMachine> machines, String machineId) {
    List<MonitoringMachine> found = new ArrayList<>();
    if (machines == null) {
      return found;
    }
    for (MonitoringMachine machine : machines) {
      if (machineId(machine.getMqttTopic()).equals(machineId)) {
        found.add(machine);
      }
    }
    return found;
  }

  /** The machine ID is the last segment of a machine's topic. */
  public static String machineId(String topic) {
    return topic.substring(topic.lastIndexOf("/") + 1);
  }
}
