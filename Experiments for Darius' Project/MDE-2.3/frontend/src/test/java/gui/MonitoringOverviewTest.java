package gui;

import dtps.DtpsManager;
import dtps.GlobalStatsInitializer;
import dtps.MachineState;
import dtps.MonitoringConveyorBelt;
import dtps.MonitoringHighBay;
import dtps.MonitoringMachine;
import dtps.MonitoringMultiProcessing;
import dtps.MonitoringSortingLine;
import dtps.MonitoringVacuumGripper;
import dtps.machines.MachineConfig;
import dtps.machines.MachineRegistry;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.common.MachineDetails;
import gui.logic.MachineFormat;
import gui.monitoring.MonitoringOverview;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MonitoringOverviewTest extends DtpsMockTestSetup {

  private static final List<String> LINE_ORDER = List.of("SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1",
      "VacuumGripper #2", "MultiProcessingwithOven #1", "HighBay #1");

  MonitoringOverviewTest() {
    super(ClientSetup.of(1));
  }

  private MonitoringOverview openOverview() {
    getBackend().activate();
    GlobalStatsInitializer.createIfAbsent();
    MachineRegistry.registerIfAbsent(MachineConfig.load("classpath:machines.json"), new Random(1));
    getClients(0).activate();
    MonitoringOverview page = new MonitoringOverview();
    page.init();
    return page;
  }

  private static List<MonitoringMachine> entries(MonitoringOverview page) {
    return page.getMachinesInLineOrder(page.getMachines());
  }

  private static List<String> rows(MonitoringMachine machine) {
    MachineDetails details = new MachineDetails();
    List<String> rows = new ArrayList<>();
    for (String label : details.getDetailLabels(machine)) {
      rows.add(label + ": " + details.getDetailValue(machine, label));
    }
    return rows;
  }

  @Test
  void listsTheMachinesInLineOrderWithNameAndState() {
    MonitoringOverview page = openOverview();

    assertEquals(LINE_ORDER, entries(page).stream().map(page::getName).toList());
    assertTrue(entries(page).stream().allMatch(m -> page.getStateName(m).equals("STOPPED")));
  }

  @Test
  void switchesBetweenCardsAndList() {
    MonitoringOverview page = openOverview();
    assertEquals("Show as list", page.getToggleLabel(page.isListView()));

    page.toggleView().accept(null);
    assertTrue(page.isListShown(page.isListView()));
    assertEquals("Show as cards", page.getToggleLabel(page.isListView()));

    page.toggleView().accept(null);
    assertEquals("Show as list", page.getToggleLabel(page.isListView()));
  }

  @Test
  void selectingAnEntryOpensItsDetails() {
    MonitoringOverview page = openOverview();
    assertTrue(page.getSelectedMachines(page.getMachines(), page.getSelectedId()).isEmpty());

    page.openDetails(entries(page).get(3)).accept(null);

    assertTrue(page.isDetailsOpen());
    List<MonitoringMachine> selected = page.getSelectedMachines(page.getMachines(), page.getSelectedId());
    assertEquals(List.of("VacuumGripper #2"), selected.stream().map(page::getName).toList());
  }

  @Test
  void aChangeOfTheBackendArrivesAtTheOpenPage() {
    MonitoringOverview page = openOverview();

    getBackend().activate();
    MachineRegistry.inLineOrder().get(2).setState(MachineState.ERROR);
    getClients(0).activate();

    assertEquals("ERROR", page.getStateName(entries(page).get(2)));
  }

  @Test
  void showsTheCommonValuesInReadableForm() {
    MonitoringMachine belt = entries(openOverview()).get(2);
    belt.setTemperature(50.5);
    belt.setRpm(123);

    assertEquals(List.of("Display name: ConveyorBelt #1", "Temperature: 50.50 °C", "RPM: 123",
        "Last maintenance: Never", "Maintenance due: Unknown", "Conveyor direction: backward",
        "Conveyor running: no"), rows(belt));
  }

  @Test
  void readsGripperAxesAndMeasures() {
    MonitoringVacuumGripper gripper = (MonitoringVacuumGripper) entries(openOverview()).get(1);
    assertEquals(List.of("Vertical axis: none", "Rotation axis: none", "Arm axis: none", "Compressor: no",
        "Valve: no", "Rotation: 0.00°", "Height: 0 mm", "Forward: 0 mm"), rows(gripper).subList(5, 13));

    gripper.setActVerticalDown(true);
    gripper.setActRotLeft(true);
    gripper.setActArmIn(true);
    assertEquals(List.of("Vertical axis: down", "Rotation axis: left", "Arm axis: in"),
        rows(gripper).subList(5, 8));

    // with both signals of an axis the first named wins
    gripper.setActVerticalUp(true);
    gripper.setActRotRight(true);
    gripper.setActArmOut(true);
    gripper.setCompressorOn(true);
    gripper.setValve(true);
    gripper.setRotation(2690 / 61.2 * 360 % 360);
    gripper.setHeight(54);
    gripper.setForward(124);
    assertEquals(List.of("Vertical axis: up", "Rotation axis: right", "Arm axis: out", "Compressor: yes",
        "Valve: yes", "Rotation: " + MachineFormat.twoDecimals(gripper.getRotation()) + "°", "Height: 54 mm",
        "Forward: 124 mm"), rows(gripper).subList(5, 13));
  }

  @Test
  void formatsNumbersWithTwoDecimals() {
    assertEquals("124.71", MachineFormat.twoDecimals(124.70588235));
    assertEquals("296.47", MachineFormat.twoDecimals(296.4705882));
    assertEquals("0.00", MachineFormat.twoDecimals(0));
    assertEquals("0.05", MachineFormat.twoDecimals(0.05));
    assertEquals("43.10", MachineFormat.twoDecimals(43.1));
    assertEquals("-1.50", MachineFormat.twoDecimals(-1.5));
  }

  @Test
  void readsBeltSortingLineOvenAndHighBay() {
    List<MonitoringMachine> machines = entries(openOverview());
    MonitoringConveyorBelt belt = (MonitoringConveyorBelt) machines.get(2);
    belt.setForward(true);
    belt.setConveyorRunning(true);
    assertEquals(List.of("Conveyor direction: forward", "Conveyor running: yes"), rows(belt).subList(5, 7));

    MonitoringSortingLine sorting = (MonitoringSortingLine) machines.get(0);
    sorting.setCompressorRunning(true);
    assertEquals(List.of("Conveyor running: no", "Compressor running: yes", "Red ejector: no"),
        rows(sorting).subList(5, 8));

    MonitoringMultiProcessing oven = (MonitoringMultiProcessing) machines.get(4);
    oven.setConveyorForward(true);
    oven.setSensOven(true);
    assertEquals(List.of("Conveyor running: no", "Oven inward: no", "Oven sensor: yes", "Oven light: no",
        "Gripper to oven: no", "Turntable at vacuum position: no", "Rotating clockwise: no",
        "Turntable at saw position: no", "Saw: no", "Conveyor forward: yes", "Compressor: no"),
        rows(oven).subList(5, 16));

    MonitoringHighBay bay = (MonitoringHighBay) machines.get(5);
    bay.setActUp(true);
    bay.setActCantileverBackward(true);
    assertEquals(List.of("Moving down: no", "Moving up: yes", "Cantilever forward: no", "Cantilever backward: yes"),
        rows(bay).subList(5, 9));
    assertEquals(6, DtpsManager.getMonitoringMachineList().size());
  }
}
