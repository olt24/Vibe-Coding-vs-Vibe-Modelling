/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.DtpsManager;
import dtps.MachineConfig;
import dtps.MachineRegistry;
import dtps.MonitoringMachine;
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

/** The preview's machines and the machine of a details dialog. */
class MachineChoiceTest extends DtpsMockTestSetup {

  MachineChoiceTest() {
    super(ClientSetup.of(0));
  }

  private static List<MonitoringMachine> registered() {
    MachineRegistry.register(MachineConfig.load("classpath:machines.json"), new Random(1));
    return new ArrayList<>(DtpsManager.getMonitoringMachineList());
  }

  private static List<String> names(List<MonitoringMachine> machines) {
    return machines.stream().map(MonitoringMachine::getDisplayName).toList();
  }

  @Test
  void theFirstInRegistrationOrderFollowTheConfigurationNotTheLine() {
    // the list arrives grouped by type, as in the browser
    List<MonitoringMachine> loaded = registered();
    List<MonitoringMachine> before = new ArrayList<>(loaded);

    assertEquals(List.of("ConveyorBelt #1", "HighBay #1", "MultiProcessingwithOven #1"),
        names(MachineOrder.firstRegistered(loaded, UiConstants.PREVIEW_COUNT)));
    assertEquals(before, loaded, "the given list is left alone");
  }

  @Test
  void showsAllMachinesIfThereAreFewerThanAsked() {
    List<MonitoringMachine> two = registered().subList(0, 2);

    assertEquals(2, MachineOrder.firstRegistered(two, 3).size());
    assertEquals(List.of(), MachineOrder.firstRegistered(new ArrayList<>(), 3));
    assertEquals(List.of(), MachineOrder.firstRegistered(null, 3));
  }

  @Test
  void findsEachOfTheSixMachinesByItsMachineId() {
    List<MonitoringMachine> machines = registered();
    List<String> found = new ArrayList<>();
    for (int position = 0; position < 6; position++) {
      List<MonitoringMachine> one = MachineOrder.withMachineId(machines, MachineOrder.lineId(position));
      assertEquals(1, one.size(), MachineOrder.lineId(position));
      found.add(one.get(0).getDisplayName());
    }

    assertEquals(List.of("SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1", "VacuumGripper #2",
        "MultiProcessingwithOven #1", "HighBay #1"), found);
  }

  @Test
  void aMissingMachineIsNoneAndAFurtherOneTakesNoPlaceOfTheSix(@TempDir Path directory) throws IOException {
    // no ConveyorBelt01, a second belt instead
    Path configuration = Files.writeString(directory.resolve("m.json"),
        "{\"baseTopic\":\"PLC/Island 1/\",\"machineTypes\":[{\"type\":\"ConveyorBelt\",\"co2PerEvent\":1,"
            + "\"electricityKwhPerEvent\":1,\"instances\":[\"X/ConveyorBelt11\"]},{\"type\":\"HighBay\","
            + "\"co2PerEvent\":1,\"electricityKwhPerEvent\":1,\"instances\":[\"X/HighBay01\"]}]}");
    MachineRegistry.register(MachineConfig.load(configuration.toString()), new Random(1));
    List<MonitoringMachine> machines = new ArrayList<>(DtpsManager.getMonitoringMachineList());

    assertEquals(List.of(), MachineOrder.withMachineId(machines, "ConveyorBelt01"), "not ConveyorBelt11");
    assertEquals(List.of("HighBay #1"), names(MachineOrder.withMachineId(machines, "HighBay01")));
    assertEquals(List.of(), MachineOrder.withMachineId(null, "HighBay01"));
    assertEquals(List.of(), MachineOrder.withMachineId(new ArrayList<>(), "HighBay01"));
  }

  @Test
  void findsTheMachineOfATopicAsNoneOrOne() {
    List<MonitoringMachine> machines = registered();

    assertEquals(List.of(machines.get(3)), MachineOrder.withTopic(machines, machines.get(3).getMqttTopic()));
    assertEquals(List.of(), MachineOrder.withTopic(machines, ""));
    assertEquals(List.of(), MachineOrder.withTopic(machines, null));
    assertEquals(List.of(), MachineOrder.withTopic(null, "any"));
  }
}
