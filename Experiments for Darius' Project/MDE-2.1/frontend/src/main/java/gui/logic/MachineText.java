/* (c) https://github.com/MontiCore/monticore */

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
 * The readable form of a monitored machine's values (SRS MON-3, Interpretation I-15 of
 * PLAN.md). Plain Java that also runs in the browser: no streams, no String.format.
 */
public class MachineText {

  private static final String TEMPERATURE = "Temperature";
  private static final String RPM = "RPM";
  private static final String LAST_MAINTENANCE = "Last maintenance";
  private static final String MAINTENANCE_DUE = "Maintenance due";
  private static final String CONVEYOR_RUNNING = "Conveyor running";

  /**
   * The name of a state. Joining an enum onto a text gives its number in the browser, so
   * every name is spelled out.
   */
  public static String stateName(MachineState state) {
    if (state == MachineState.STOPPED) {
      return "STOPPED";
    }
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
    return "";
  }

  public static String yesNo(boolean value) {
    return value ? "yes" : "no";
  }

  /** The direction of the conveyor belt, from its attribute {@code forward}. */
  public static String direction(boolean forward) {
    return forward ? "forward" : "backward";
  }

  /** One gripper axis from its two signals; the first wins if both are set. */
  public static String axis(boolean first, boolean second, String firstName, String secondName) {
    if (first) {
      return firstName;
    }
    return second ? secondName : "none";
  }

  /** The number rounded to two decimals, always with both of them. */
  public static String twoDecimals(double value) {
    // whole numbers only from here on, so that Java and the browser agree; long, because the
    // CO2 total soon has more hundredths than an int holds
    long hundredths = Math.round(Math.abs(value) * 100);
    long rest = hundredths % 100;
    long whole = Math.round((hundredths - rest) / 100.0);
    String sign = value < 0 && hundredths > 0 ? "-" : "";
    return sign + whole + "." + (rest < 10 ? "0" : "") + rest;
  }

  public static String celsius(double value) {
    return twoDecimals(value) + " °C";
  }

  public static String degrees(double value) {
    return twoDecimals(value) + "°";
  }

  public static String millimetres(int value) {
    return value + " mm";
  }

  /**
   * The labels of a machine's details below its name and state, in the order shown: the
   * values every machine has, then those of its type (SRS Table 3.1).
   */
  public static List<String> detailLabels(MonitoringMachine machine) {
    List<String> labels = new ArrayList<>();
    labels.add(TEMPERATURE);
    labels.add(RPM);
    labels.add(LAST_MAINTENANCE);
    labels.add(MAINTENANCE_DUE);
    if (machine instanceof MonitoringSortingLine) {
      add(labels, CONVEYOR_RUNNING, "Compressor running", "Red ejector");
    } else if (machine instanceof MonitoringVacuumGripper) {
      add(labels, "Vertical axis", "Rotation axis", "Arm axis", "Compressor on", "Valve", "Rotation",
          "Height", "Forward");
    } else if (machine instanceof MonitoringConveyorBelt) {
      add(labels, "Direction", CONVEYOR_RUNNING);
    } else if (machine instanceof MonitoringMultiProcessing) {
      add(labels, CONVEYOR_RUNNING, "Oven inward", "Oven sensor", "Oven light", "Gripper to oven",
          "Turntable at vacuum position", "Rotating clockwise", "Turntable at saw position", "Saw",
          "Conveyor forward", "Compressor");
    } else if (machine instanceof MonitoringHighBay) {
      add(labels, "Down", "Up", "Cantilever forward", "Cantilever backward");
    }
    return labels;
  }

  /** The readable value shown beside a label of {@link #detailLabels}. */
  public static String detailValue(MonitoringMachine machine, String label) {
    if (label.equals(TEMPERATURE)) {
      return celsius(machine.getTemperature());
    }
    if (label.equals(RPM)) {
      return "" + machine.getRpm();
    }
    if (label.equals(LAST_MAINTENANCE)) {
      return machine.getLastMaintenance();
    }
    if (label.equals(MAINTENANCE_DUE)) {
      return machine.getMaintenanceDue();
    }
    if (machine instanceof MonitoringSortingLine) {
      return sortingLine((MonitoringSortingLine) machine, label);
    }
    if (machine instanceof MonitoringVacuumGripper) {
      return vacuumGripper((MonitoringVacuumGripper) machine, label);
    }
    if (machine instanceof MonitoringConveyorBelt) {
      return conveyorBelt((MonitoringConveyorBelt) machine, label);
    }
    if (machine instanceof MonitoringMultiProcessing) {
      return multiProcessing((MonitoringMultiProcessing) machine, label);
    }
    if (machine instanceof MonitoringHighBay) {
      return highBay((MonitoringHighBay) machine, label);
    }
    return "";
  }

  private static String sortingLine(MonitoringSortingLine m, String label) {
    if (label.equals(CONVEYOR_RUNNING)) {
      return yesNo(m.isConveyorRunning());
    }
    if (label.equals("Compressor running")) {
      return yesNo(m.isCompressorRunning());
    }
    return label.equals("Red ejector") ? yesNo(m.isActRedEjector()) : "";
  }

  private static String vacuumGripper(MonitoringVacuumGripper m, String label) {
    if (label.equals("Vertical axis")) {
      return axis(m.isActVerticalUp(), m.isActVerticalDown(), "up", "down");
    }
    if (label.equals("Rotation axis")) {
      return axis(m.isActRotRight(), m.isActRotLeft(), "right", "left");
    }
    if (label.equals("Arm axis")) {
      return axis(m.isActArmOut(), m.isActArmIn(), "out", "in");
    }
    if (label.equals("Compressor on")) {
      return yesNo(m.isCompressorOn());
    }
    if (label.equals("Valve")) {
      return yesNo(m.isValve());
    }
    if (label.equals("Rotation")) {
      return degrees(m.getRotation());
    }
    if (label.equals("Height")) {
      return millimetres(m.getHeight());
    }
    return label.equals("Forward") ? millimetres(m.getForward()) : "";
  }

  private static String conveyorBelt(MonitoringConveyorBelt m, String label) {
    if (label.equals("Direction")) {
      return direction(m.isForward());
    }
    return label.equals(CONVEYOR_RUNNING) ? yesNo(m.isConveyorRunning()) : "";
  }

  private static String multiProcessing(MonitoringMultiProcessing m, String label) {
    if (label.equals(CONVEYOR_RUNNING)) {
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
    return label.equals("Compressor") ? yesNo(m.isCompressor()) : "";
  }

  private static String highBay(MonitoringHighBay m, String label) {
    if (label.equals("Down")) {
      return yesNo(m.isActDown());
    }
    if (label.equals("Up")) {
      return yesNo(m.isActUp());
    }
    if (label.equals("Cantilever forward")) {
      return yesNo(m.isActCantileverForward());
    }
    return label.equals("Cantilever backward") ? yesNo(m.isActCantileverBackward()) : "";
  }

  private static void add(List<String> labels, String... more) {
    for (String label : more) {
      labels.add(label);
    }
  }
}
