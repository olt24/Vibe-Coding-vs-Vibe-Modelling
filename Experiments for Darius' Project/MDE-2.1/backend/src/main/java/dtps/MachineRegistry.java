/* (c) https://github.com/MontiCore/monticore */

package dtps;

import de.se_rwth.commons.logging.Log;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Random;

/**
 * Registers the monitored machines of a {@link MachineConfig} and finds them again. It keeps
 * no cache: the lookups read the machines of the domain manager.
 */
@jsweet.lang.Erased
public final class MachineRegistry {

  /** The machine IDs of SRS Table 1.2 in line order. */
  private static final List<String> LINE_ORDER = List.of(
      "SortingLine01", "VacuumGripper01", "ConveyorBelt01", "VacuumGripper02",
      "MultiProcessing01", "HighBay01");

  /** Schedule key to machine ID (SRS Table 1.2). */
  private static final Map<String, String> SCHEDULE_KEYS = Map.of(
      "sortingLine", "SortingLine01",
      "vacuumGripper1", "VacuumGripper01",
      "conveyorBelt", "ConveyorBelt01",
      "vacuumGripper2", "VacuumGripper02",
      "multiProcessing", "MultiProcessing01",
      "highBay", "HighBay01");

  private static final double MIN_TEMPERATURE = 43;
  private static final double MAX_TEMPERATURE = 65;
  private static final int MIN_RPM = 100;
  private static final int MAX_RPM = 140;

  private static final String NEVER = "Never";
  private static final String UNKNOWN = "Unknown";

  private MachineRegistry() {
  }

  /**
   * Creates one monitored machine per configured instance, in file order. Instances of a type
   * without a subclass of {@code MonitoringMachine} are logged and skipped (I-14).
   */
  public static void register(MachineConfig config, Random random) {
    int order = 0;
    for (MachineConfig.Instance instance : config.instances()) {
      if (create(instance, order, random)) {
        order++;
      } else {
        Log.warn("Skipping machine " + instance.mqttTopic() + ": unsupported machine type '"
            + instance.type() + "'");
      }
    }
  }

  /** All monitored machines: those of SRS Table 1.2 in line order, then the others as registered. */
  public static List<MonitoringMachine> inLineOrder() {
    List<MonitoringMachine> machines = new ArrayList<>(DtpsManager.getMonitoringMachineList());
    machines.sort(Comparator
        .comparingInt((MonitoringMachine machine) -> lineIndex(machineId(machine)))
        .thenComparingInt(machine -> machine.getRegistrationOrder()));
    return machines;
  }

  /** The machine a schedule names; empty for an unknown key or an unregistered machine. */
  public static Optional<MonitoringMachine> forScheduleKey(String scheduleKey) {
    String wanted = scheduleKey == null ? null : SCHEDULE_KEYS.get(scheduleKey);
    if (wanted == null) {
      return Optional.empty();
    }
    for (MonitoringMachine machine : DtpsManager.getMonitoringMachineList()) {
      if (wanted.equals(machineId(machine))) {
        return Optional.of(machine);
      }
    }
    return Optional.empty();
  }

  private static String machineId(MonitoringMachine machine) {
    return MachineConfig.machineIdOf(machine.getMqttTopic());
  }

  private static int lineIndex(String machineId) {
    int index = LINE_ORDER.indexOf(machineId);
    return index < 0 ? LINE_ORDER.size() : index;
  }

  private static double temperature(Random random) {
    double drawn = MIN_TEMPERATURE + random.nextDouble() * (MAX_TEMPERATURE - MIN_TEMPERATURE);
    return Math.round(drawn * 100) / 100.0;
  }

  private static int rpm(Random random) {
    return MIN_RPM + random.nextInt(MAX_RPM - MIN_RPM + 1);
  }

  /**
   * The supported machine types. The generated builders of the subclasses share no builder
   * type, so each sets the common attributes itself.
   *
   * @return false, without creating anything, for an unsupported type
   */
  private static boolean create(MachineConfig.Instance instance, int order, Random random) {
    switch (instance.type()) {
      case "SortingLine" -> DtpsManager.monitoringSortingLineBuilder()
          .registrationOrder(order)
          .name(instance.type())
          .displayName(instance.displayName())
          .mqttTopic(instance.mqttTopic())
          .state(MachineState.STOPPED)
          .temperature(temperature(random))
          .rpm(rpm(random))
          .co2PerEvent(instance.co2PerEvent())
          .electricityKwhPerEvent(instance.electricityKwhPerEvent())
          .lastMaintenance(NEVER)
          .maintenanceDue(UNKNOWN)
          .conveyorRunning(false)
          .compressorRunning(false)
          .actRedEjector(false)
          .build()
          .orElseThrow();
      case "VacuumGripper" -> DtpsManager.monitoringVacuumGripperBuilder()
          .registrationOrder(order)
          .name(instance.type())
          .displayName(instance.displayName())
          .mqttTopic(instance.mqttTopic())
          .state(MachineState.STOPPED)
          .temperature(temperature(random))
          .rpm(rpm(random))
          .co2PerEvent(instance.co2PerEvent())
          .electricityKwhPerEvent(instance.electricityKwhPerEvent())
          .lastMaintenance(NEVER)
          .maintenanceDue(UNKNOWN)
          .actVerticalUp(false)
          .actVerticalDown(false)
          .actRotRight(false)
          .actRotLeft(false)
          .actArmOut(false)
          .actArmIn(false)
          .compressorOn(false)
          .valve(false)
          .rotation(0.0)
          .height(0)
          .forward(0)
          .build()
          .orElseThrow();
      case "ConveyorBelt" -> DtpsManager.monitoringConveyorBeltBuilder()
          .registrationOrder(order)
          .name(instance.type())
          .displayName(instance.displayName())
          .mqttTopic(instance.mqttTopic())
          .state(MachineState.STOPPED)
          .temperature(temperature(random))
          .rpm(rpm(random))
          .co2PerEvent(instance.co2PerEvent())
          .electricityKwhPerEvent(instance.electricityKwhPerEvent())
          .lastMaintenance(NEVER)
          .maintenanceDue(UNKNOWN)
          .forward(false)
          .conveyorRunning(false)
          .build()
          .orElseThrow();
      case "MultiProcessingwithOven" -> DtpsManager.monitoringMultiProcessingBuilder()
          .registrationOrder(order)
          .name(instance.type())
          .displayName(instance.displayName())
          .mqttTopic(instance.mqttTopic())
          .state(MachineState.STOPPED)
          .temperature(temperature(random))
          .rpm(rpm(random))
          .co2PerEvent(instance.co2PerEvent())
          .electricityKwhPerEvent(instance.electricityKwhPerEvent())
          .lastMaintenance(NEVER)
          .maintenanceDue(UNKNOWN)
          .conveyorRunning(false)
          .actOvenInward(false)
          .sensOven(false)
          .ovenLight(false)
          .actGripperToOven(false)
          .sensTurntablePosVacuum(false)
          .actRotClockwise(false)
          .sensTurntablePosSaw(false)
          .actSaw(false)
          .conveyorForward(false)
          .compressor(false)
          .build()
          .orElseThrow();
      case "HighBay" -> DtpsManager.monitoringHighBayBuilder()
          .registrationOrder(order)
          .name(instance.type())
          .displayName(instance.displayName())
          .mqttTopic(instance.mqttTopic())
          .state(MachineState.STOPPED)
          .temperature(temperature(random))
          .rpm(rpm(random))
          .co2PerEvent(instance.co2PerEvent())
          .electricityKwhPerEvent(instance.electricityKwhPerEvent())
          .lastMaintenance(NEVER)
          .maintenanceDue(UNKNOWN)
          .actDown(false)
          .actUp(false)
          .actCantileverForward(false)
          .actCantileverBackward(false)
          .build()
          .orElseThrow();
      default -> {
        return false;
      }
    }
    return true;
  }
}
