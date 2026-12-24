package gui.logic;

import dtps.MachineState;
import dtps.MonitoringConveyorBelt;
import dtps.MonitoringHighBay;
import dtps.MonitoringMachine;
import dtps.MonitoringMultiProcessing;
import dtps.MonitoringSortingLine;
import dtps.MonitoringVacuumGripper;

import java.util.ArrayList;
import java.util.List;

/**
 * How monitored machines are ordered and read out (MON-2, MON-3, interpretation I-15). Plain Java that
 * JSweet can transpile, testable on the JVM.
 */
public class MachineFormat {

  public static List<MonitoringMachine> inLineOrder(List<MonitoringMachine> machines) {
    List<MonitoringMachine> ordered = new ArrayList<>();
    if (machines == null) {
      return ordered;
    }
    for (MonitoringMachine machine : machines) {
      int position = 0;
      while (position < ordered.size() && ordered.get(position).getLineIndex() < machine.getLineIndex()) {
        position++;
      }
      ordered.add(position, machine);
    }
    return ordered;
  }

  /** The machine with the identifier, as a list of none or one, to iterate over in a view. */
  public static List<MonitoringMachine> withId(List<MonitoringMachine> machines, Long gemId) {
    List<MonitoringMachine> found = new ArrayList<>();
    if (machines == null || gemId == null) {
      return found;
    }
    long id = gemId;
    for (MonitoringMachine machine : machines) {
      if (machine.getGemId() == id) {
        found.add(machine);
      }
    }
    return found;
  }

  public static String stateName(MonitoringMachine machine) {
    MachineState state = machine.getState();
    if (state == MachineState.RUNNING) {
      return "RUNNING";
    }
    if (state == MachineState.UNINITIALIZED_IDLE) {
      return "UNINITIALIZED_IDLE";
    }
    if (state == MachineState.INITIALIZED_IDLE) {
      return "INITIALIZED_IDLE";
    }
    if (state == MachineState.UNINITIALIZED_ACTIVE) {
      return "UNINITIALIZED_ACTIVE";
    }
    if (state == MachineState.INITIALIZED_ACTIVE) {
      return "INITIALIZED_ACTIVE";
    }
    if (state == MachineState.ERROR) {
      return "ERROR";
    }
    return "STOPPED";
  }

  /** The labels of the detail rows below the state: the common ones and those of the machine type. */
  public static List<String> labels(MonitoringMachine machine) {
    List<String> labels = new ArrayList<>();
    labels.add("Display name");
    labels.add("Temperature");
    labels.add("RPM");
    labels.add("Last maintenance");
    labels.add("Maintenance due");
    if (machine instanceof MonitoringSortingLine) {
      labels.add("Conveyor running");
      labels.add("Compressor running");
      labels.add("Red ejector");
    } else if (machine instanceof MonitoringVacuumGripper) {
      labels.add("Vertical axis");
      labels.add("Rotation axis");
      labels.add("Arm axis");
      labels.add("Compressor");
      labels.add("Valve");
      labels.add("Rotation");
      labels.add("Height");
      labels.add("Forward");
    } else if (machine instanceof MonitoringConveyorBelt) {
      labels.add("Conveyor direction");
      labels.add("Conveyor running");
    } else if (machine instanceof MonitoringMultiProcessing) {
      labels.add("Conveyor running");
      labels.add("Oven inward");
      labels.add("Oven sensor");
      labels.add("Oven light");
      labels.add("Gripper to oven");
      labels.add("Turntable at vacuum position");
      labels.add("Rotating clockwise");
      labels.add("Turntable at saw position");
      labels.add("Saw");
      labels.add("Conveyor forward");
      labels.add("Compressor");
    } else if (machine instanceof MonitoringHighBay) {
      labels.add("Moving down");
      labels.add("Moving up");
      labels.add("Cantilever forward");
      labels.add("Cantilever backward");
    }
    return labels;
  }

  /** The readable value of a row, an empty text for a label the machine does not have. */
  public static String value(MonitoringMachine machine, String label) {
    if (label.equals("Display name")) {
      return machine.getDisplayName();
    }
    if (label.equals("Temperature")) {
      return twoDecimals(machine.getTemperature()) + " °C";
    }
    if (label.equals("RPM")) {
      return "" + machine.getRpm();
    }
    if (label.equals("Last maintenance")) {
      return machine.getLastMaintenance();
    }
    if (label.equals("Maintenance due")) {
      return machine.getMaintenanceDue();
    }
    if (machine instanceof MonitoringSortingLine) {
      return sortingLine((MonitoringSortingLine) machine, label);
    }
    if (machine instanceof MonitoringVacuumGripper) {
      return gripper((MonitoringVacuumGripper) machine, label);
    }
    if (machine instanceof MonitoringConveyorBelt) {
      return belt((MonitoringConveyorBelt) machine, label);
    }
    if (machine instanceof MonitoringMultiProcessing) {
      return multiProcessing((MonitoringMultiProcessing) machine, label);
    }
    if (machine instanceof MonitoringHighBay) {
      return highBay((MonitoringHighBay) machine, label);
    }
    return "";
  }

  /** A number with two decimals, built from whole hundredths. */
  public static String twoDecimals(double number) {
    long hundredths = Math.round(Math.abs(number) * 100);
    String digits = "" + hundredths;
    while (digits.length() < 3) {
      digits = "0" + digits;
    }
    String sign = number < 0 && hundredths > 0 ? "-" : "";
    return sign + digits.substring(0, digits.length() - 2) + "." + digits.substring(digits.length() - 2);
  }

  private static String sortingLine(MonitoringSortingLine m, String label) {
    if (label.equals("Conveyor running")) {
      return yesNo(m.isConveyorRunning());
    }
    if (label.equals("Compressor running")) {
      return yesNo(m.isCompressorRunning());
    }
    if (label.equals("Red ejector")) {
      return yesNo(m.isActRedEjector());
    }
    return "";
  }

  private static String gripper(MonitoringVacuumGripper m, String label) {
    // if both signals of an axis are true, the first named wins
    if (label.equals("Vertical axis")) {
      return axis(m.isActVerticalUp(), "up", m.isActVerticalDown(), "down");
    }
    if (label.equals("Rotation axis")) {
      return axis(m.isActRotRight(), "right", m.isActRotLeft(), "left");
    }
    if (label.equals("Arm axis")) {
      return axis(m.isActArmOut(), "out", m.isActArmIn(), "in");
    }
    if (label.equals("Compressor")) {
      return yesNo(m.isCompressorOn());
    }
    if (label.equals("Valve")) {
      return yesNo(m.isValve());
    }
    if (label.equals("Rotation")) {
      return twoDecimals(m.getRotation()) + "°";
    }
    if (label.equals("Height")) {
      return m.getHeight() + " mm";
    }
    if (label.equals("Forward")) {
      return m.getForward() + " mm";
    }
    return "";
  }

  private static String belt(MonitoringConveyorBelt m, String label) {
    if (label.equals("Conveyor direction")) {
      return m.isForward() ? "forward" : "backward";
    }
    if (label.equals("Conveyor running")) {
      return yesNo(m.isConveyorRunning());
    }
    return "";
  }

  private static String multiProcessing(MonitoringMultiProcessing m, String label) {
    if (label.equals("Conveyor running")) {
      return yesNo(m.isConveyorRunning());
    }
    if (label.equals("Oven inward")) {
      return yesNo(m.isActOvenInward());
    }
    if (label.equals("Oven sensor")) {
      return yesNo(m.isSensOven());
    }
    if (label.equals("Oven light")) {
      return yesNo(m.isOvenLight());
    }
    if (label.equals("Gripper to oven")) {
      return yesNo(m.isActGripperToOven());
    }
    if (label.equals("Turntable at vacuum position")) {
      return yesNo(m.isSensTurntablePosVacuum());
    }
    if (label.equals("Rotating clockwise")) {
      return yesNo(m.isActRotClockwise());
    }
    if (label.equals("Turntable at saw position")) {
      return yesNo(m.isSensTurntablePosSaw());
    }
    if (label.equals("Saw")) {
      return yesNo(m.isActSaw());
    }
    if (label.equals("Conveyor forward")) {
      return yesNo(m.isConveyorForward());
    }
    if (label.equals("Compressor")) {
      return yesNo(m.isCompressor());
    }
    return "";
  }

  private static String highBay(MonitoringHighBay m, String label) {
    if (label.equals("Moving down")) {
      return yesNo(m.isActDown());
    }
    if (label.equals("Moving up")) {
      return yesNo(m.isActUp());
    }
    if (label.equals("Cantilever forward")) {
      return yesNo(m.isActCantileverForward());
    }
    if (label.equals("Cantilever backward")) {
      return yesNo(m.isActCantileverBackward());
    }
    return "";
  }

  private static String axis(boolean first, String firstName, boolean second, String secondName) {
    if (first) {
      return firstName;
    }
    return second ? secondName : "none";
  }

  private static String yesNo(boolean value) {
    return value ? "yes" : "no";
  }
}
