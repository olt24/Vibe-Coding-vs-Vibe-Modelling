package dtps.machines;

import dtps.DtpsManager;
import dtps.MachineState;
import dtps.MonitoringMachine;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.Random;
import java.util.Set;

/** Registers the monitored machines of the configuration and finds them again. */
public final class MachineRegistry {

  /** The last maintenance of a machine that has had none (SRS Table 3.1). */
  public static final String NEVER_MAINTAINED = "Never";
  /** The due date of a machine with no coming maintenance. */
  public static final String MAINTENANCE_DUE_UNKNOWN = "Unknown";

  static final double MIN_TEMPERATURE = 43.0;
  static final double MAX_TEMPERATURE = 65.0;
  static final int MIN_RPM = 100;
  static final int MAX_RPM = 140;

  private static final Set<String> KNOWN_TYPES =
      Set.of("SortingLine", "VacuumGripper", "ConveyorBelt", "MultiProcessingwithOven", "HighBay");

  private static final Logger LOG = LoggerFactory.getLogger(MachineRegistry.class);

  /** The values every machine gets, whatever its type. */
  private record Registration(String type, String displayName, String topic, double temperature, int rpm,
                              double co2PerEvent, double electricityKwhPerEvent,
                              int registrationIndex, int lineIndex) {
  }

  private record Instance(MachineConfig.MachineType type, String suffix) {
  }

  private MachineRegistry() {
  }

  /** Registers one machine per configured instance, in file order, unless machines exist already. */
  public static void registerIfAbsent(MachineConfig config, Random random) {
    if (!DtpsManager.getMonitoringMachineList().isEmpty()) {
      return;
    }
    List<Instance> instances = new ArrayList<>();
    for (MachineConfig.MachineType type : config.types()) {
      if (!KNOWN_TYPES.contains(type.type())) {
        LOG.warn("Skipping unknown machine type '{}' with instances {}", type.type(), type.instances());
        continue;
      }
      type.instances().forEach(suffix -> instances.add(new Instance(type, suffix)));
    }
    int[] linePositions = MachineLine.linePositions(
        instances.stream().map(instance -> MachineLine.machineId(instance.suffix())).toList());
    for (int i = 0; i < instances.size(); i++) {
      Instance instance = instances.get(i);
      String type = instance.type().type();
      Registration registration = new Registration(
          type,
          MachineConfig.displayName(type, MachineLine.machineId(instance.suffix())),
          config.baseTopic() + instance.suffix(),
          drawTemperature(random),
          MIN_RPM + random.nextInt(MAX_RPM - MIN_RPM + 1),
          instance.type().co2PerEvent(),
          instance.type().electricityKwhPerEvent(),
          i,
          linePositions[i]);
      create(registration).orElseThrow(
          () -> new IllegalStateException("Could not register " + registration.displayName()));
      LOG.info("Registered {} on topic '{}'", registration.displayName(), registration.topic());
    }
    LOG.info("Registered {} monitored machines", instances.size());
  }

  /** All machines in line order. */
  public static List<MonitoringMachine> inLineOrder() {
    return DtpsManager.getMonitoringMachineList().stream()
        .map(MonitoringMachine.class::cast)
        .sorted(Comparator.comparingInt(MonitoringMachine::getLineIndex))
        .toList();
  }

  /** The machine a schedule key stands for, if the key is known and its machine is registered. */
  public static Optional<MonitoringMachine> findByScheduleKey(String scheduleKey) {
    return MachineLine.stationOfScheduleKey(scheduleKey).flatMap(station -> inLineOrder().stream()
        .filter(machine -> MachineLine.machineId(machine.getMqttTopic()).equals(station.machineId()))
        .findFirst());
  }

  private static double drawTemperature(Random random) {
    double drawn = MIN_TEMPERATURE + random.nextDouble() * (MAX_TEMPERATURE - MIN_TEMPERATURE);
    return Math.round(drawn * 100) / 100.0;
  }

  private static Optional<? extends MonitoringMachine> create(Registration r) {
    return switch (r.type()) {
      case "SortingLine" -> DtpsManager.monitoringSortingLineBuilder()
          .name(r.type()).displayName(r.displayName()).mqttTopic(r.topic()).state(MachineState.STOPPED)
          .temperature(r.temperature()).rpm(r.rpm())
          .co2PerEvent(r.co2PerEvent()).electricityKwhPerEvent(r.electricityKwhPerEvent())
          .lastMaintenance(NEVER_MAINTAINED).maintenanceDue(MAINTENANCE_DUE_UNKNOWN)
          .registrationIndex(r.registrationIndex()).lineIndex(r.lineIndex())
          .conveyorRunning(false).compressorRunning(false).actRedEjector(false)
          .build();
      case "VacuumGripper" -> DtpsManager.monitoringVacuumGripperBuilder()
          .name(r.type()).displayName(r.displayName()).mqttTopic(r.topic()).state(MachineState.STOPPED)
          .temperature(r.temperature()).rpm(r.rpm())
          .co2PerEvent(r.co2PerEvent()).electricityKwhPerEvent(r.electricityKwhPerEvent())
          .lastMaintenance(NEVER_MAINTAINED).maintenanceDue(MAINTENANCE_DUE_UNKNOWN)
          .registrationIndex(r.registrationIndex()).lineIndex(r.lineIndex())
          .actVerticalUp(false).actVerticalDown(false).actRotRight(false).actRotLeft(false)
          .actArmOut(false).actArmIn(false).compressorOn(false).valve(false)
          .rotation(0.0).height(0).forward(0)
          .build();
      case "ConveyorBelt" -> DtpsManager.monitoringConveyorBeltBuilder()
          .name(r.type()).displayName(r.displayName()).mqttTopic(r.topic()).state(MachineState.STOPPED)
          .temperature(r.temperature()).rpm(r.rpm())
          .co2PerEvent(r.co2PerEvent()).electricityKwhPerEvent(r.electricityKwhPerEvent())
          .lastMaintenance(NEVER_MAINTAINED).maintenanceDue(MAINTENANCE_DUE_UNKNOWN)
          .registrationIndex(r.registrationIndex()).lineIndex(r.lineIndex())
          .forward(false).conveyorRunning(false)
          .build();
      case "MultiProcessingwithOven" -> DtpsManager.monitoringMultiProcessingBuilder()
          .name(r.type()).displayName(r.displayName()).mqttTopic(r.topic()).state(MachineState.STOPPED)
          .temperature(r.temperature()).rpm(r.rpm())
          .co2PerEvent(r.co2PerEvent()).electricityKwhPerEvent(r.electricityKwhPerEvent())
          .lastMaintenance(NEVER_MAINTAINED).maintenanceDue(MAINTENANCE_DUE_UNKNOWN)
          .registrationIndex(r.registrationIndex()).lineIndex(r.lineIndex())
          .conveyorRunning(false).actOvenInward(false).sensOven(false).ovenLight(false)
          .actGripperToOven(false).sensTurntablePosVacuum(false).actRotClockwise(false)
          .sensTurntablePosSaw(false).actSaw(false).conveyorForward(false).compressor(false)
          .build();
      case "HighBay" -> DtpsManager.monitoringHighBayBuilder()
          .name(r.type()).displayName(r.displayName()).mqttTopic(r.topic()).state(MachineState.STOPPED)
          .temperature(r.temperature()).rpm(r.rpm())
          .co2PerEvent(r.co2PerEvent()).electricityKwhPerEvent(r.electricityKwhPerEvent())
          .lastMaintenance(NEVER_MAINTAINED).maintenanceDue(MAINTENANCE_DUE_UNKNOWN)
          .registrationIndex(r.registrationIndex()).lineIndex(r.lineIndex())
          .actDown(false).actUp(false).actCantileverForward(false).actCantileverBackward(false)
          .build();
      default -> throw new IllegalStateException("No machine class for type " + r.type());
    };
  }
}
