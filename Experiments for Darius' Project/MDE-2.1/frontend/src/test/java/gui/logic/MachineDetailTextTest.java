/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.DtpsManager;
import dtps.MachineConfig;
import dtps.MachineRegistry;
import dtps.MonitoringConveyorBelt;
import dtps.MonitoringHighBay;
import dtps.MonitoringMachine;
import dtps.MonitoringMultiProcessing;
import dtps.MonitoringSortingLine;
import dtps.MonitoringVacuumGripper;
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

/** Every readable-form rule on real machines, and the line order of the browser. */
class MachineDetailTextTest extends DtpsMockTestSetup {

  MachineDetailTextTest() {
    super(ClientSetup.of(0));
  }

  private static void register(String location) {
    MachineRegistry.register(MachineConfig.load(location), new Random(1));
  }

  private static <M extends MonitoringMachine> M first(Class<M> type) {
    for (MonitoringMachine machine : DtpsManager.getMonitoringMachineList()) {
      if (type.isInstance(machine)) {
        return type.cast(machine);
      }
    }
    throw new AssertionError("no " + type.getSimpleName());
  }

  /** "Label=value" for the values of the machine's type, after the four common ones. */
  private static List<String> typeValues(MonitoringMachine machine) {
    List<String> labels = MachineText.detailLabels(machine);
    List<String> result = new ArrayList<>();
    for (String label : labels.subList(4, labels.size())) {
      result.add(label + "=" + MachineText.detailValue(machine, label));
    }
    return result;
  }

  @Test
  void everyMachineShowsTheCommonValuesFirst() {
    register("classpath:machines.json");
    MonitoringHighBay bay = first(MonitoringHighBay.class);
    bay.setTemperature(47.5);
    bay.setRpm(104);

    List<String> labels = MachineText.detailLabels(bay);

    assertEquals(List.of("Temperature", "RPM", "Last maintenance", "Maintenance due"), labels.subList(0, 4));
    assertEquals(List.of("47.50 °C", "104", "Never", "Unknown"),
        labels.subList(0, 4).stream().map(l -> MachineText.detailValue(bay, l)).toList());
    bay.setLastMaintenance("2026-03-01");
    bay.setMaintenanceDue("2026-04-01");
    assertEquals("2026-03-01", MachineText.detailValue(bay, "Last maintenance"));
    assertEquals("2026-04-01", MachineText.detailValue(bay, "Maintenance due"));
  }

  @Test
  void aSortingLineShowsItsThreeBooleans() {
    register("classpath:machines.json");
    MonitoringSortingLine line = first(MonitoringSortingLine.class);
    line.setCompressorRunning(true);

    assertEquals(List.of("Conveyor running=no", "Compressor running=yes", "Red ejector=no"), typeValues(line));
    line.setConveyorRunning(true);
    line.setActRedEjector(true);
    assertEquals(List.of("Conveyor running=yes", "Compressor running=yes", "Red ejector=yes"), typeValues(line));
  }

  @Test
  void aVacuumGripperShowsOneValuePerAxisItsBooleansDegreesAndMillimetres() {
    register("classpath:machines.json");
    MonitoringVacuumGripper gripper = first(MonitoringVacuumGripper.class);

    assertEquals(List.of("Vertical axis=none", "Rotation axis=none", "Arm axis=none", "Compressor on=no",
        "Valve=no", "Rotation=0.00°", "Height=0 mm", "Forward=0 mm"), typeValues(gripper));

    gripper.setActVerticalDown(true);
    gripper.setActRotLeft(true);
    gripper.setActArmIn(true);
    gripper.setCompressorOn(true);
    gripper.setValve(true);
    gripper.setRotation(296.4705882352941);
    gripper.setHeight(54);
    gripper.setForward(124);
    assertEquals(List.of("Vertical axis=down", "Rotation axis=left", "Arm axis=in", "Compressor on=yes",
        "Valve=yes", "Rotation=296.47°", "Height=54 mm", "Forward=124 mm"), typeValues(gripper));

    // the second signals stay set: the first of each axis wins
    gripper.setActVerticalUp(true);
    gripper.setActRotRight(true);
    gripper.setActArmOut(true);
    assertEquals(List.of("Vertical axis=up", "Rotation axis=right", "Arm axis=out"),
        typeValues(gripper).subList(0, 3));
  }

  @Test
  void aConveyorBeltShowsItsDirectionAndWhetherItRuns() {
    register("classpath:machines.json");
    MonitoringConveyorBelt belt = first(MonitoringConveyorBelt.class);

    assertEquals(List.of("Direction=backward", "Conveyor running=no"), typeValues(belt));
    belt.setForward(true);
    belt.setConveyorRunning(true);
    assertEquals(List.of("Direction=forward", "Conveyor running=yes"), typeValues(belt));
  }

  @Test
  void aMultiProcessingStationShowsElevenBooleansAndConveyorForwardAsYesOrNo() {
    register("classpath:machines.json");
    MonitoringMultiProcessing station = first(MonitoringMultiProcessing.class);
    station.setSensOven(true);

    assertEquals(List.of("Conveyor running=no", "Oven inward=no", "Oven sensor=yes", "Oven light=no",
        "Gripper to oven=no", "Turntable at vacuum position=no", "Rotating clockwise=no",
        "Turntable at saw position=no", "Saw=no", "Conveyor forward=no", "Compressor=no"), typeValues(station));

    station.setConveyorRunning(true);
    station.setActOvenInward(true);
    station.setOvenLight(true);
    station.setActGripperToOven(true);
    station.setSensTurntablePosVacuum(true);
    station.setActRotClockwise(true);
    station.setSensTurntablePosSaw(true);
    station.setActSaw(true);
    station.setConveyorForward(true);
    station.setCompressor(true);
    assertEquals(11, typeValues(station).stream().filter(v -> v.endsWith("=yes")).count());
  }

  @Test
  void aHighBayShowsItsFourBooleans() {
    register("classpath:machines.json");
    MonitoringHighBay bay = first(MonitoringHighBay.class);
    bay.setActUp(true);

    assertEquals(List.of("Down=no", "Up=yes", "Cantilever forward=no", "Cantilever backward=no"),
        typeValues(bay));
    bay.setActDown(true);
    bay.setActCantileverForward(true);
    bay.setActCantileverBackward(true);
    assertEquals(4, typeValues(bay).stream().filter(v -> v.endsWith("=yes")).count());
  }

  private static List<String> ids(List<MonitoringMachine> machines) {
    return machines.stream().map(m -> MachineConfig.machineIdOf(m.getMqttTopic())).toList();
  }

  @Test
  void ordersByTheLineAndFurtherMachinesByRegistrationLikeTheBackend(@TempDir Path directory)
      throws IOException {
    List<String> entries = new ArrayList<>();
    for (String instance : List.of("HighBay:HighBay02", "HighBay:HighBay01", "VacuumGripper:VacuumGripper03",
        "SortingLine:SortingLine01", "ConveyorBelt:ConveyorBelt01", "VacuumGripper:VacuumGripper02",
        "MultiProcessingwithOven:MultiProcessing01", "VacuumGripper:VacuumGripper01")) {
      String[] part = instance.split(":");
      entries.add("{\"type\":\"" + part[0] + "\",\"co2PerEvent\":1,\"electricityKwhPerEvent\":1,"
          + "\"instances\":[\"X/" + part[1] + "\"]}");
    }
    register(Files.writeString(directory.resolve("m.json"),
        "{\"baseTopic\":\"PLC/Island 1/\",\"machineTypes\":[" + String.join(",", entries) + "]}").toString());
    List<MonitoringMachine> loaded = new ArrayList<>(DtpsManager.getMonitoringMachineList());
    List<MonitoringMachine> loadedBefore = new ArrayList<>(loaded);

    List<MonitoringMachine> sorted = MachineOrder.inLineOrder(loaded);

    assertEquals(List.of("SortingLine01", "VacuumGripper01", "ConveyorBelt01", "VacuumGripper02",
        "MultiProcessing01", "HighBay01", "HighBay02", "VacuumGripper03"), ids(sorted));
    assertEquals(ids(MachineRegistry.inLineOrder()), ids(sorted));
    assertEquals(loadedBefore, loaded, "the given list is left alone");
    assertEquals(true, MachineOrder.sameMachines(sorted, MachineOrder.inLineOrder(loaded)));
    assertEquals(false, MachineOrder.sameMachines(sorted, loaded));
    assertEquals(List.of(), MachineOrder.inLineOrder(null));
  }
}
