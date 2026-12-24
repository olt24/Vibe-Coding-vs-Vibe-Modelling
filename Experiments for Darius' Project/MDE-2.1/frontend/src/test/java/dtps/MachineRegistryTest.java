/* (c) https://github.com/MontiCore/monticore */

package dtps;

import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import umlp.test_rte.ClientSetup;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertInstanceOf;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MachineRegistryTest extends DtpsMockTestSetup {

  private static final String BASE = "PLC/Island 1/";

  MachineRegistryTest() {
    super(ClientSetup.of(1));
  }

  /** Starts the backend's data the way the server does. */
  private void startBackend() {
    getBackend().activate();
    new DtpsServerApplication().initEntities();
  }

  private static List<MonitoringMachine> inRegistrationOrder() {
    List<MonitoringMachine> machines = new ArrayList<>(DtpsManager.getMonitoringMachineList());
    machines.sort(Comparator.comparingInt(m -> m.getRegistrationOrder()));
    return machines;
  }

  private static List<String> displayNames(List<MonitoringMachine> machines) {
    return machines.stream().map(MonitoringMachine::getDisplayName).toList();
  }

  private static String machineId(MonitoringMachine machine) {
    return MachineConfig.machineIdOf(machine.getMqttTopic());
  }

  /** Writes a configuration with one entry per "Type:Folder/Id" argument. */
  private static Path configurationFile(Path directory, double co2, String... instances) throws IOException {
    List<String> entries = new ArrayList<>();
    for (String instance : instances) {
      String[] parts = instance.split(":");
      entries.add("{\"type\": \"" + parts[0] + "\", \"co2PerEvent\": " + co2
          + ", \"electricityKwhPerEvent\": 0.5, \"instances\": [\"" + parts[1] + "\"]}");
    }
    return Files.writeString(directory.resolve("machines.json"),
        "{\"baseTopic\": \"" + BASE + "\", \"machineTypes\": [" + String.join(",", entries) + "]}");
  }

  private static void startBackendWith(Path configuration) {
    DtpsServerApplication application = new DtpsServerApplication();
    application.machinesConfig = configuration.toString();
    application.initEntities();
  }

  @Test
  void registersSixMachinesInFileOrderWithNamesTopicsAndFactors() {
    startBackend();

    List<MonitoringMachine> machines = inRegistrationOrder();

    assertEquals(List.of("ConveyorBelt #1", "HighBay #1", "MultiProcessingwithOven #1", "SortingLine #1",
        "VacuumGripper #1", "VacuumGripper #2"), displayNames(machines));
    assertEquals(List.of(0, 1, 2, 3, 4, 5),
        machines.stream().map(m -> (int) m.getRegistrationOrder()).toList());
    assertEquals(List.of("ConveyorBelt", "HighBay", "MultiProcessingwithOven", "SortingLine",
        "VacuumGripper", "VacuumGripper"), machines.stream().map(MonitoringMachine::getName).toList());
    assertEquals(List.of(BASE + "ConveyorBelt/ConveyorBelt01", BASE + "HighBay/HighBay01",
            BASE + "MultiProcessing/MultiProcessing01", BASE + "SortingLine/SortingLine01",
            BASE + "VacuumGripper/VacuumGripper01", BASE + "VacuumGripper/VacuumGripper02"),
        machines.stream().map(MonitoringMachine::getMqttTopic).toList());
    assertEquals(List.of(0.8, 1.4, 2.2, 1.0, 1.2, 1.2),
        machines.stream().map(m -> (double) m.getCo2PerEvent()).toList());
    assertEquals(List.of(0.001, 0.006, 0.015, 0.0015, 0.0012, 0.0012),
        machines.stream().map(m -> (double) m.getElectricityKwhPerEvent()).toList());
    assertInstanceOf(MonitoringConveyorBelt.class, machines.get(0));
    assertInstanceOf(MonitoringHighBay.class, machines.get(1));
    assertInstanceOf(MonitoringMultiProcessing.class, machines.get(2));
    assertInstanceOf(MonitoringSortingLine.class, machines.get(3));
    assertInstanceOf(MonitoringVacuumGripper.class, machines.get(4));
    assertInstanceOf(MonitoringVacuumGripper.class, machines.get(5));
    assertEquals(6, machines.stream().map(m -> m.getGemId()).distinct().count());
  }

  @Test
  void everyMachineStartsWithTheInitialValues() {
    startBackend();

    for (MonitoringMachine machine : inRegistrationOrder()) {
      assertEquals(MachineState.STOPPED, machine.getState());
      assertEquals("Never", machine.getLastMaintenance());
      assertEquals("Unknown", machine.getMaintenanceDue());
      List<Boolean> flags;
      if (machine instanceof MonitoringConveyorBelt belt) {
        flags = List.of(belt.isForward(), belt.isConveyorRunning());
      } else if (machine instanceof MonitoringSortingLine line) {
        flags = List.of(line.isConveyorRunning(), line.isCompressorRunning(), line.isActRedEjector());
      } else if (machine instanceof MonitoringHighBay bay) {
        flags = List.of(bay.isActDown(), bay.isActUp(), bay.isActCantileverForward(),
            bay.isActCantileverBackward());
      } else if (machine instanceof MonitoringMultiProcessing oven) {
        flags = List.of(oven.isConveyorRunning(), oven.isActOvenInward(), oven.isSensOven(),
            oven.isOvenLight(), oven.isActGripperToOven(), oven.isSensTurntablePosVacuum(),
            oven.isActRotClockwise(), oven.isSensTurntablePosSaw(), oven.isActSaw(),
            oven.isConveyorForward(), oven.isCompressor());
      } else {
        MonitoringVacuumGripper gripper = (MonitoringVacuumGripper) machine;
        flags = List.of(gripper.isActVerticalUp(), gripper.isActVerticalDown(), gripper.isActRotRight(),
            gripper.isActRotLeft(), gripper.isActArmOut(), gripper.isActArmIn(),
            gripper.isCompressorOn(), gripper.isValve());
        assertEquals(0.0, (double) gripper.getRotation());
        assertEquals(0, (int) gripper.getHeight());
        assertEquals(0, (int) gripper.getForward());
      }
      assertFalse(flags.contains(true), machine.getDisplayName());
    }
  }

  @Test
  void temperatureAndRpmCoverTheirRangesWithoutLeavingThem() {
    getBackend().activate();
    MachineConfig config = MachineConfig.load("classpath:machines.json");
    Random random = new Random(1);
    for (int i = 0; i < 200; i++) {
      MachineRegistry.register(config, random);
    }

    List<MonitoringMachine> machines = new ArrayList<>(DtpsManager.getMonitoringMachineList());
    assertEquals(1200, machines.size());
    for (MonitoringMachine machine : machines) {
      double temperature = machine.getTemperature();
      assertTrue(temperature >= 43 && temperature <= 65, "temperature " + temperature);
      assertEquals(Math.round(temperature * 100) / 100.0, temperature, "two decimals");
      int rpm = machine.getRpm();
      assertTrue(rpm >= 100 && rpm <= 140, "rpm " + rpm);
    }
    assertTrue(machines.stream().anyMatch(m -> m.getTemperature() < 44));
    assertTrue(machines.stream().anyMatch(m -> m.getTemperature() > 64));
    assertTrue(machines.stream().anyMatch(m -> m.getRpm() == 100));
    assertTrue(machines.stream().anyMatch(m -> m.getRpm() == 140));
  }

  @Test
  void listsTheDeliveredMachinesInLineOrder() {
    startBackend();

    assertEquals(List.of("SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1", "VacuumGripper #2",
        "MultiProcessingwithOven #1", "HighBay #1"), displayNames(MachineRegistry.inLineOrder()));
  }

  @Test
  void furtherInstancesFollowTheSixInRegistrationOrder(@TempDir Path directory) throws IOException {
    getBackend().activate();
    startBackendWith(configurationFile(directory, 1,
        "HighBay:HighBay/HighBay02", "HighBay:HighBay/HighBay01",
        "VacuumGripper:VacuumGripper/VacuumGripper03", "SortingLine:SortingLine/SortingLine01",
        "ConveyorBelt:ConveyorBelt/ConveyorBelt01", "VacuumGripper:VacuumGripper/VacuumGripper02",
        "MultiProcessingwithOven:MultiProcessing/MultiProcessing01",
        "VacuumGripper:VacuumGripper/VacuumGripper01"));

    assertEquals(List.of("SortingLine01", "VacuumGripper01", "ConveyorBelt01", "VacuumGripper02",
            "MultiProcessing01", "HighBay01", "HighBay02", "VacuumGripper03"),
        MachineRegistry.inLineOrder().stream().map(MachineRegistryTest::machineId).toList());
  }

  @Test
  void findsTheMachineOfEveryScheduleKey() {
    startBackend();

    List<String> found = new ArrayList<>();
    for (String key : List.of("sortingLine", "vacuumGripper1", "conveyorBelt", "vacuumGripper2",
        "multiProcessing", "highBay")) {
      found.add(machineId(MachineRegistry.forScheduleKey(key).orElseThrow()));
    }

    assertEquals(List.of("SortingLine01", "VacuumGripper01", "ConveyorBelt01", "VacuumGripper02",
        "MultiProcessing01", "HighBay01"), found);
  }

  @Test
  void findsNothingForAnUnknownKeyOrAnUnregisteredMachine(@TempDir Path directory) throws IOException {
    getBackend().activate();
    startBackendWith(configurationFile(directory, 1, "HighBay:HighBay/HighBay01"));

    assertTrue(MachineRegistry.forScheduleKey("highBay").isPresent());
    assertTrue(MachineRegistry.forScheduleKey("conveyorBelt").isEmpty());
    assertTrue(MachineRegistry.forScheduleKey("vacuumGripper-1").isEmpty()); // that is a slot key
    assertTrue(MachineRegistry.forScheduleKey("HighBay01").isEmpty());
    assertTrue(MachineRegistry.forScheduleKey("").isEmpty());
    assertTrue(MachineRegistry.forScheduleKey(null).isEmpty());
  }

  @Test
  void aChangedExternalFileChangesFactorsAndInstances(@TempDir Path directory) throws IOException {
    getBackend().activate();
    startBackendWith(configurationFile(directory, 9.5,
        "VacuumGripper:VacuumGripper/VacuumGripper07", "ConveyorBelt:ConveyorBelt/ConveyorBelt01"));

    List<MonitoringMachine> machines = inRegistrationOrder();

    assertEquals(List.of("VacuumGripper #7", "ConveyorBelt #1"), displayNames(machines));
    assertEquals(9.5, (double) machines.get(1).getCo2PerEvent());
    assertEquals(0.5, (double) machines.get(1).getElectricityKwhPerEvent());
  }

  @Test
  void skipsAnUnsupportedTypeAndRegistersTheRest(@TempDir Path directory) throws IOException {
    getBackend().activate();
    startBackendWith(configurationFile(directory, 1,
        "HighBay:HighBay/HighBay01", "PunchingMachine:PunchingMachine/PunchingMachine01",
        "SortingLine:SortingLine/SortingLine01"));

    List<MonitoringMachine> machines = inRegistrationOrder();

    assertEquals(List.of("HighBay #1", "SortingLine #1"), displayNames(machines));
    assertEquals(List.of(0, 1), machines.stream().map(m -> (int) m.getRegistrationOrder()).toList());
  }

  @Test
  void anInvalidConfigurationStopsTheStartBeforeAnythingIsCreated(@TempDir Path directory) throws IOException {
    getBackend().activate();
    Path configuration = configurationFile(directory, -1, "HighBay:HighBay/HighBay01");

    var error = assertThrows(IllegalArgumentException.class, () -> startBackendWith(configuration));

    assertTrue(error.getMessage().contains("co2PerEvent"), error.getMessage());
    assertEquals(0, DtpsManager.getMonitoringMachineList().size());
    assertEquals(0, DtpsManager.getGlobalStatsList().size());
  }

  @Test
  void aClientLoadsAllMachinesThroughTheAbstractClassAndReadsSubclassAttributes() {
    startBackend();
    List<MonitoringMachine> onBackend = inRegistrationOrder();

    getClients(0).activate();
    List<MonitoringMachine> onClient = inRegistrationOrder();

    assertEquals(6, onClient.size());
    for (int i = 0; i < 6; i++) {
      MonitoringMachine backend = onBackend.get(i);
      MonitoringMachine client = onClient.get(i);
      assertNotSame(backend, client);
      assertEquals(backend.getGemId(), client.getGemId());
      assertEquals(backend.getDisplayName(), client.getDisplayName());
      assertEquals(backend.getState(), client.getState());
      assertEquals(backend.getTemperature(), client.getTemperature());
      assertEquals(backend.getRpm(), client.getRpm());
    }
    var belt = assertInstanceOf(MonitoringConveyorBelt.class, onClient.get(0));
    assertFalse(belt.isForward());
    var oven = assertInstanceOf(MonitoringMultiProcessing.class, onClient.get(2));
    assertFalse(oven.isSensTurntablePosSaw());
    var gripper = assertInstanceOf(MonitoringVacuumGripper.class, onClient.get(5));
    assertEquals(0, (int) gripper.getForward());
    assertEquals(0.0, (double) gripper.getRotation());
  }
}
