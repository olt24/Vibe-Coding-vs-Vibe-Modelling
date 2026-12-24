package dtps;

import dtps.machines.MachineConfig;
import dtps.machines.MachineRegistry;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import umlp.test_rte.ClientSetup;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Comparator;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MachineRegistrationTest extends DtpsMockTestSetup {

  private static final List<String> LINE_ORDER = List.of("SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1",
      "VacuumGripper #2", "MultiProcessingwithOven #1", "HighBay #1");

  MachineRegistrationTest() {
    super(ClientSetup.of(1));
  }

  private void registerShippedMachines() {
    getBackend().activate();
    MachineRegistry.registerIfAbsent(MachineConfig.load("classpath:machines.json"), new Random(1));
  }

  private static List<MonitoringMachine> inRegistrationOrder() {
    return DtpsManager.getMonitoringMachineList().stream()
        .map(MonitoringMachine.class::cast)
        .sorted(Comparator.comparingInt(MonitoringMachine::getRegistrationIndex))
        .toList();
  }

  private static List<String> displayNames(List<MonitoringMachine> machines) {
    return machines.stream().map(MonitoringMachine::getDisplayName).toList();
  }

  @Test
  void registersSixMachinesInFileOrderAndKnowsTheLineOrder() {
    registerShippedMachines();

    assertEquals(List.of("ConveyorBelt #1", "HighBay #1", "MultiProcessingwithOven #1", "SortingLine #1",
        "VacuumGripper #1", "VacuumGripper #2"), displayNames(inRegistrationOrder()));
    assertEquals(LINE_ORDER, displayNames(MachineRegistry.inLineOrder()));

    MonitoringMachine belt = inRegistrationOrder().get(0);
    assertEquals("ConveyorBelt", belt.getName());
    assertEquals("PLC/Island 1/ConveyorBelt/ConveyorBelt01", belt.getMqttTopic());
    assertEquals(0.8, belt.getCo2PerEvent());
    assertEquals(0.001, belt.getElectricityKwhPerEvent());
  }

  @Test
  void machinesStartWithTheInitialValues() {
    registerShippedMachines();

    for (MonitoringMachine machine : MachineRegistry.inLineOrder()) {
      assertEquals(MachineState.STOPPED, machine.getState());
      assertEquals("Never", machine.getLastMaintenance());
      assertEquals("Unknown", machine.getMaintenanceDue());
    }
    MonitoringVacuumGripper gripper = DtpsManager.getMonitoringVacuumGripperList().get(0);
    assertEquals(0.0, gripper.getRotation());
    assertEquals(0, gripper.getHeight());
    assertEquals(0, gripper.getForward());
    assertFalse(gripper.isActVerticalUp() || gripper.isActVerticalDown() || gripper.isActRotRight()
        || gripper.isActRotLeft() || gripper.isActArmOut() || gripper.isActArmIn() || gripper.isCompressorOn()
        || gripper.isValve());
    MonitoringConveyorBelt belt = DtpsManager.getMonitoringConveyorBeltList().get(0);
    assertFalse(belt.isForward() || belt.isConveyorRunning());
    MonitoringSortingLine sorting = DtpsManager.getMonitoringSortingLineList().get(0);
    assertFalse(sorting.isConveyorRunning() || sorting.isCompressorRunning() || sorting.isActRedEjector());
    MonitoringMultiProcessing processing = DtpsManager.getMonitoringMultiProcessingList().get(0);
    assertFalse(processing.isConveyorRunning() || processing.isActOvenInward() || processing.isSensOven()
        || processing.isOvenLight() || processing.isActGripperToOven() || processing.isSensTurntablePosVacuum()
        || processing.isActRotClockwise() || processing.isSensTurntablePosSaw() || processing.isActSaw()
        || processing.isConveyorForward() || processing.isCompressor());
    MonitoringHighBay highBay = DtpsManager.getMonitoringHighBayList().get(0);
    assertFalse(highBay.isActDown() || highBay.isActUp() || highBay.isActCantileverForward()
        || highBay.isActCantileverBackward());
  }

  @Test
  void drawsTemperatureAndRpmInRangeAndOnlyOnce() {
    registerShippedMachines();
    List<Double> temperatures = MachineRegistry.inLineOrder().stream().map(MonitoringMachine::getTemperature).toList();
    List<Integer> rpms = MachineRegistry.inLineOrder().stream().map(MonitoringMachine::getRpm).toList();

    MachineRegistry.registerIfAbsent(MachineConfig.load("classpath:machines.json"), new Random(2));

    assertEquals(6, DtpsManager.getMonitoringMachineList().size());
    assertEquals(temperatures,
        MachineRegistry.inLineOrder().stream().map(MonitoringMachine::getTemperature).toList());
    assertEquals(rpms, MachineRegistry.inLineOrder().stream().map(MonitoringMachine::getRpm).toList());
    for (double temperature : temperatures) {
      assertTrue(temperature >= 43.0 && temperature <= 65.0, "temperature " + temperature);
      assertEquals(Math.round(temperature * 100) / 100.0, temperature);
    }
    for (int rpm : rpms) {
      assertTrue(rpm >= 100 && rpm <= 140, "rpm " + rpm);
    }
  }

  @Test
  void findsMachinesByScheduleKey() {
    registerShippedMachines();

    assertEquals("VacuumGripper #2",
        MachineRegistry.findByScheduleKey("vacuumGripper2").orElseThrow().getDisplayName());
    assertEquals("MultiProcessingwithOven #1",
        MachineRegistry.findByScheduleKey("multiProcessing").orElseThrow().getDisplayName());
    assertTrue(MachineRegistry.findByScheduleKey("punchingMachine").isEmpty());
  }

  @Test
  void followsAChangedExternalConfiguration(@TempDir Path directory) throws IOException {
    Path file = Files.writeString(directory.resolve("machines.json"), """
        {"baseTopic": "PLC/Island 2/", "machineTypes": [
          {"type": "PunchingMachine", "co2PerEvent": 1, "electricityKwhPerEvent": 1,
           "instances": ["PunchingMachine/PunchingMachine01"]},
          {"type": "HighBay", "co2PerEvent": 7.5, "electricityKwhPerEvent": 0.25,
           "instances": ["HighBay/HighBay02", "HighBay/HighBay01"]}
        ]}
        """);
    getBackend().activate();

    MachineRegistry.registerIfAbsent(MachineConfig.load(file.toString()), new Random(1));

    // the unknown type is skipped; HighBay01 belongs to the line, HighBay02 follows it
    assertEquals(List.of("HighBay #2", "HighBay #1"), displayNames(inRegistrationOrder()));
    assertEquals(List.of("HighBay #1", "HighBay #2"), displayNames(MachineRegistry.inLineOrder()));
    MonitoringMachine first = inRegistrationOrder().get(0);
    assertEquals(7.5, first.getCo2PerEvent());
    assertEquals(0.25, first.getElectricityKwhPerEvent());
    assertEquals("PLC/Island 2/HighBay/HighBay02", first.getMqttTopic());
    assertTrue(MachineRegistry.findByScheduleKey("sortingLine").isEmpty());
  }

  @Test
  void aClientLoadsAllMachinesThroughTheSuperclass() {
    registerShippedMachines();
    MonitoringVacuumGripper onBackend = DtpsManager.getMonitoringVacuumGripperList().get(0);
    onBackend.setForward(42);
    DtpsManager.getMonitoringConveyorBeltList().get(0).setForward(true);

    getClients(0).activate();
    List<MonitoringMachine> machines = MachineRegistry.inLineOrder();

    assertEquals(LINE_ORDER, displayNames(machines));
    assertTrue(machines.get(1) instanceof MonitoringVacuumGripper);
    assertTrue(machines.get(2) instanceof MonitoringConveyorBelt);
    assertEquals(42, ((MonitoringVacuumGripper) machines.get(1)).getForward());
    assertTrue(((MonitoringConveyorBelt) machines.get(2)).isForward());
    assertEquals(onBackend.getTemperature(),
        DtpsManager.getMonitoringVacuumGripperSure(onBackend.getGemId()).getTemperature());
  }

  @Test
  void registersEveryTopicWithTheFactorsOfItsType() {
    registerShippedMachines();

    assertEquals(List.of(
            "PLC/Island 1/SortingLine/SortingLine01 1.0 0.0015",
            "PLC/Island 1/VacuumGripper/VacuumGripper01 1.2 0.0012",
            "PLC/Island 1/ConveyorBelt/ConveyorBelt01 0.8 0.001",
            "PLC/Island 1/VacuumGripper/VacuumGripper02 1.2 0.0012",
            "PLC/Island 1/MultiProcessing/MultiProcessing01 2.2 0.015",
            "PLC/Island 1/HighBay/HighBay01 1.4 0.006"),
        MachineRegistry.inLineOrder().stream()
            .map(m -> m.getMqttTopic() + " " + m.getCo2PerEvent() + " " + m.getElectricityKwhPerEvent())
            .toList());
  }
}
