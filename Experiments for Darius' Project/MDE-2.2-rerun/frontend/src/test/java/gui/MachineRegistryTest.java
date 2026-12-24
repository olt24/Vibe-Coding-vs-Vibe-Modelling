/* (c) https://github.com/MontiCore/monticore */

package gui;

import dtps.DtpsManager;
import dtps.MachineState;
import dtps.MonitoringConveyorBelt;
import dtps.MonitoringHighBay;
import dtps.MonitoringMachine;
import dtps.MonitoringMultiProcessing;
import dtps.MonitoringSortingLine;
import dtps.MonitoringVacuumGripper;
import dtps.machines.MachineConfiguration;
import dtps.machines.MachineRegistry;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import umlp.test_rte.ClientSetup;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MachineRegistryTest extends DtpsMockTestSetup {

  MachineRegistryTest() {
    super(ClientSetup.of(1));
  }

  private static void registerShipped() {
    MachineRegistry.register(MachineConfiguration.load("classpath:machines.json"), new Random(7));
  }

  private static List<String> displayNames(List<MonitoringMachine> machines) {
    List<String> names = new ArrayList<>();
    for (MonitoringMachine machine : machines) {
      names.add(machine.getDisplayName());
    }
    return names;
  }

  @Test
  void registersSixMachinesInFileOrderAndOffersLineOrder() {
    getBackend().activate();
    registerShipped();

    assertEquals(List.of("ConveyorBelt #1", "HighBay #1", "MultiProcessingwithOven #1", "SortingLine #1",
        "VacuumGripper #1", "VacuumGripper #2"), displayNames(MachineRegistry.inRegistrationOrder()));
    assertEquals(List.of("SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1", "VacuumGripper #2",
        "MultiProcessingwithOven #1", "HighBay #1"), displayNames(MachineRegistry.inLineOrder()));
  }

  @Test
  void eachMachineHoldsTheTopicNameAndFactorsOfItsConfiguration() {
    getBackend().activate();
    registerShipped();

    List<String> rows = new ArrayList<>();
    for (MonitoringMachine machine : MachineRegistry.inLineOrder()) {
      rows.add(machine.getDisplayName() + " | " + machine.getName() + " | " + machine.getMqttTopic() + " | "
          + machine.getCo2PerEvent() + " | " + machine.getElectricityKwhPerEvent());
    }
    assertEquals(List.of(
        "SortingLine #1 | SortingLine | PLC/Island 1/SortingLine/SortingLine01 | 1.0 | 0.0015",
        "VacuumGripper #1 | VacuumGripper | PLC/Island 1/VacuumGripper/VacuumGripper01 | 1.2 | 0.0012",
        "ConveyorBelt #1 | ConveyorBelt | PLC/Island 1/ConveyorBelt/ConveyorBelt01 | 0.8 | 0.001",
        "VacuumGripper #2 | VacuumGripper | PLC/Island 1/VacuumGripper/VacuumGripper02 | 1.2 | 0.0012",
        "MultiProcessingwithOven #1 | MultiProcessingwithOven | PLC/Island 1/MultiProcessing/MultiProcessing01"
            + " | 2.2 | 0.015",
        "HighBay #1 | HighBay | PLC/Island 1/HighBay/HighBay01 | 1.4 | 0.006"), rows);
  }

  @Test
  void startsWithTheInitialValues() {
    getBackend().activate();
    registerShipped();

    for (MonitoringMachine machine : MachineRegistry.inRegistrationOrder()) {
      assertEquals(MachineState.STOPPED, machine.getState());
      assertEquals("Never", machine.getLastMaintenance());
      assertEquals("Unknown", machine.getMaintenanceDue());
      assertTrue(machine.getTemperature() >= 43.0 && machine.getTemperature() <= 65.0);
      assertTrue(machine.getRpm() >= 100 && machine.getRpm() <= 140);
      assertTrue(machine.getMqttTopic().startsWith("PLC/Island 1/"), machine.getMqttTopic());
    }
    List<MonitoringMachine> line = MachineRegistry.inLineOrder();
    MonitoringSortingLine sorting = (MonitoringSortingLine) line.get(0);
    assertFalse(sorting.isConveyorRunning() || sorting.isCompressorRunning() || sorting.isActRedEjector());
    MonitoringVacuumGripper gripper = (MonitoringVacuumGripper) line.get(1);
    assertFalse(gripper.isActVerticalUp() || gripper.isActVerticalDown() || gripper.isActRotRight()
        || gripper.isActRotLeft() || gripper.isActArmOut() || gripper.isActArmIn()
        || gripper.isCompressorOn() || gripper.isValve());
    assertEquals(0.0, gripper.getRotation());
    assertEquals(0, gripper.getHeight());
    assertEquals(0, gripper.getForward());
    MonitoringConveyorBelt belt = (MonitoringConveyorBelt) line.get(2);
    assertFalse(belt.isForward() || belt.isConveyorRunning());
    MonitoringMultiProcessing processing = (MonitoringMultiProcessing) line.get(4);
    assertFalse(processing.isConveyorRunning() || processing.isActOvenInward() || processing.isSensOven()
        || processing.isOvenLight() || processing.isActGripperToOven() || processing.isSensTurntablePosVacuum()
        || processing.isActRotClockwise() || processing.isSensTurntablePosSaw() || processing.isActSaw()
        || processing.isConveyorForward() || processing.isCompressor());
    MonitoringHighBay highBay = (MonitoringHighBay) line.get(5);
    assertFalse(highBay.isActDown() || highBay.isActUp() || highBay.isActCantileverForward()
        || highBay.isActCantileverBackward());
  }

  @Test
  void repeatedRegistrationChangesNothing() {
    getBackend().activate();
    registerShipped();
    double temperature = MachineRegistry.inLineOrder().get(0).getTemperature();

    MachineRegistry.register(MachineConfiguration.load("classpath:machines.json"), new Random(99));

    assertEquals(6, DtpsManager.getMonitoringMachineList().size());
    assertEquals(temperature, MachineRegistry.inLineOrder().get(0).getTemperature());
  }

  @Test
  void findsMachinesByScheduleKey() {
    getBackend().activate();
    registerShipped();

    String[][] expected = {
        {"sortingLine", "SortingLine #1"}, {"vacuumGripper1", "VacuumGripper #1"},
        {"conveyorBelt", "ConveyorBelt #1"}, {"vacuumGripper2", "VacuumGripper #2"},
        {"multiProcessing", "MultiProcessingwithOven #1"}, {"highBay", "HighBay #1"}};
    for (String[] pair : expected) {
      assertEquals(pair[1], MachineRegistry.byScheduleKey(pair[0]).orElseThrow().getDisplayName());
    }
    assertTrue(MachineRegistry.byScheduleKey("vacuumGripper-2").isEmpty());
  }

  @Test
  void followsAChangedExternalFile(@TempDir Path directory) throws IOException {
    Path file = Files.writeString(directory.resolve("machines.json"), """
        {"baseTopic": "PLC/Island 1/", "machineTypes": [
          {"type": "VacuumGripper", "co2PerEvent": 7.5, "electricityKwhPerEvent": 0.0012,
           "instances": ["VacuumGripper/VacuumGripper03", "VacuumGripper/VacuumGripper01"]},
          {"type": "PunchingMachine", "co2PerEvent": 1, "electricityKwhPerEvent": 1,
           "instances": ["PunchingMachine/PunchingMachine01"]},
          {"type": "HighBay", "co2PerEvent": 1.4, "electricityKwhPerEvent": 0.006,
           "instances": ["HighBay/HighBay01"]}
        ]}
        """);
    getBackend().activate();

    MachineRegistry.register(MachineConfiguration.load("file:" + file), new Random(7));

    assertEquals(List.of("VacuumGripper #3", "VacuumGripper #1", "HighBay #1"),
        displayNames(MachineRegistry.inRegistrationOrder()));
    assertEquals(List.of("VacuumGripper #1", "HighBay #1", "VacuumGripper #3"),
        displayNames(MachineRegistry.inLineOrder()));
    assertEquals(7.5, MachineRegistry.byScheduleKey("vacuumGripper1").orElseThrow().getCo2PerEvent());
    assertTrue(MachineRegistry.byScheduleKey("conveyorBelt").isEmpty());
  }

  @Test
  void clientLoadsAllMachinesThroughTheSuperclass() {
    getBackend().activate();
    registerShipped();
    MonitoringVacuumGripper gripper =
        (MonitoringVacuumGripper) MachineRegistry.byScheduleKey("vacuumGripper1").orElseThrow();
    gripper.setForward(42);
    ((MonitoringConveyorBelt) MachineRegistry.byScheduleKey("conveyorBelt").orElseThrow()).setForward(true);
    long gripperId = gripper.getGemId();

    getClients(0).activate();
    List<MonitoringMachine> machines = new ArrayList<>();
    for (MonitoringMachine machine : DtpsManager.getMonitoringMachineList()) {
      machines.add(machine);
    }

    assertEquals(6, machines.size());
    assertEquals(6, machines.stream().map(MonitoringMachine::getGemId).distinct().count());
    int checked = 0;
    for (MonitoringMachine machine : machines) {
      if (machine instanceof MonitoringVacuumGripper clientGripper && machine.getGemId() == gripperId) {
        assertEquals(42, clientGripper.getForward());
        checked++;
      }
      if (machine instanceof MonitoringConveyorBelt belt) {
        assertTrue(belt.isForward());
        checked++;
      }
    }
    assertEquals(2, checked);
  }
}
