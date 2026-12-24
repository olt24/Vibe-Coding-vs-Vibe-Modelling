/* (c) https://github.com/MontiCore/monticore */

package dtps.machines;

import dtps.DtpsManager;
import dtps.MachineState;
import dtps.MonitoringMachine;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.Random;
import java.util.logging.Logger;

/** Registers the monitored machines and finds them again. */
@jsweet.lang.Erased
public final class MachineRegistry {

  private static final Logger LOG = Logger.getLogger(MachineRegistry.class.getName());

  private static final String NEVER = "Never";
  private static final String UNKNOWN = "Unknown";

  private static final double MIN_TEMPERATURE = 43.0;
  private static final double MAX_TEMPERATURE = 65.0;
  private static final int MIN_RPM = 100;
  private static final int MAX_RPM = 140;

  private MachineRegistry() {
  }

  /** The values every machine gets at registration, whatever its type. */
  private record Common(MachineConfiguration.Instance instance, double temperature, int rpm,
                        int registrationIndex, int lineIndex) {
  }

  /**
   * Registers one machine per configured instance in file order. Types without a subclass are
   * logged and skipped. Does nothing if machines are already registered.
   */
  public static void register(MachineConfiguration configuration, Random random) {
    if (!DtpsManager.getMonitoringMachineList().isEmpty()) {
      return;
    }
    int registered = 0;
    int offLine = 0;
    for (MachineConfiguration.Instance instance : configuration.instances()) {
      MachineType type = MachineType.byName(instance.type()).orElse(null);
      if (type == null) {
        LOG.warning("Unknown machine type " + instance.type() + ", skipping " + instance.mqttTopic());
        continue;
      }
      Optional<LineMachine> onLine = LineMachine.byMachineId(instance.machineId());
      int lineIndex = onLine.isPresent() ? onLine.get().ordinal() : LineMachine.values().length + offLine++;
      create(type, new Common(instance, drawTemperature(random), drawRpm(random), registered++, lineIndex));
      LOG.info("Registered " + instance.displayName() + " on " + instance.mqttTopic()
          + " (co2PerEvent " + instance.co2PerEvent()
          + " g, electricityKwhPerEvent " + instance.electricityKwhPerEvent() + " kWh)");
    }
  }

  public static List<MonitoringMachine> inRegistrationOrder() {
    return sorted(Comparator.comparingInt(MonitoringMachine::getRegistrationIndex));
  }

  /** The six machines of Table 1.2 first, any other instance after them in registration order. */
  public static List<MonitoringMachine> inLineOrder() {
    return sorted(Comparator.comparingInt(MonitoringMachine::getLineIndex));
  }

  /** The machine of a schedule key of Table 1.2, if the key is known and its machine registered. */
  public static Optional<MonitoringMachine> byScheduleKey(String scheduleKey) {
    Optional<LineMachine> wanted = LineMachine.byScheduleKey(scheduleKey);
    if (wanted.isEmpty()) {
      return Optional.empty();
    }
    for (MonitoringMachine machine : DtpsManager.getMonitoringMachineList()) {
      if (machine.getMqttTopic().endsWith("/" + wanted.get().machineId())) {
        return Optional.of(machine);
      }
    }
    return Optional.empty();
  }

  private static List<MonitoringMachine> sorted(Comparator<MonitoringMachine> order) {
    List<MonitoringMachine> machines = new ArrayList<>();
    for (MonitoringMachine machine : DtpsManager.getMonitoringMachineList()) {
      machines.add(machine);
    }
    machines.sort(order);
    return machines;
  }

  static double drawTemperature(Random random) {
    double drawn = MIN_TEMPERATURE + random.nextDouble() * (MAX_TEMPERATURE - MIN_TEMPERATURE);
    return Math.round(drawn * 100) / 100.0;
  }

  static int drawRpm(Random random) {
    return MIN_RPM + random.nextInt(MAX_RPM - MIN_RPM + 1);
  }

  private static void create(MachineType type, Common common) {
    switch (type) {
      case SORTING_LINE -> sortingLine(common);
      case VACUUM_GRIPPER -> vacuumGripper(common);
      case CONVEYOR_BELT -> conveyorBelt(common);
      case MULTI_PROCESSING -> multiProcessing(common);
      case HIGH_BAY -> highBay(common);
    }
  }

  private static void sortingLine(Common c) {
    DtpsManager.monitoringSortingLineBuilder()
        .name(c.instance().type()).displayName(c.instance().displayName()).mqttTopic(c.instance().mqttTopic())
        .state(MachineState.STOPPED).temperature(c.temperature()).rpm(c.rpm())
        .co2PerEvent(c.instance().co2PerEvent()).electricityKwhPerEvent(c.instance().electricityKwhPerEvent())
        .lastMaintenance(NEVER).maintenanceDue(UNKNOWN)
        .registrationIndex(c.registrationIndex()).lineIndex(c.lineIndex())
        .conveyorRunning(false).compressorRunning(false).actRedEjector(false)
        .build().orElseThrow();
  }

  private static void vacuumGripper(Common c) {
    DtpsManager.monitoringVacuumGripperBuilder()
        .name(c.instance().type()).displayName(c.instance().displayName()).mqttTopic(c.instance().mqttTopic())
        .state(MachineState.STOPPED).temperature(c.temperature()).rpm(c.rpm())
        .co2PerEvent(c.instance().co2PerEvent()).electricityKwhPerEvent(c.instance().electricityKwhPerEvent())
        .lastMaintenance(NEVER).maintenanceDue(UNKNOWN)
        .registrationIndex(c.registrationIndex()).lineIndex(c.lineIndex())
        .actVerticalUp(false).actVerticalDown(false).actRotRight(false).actRotLeft(false)
        .actArmOut(false).actArmIn(false).compressorOn(false).valve(false)
        .rotation(0.0).height(0).forward(0)
        .build().orElseThrow();
  }

  private static void conveyorBelt(Common c) {
    DtpsManager.monitoringConveyorBeltBuilder()
        .name(c.instance().type()).displayName(c.instance().displayName()).mqttTopic(c.instance().mqttTopic())
        .state(MachineState.STOPPED).temperature(c.temperature()).rpm(c.rpm())
        .co2PerEvent(c.instance().co2PerEvent()).electricityKwhPerEvent(c.instance().electricityKwhPerEvent())
        .lastMaintenance(NEVER).maintenanceDue(UNKNOWN)
        .registrationIndex(c.registrationIndex()).lineIndex(c.lineIndex())
        .forward(false).conveyorRunning(false)
        .build().orElseThrow();
  }

  private static void multiProcessing(Common c) {
    DtpsManager.monitoringMultiProcessingBuilder()
        .name(c.instance().type()).displayName(c.instance().displayName()).mqttTopic(c.instance().mqttTopic())
        .state(MachineState.STOPPED).temperature(c.temperature()).rpm(c.rpm())
        .co2PerEvent(c.instance().co2PerEvent()).electricityKwhPerEvent(c.instance().electricityKwhPerEvent())
        .lastMaintenance(NEVER).maintenanceDue(UNKNOWN)
        .registrationIndex(c.registrationIndex()).lineIndex(c.lineIndex())
        .conveyorRunning(false).actOvenInward(false).sensOven(false).ovenLight(false)
        .actGripperToOven(false).sensTurntablePosVacuum(false).actRotClockwise(false)
        .sensTurntablePosSaw(false).actSaw(false).conveyorForward(false).compressor(false)
        .build().orElseThrow();
  }

  private static void highBay(Common c) {
    DtpsManager.monitoringHighBayBuilder()
        .name(c.instance().type()).displayName(c.instance().displayName()).mqttTopic(c.instance().mqttTopic())
        .state(MachineState.STOPPED).temperature(c.temperature()).rpm(c.rpm())
        .co2PerEvent(c.instance().co2PerEvent()).electricityKwhPerEvent(c.instance().electricityKwhPerEvent())
        .lastMaintenance(NEVER).maintenanceDue(UNKNOWN)
        .registrationIndex(c.registrationIndex()).lineIndex(c.lineIndex())
        .actDown(false).actUp(false).actCantileverForward(false).actCantileverBackward(false)
        .build().orElseThrow();
  }
}
