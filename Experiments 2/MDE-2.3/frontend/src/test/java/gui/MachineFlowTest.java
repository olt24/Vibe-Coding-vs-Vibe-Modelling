package gui;

import dtps.GlobalStatsInitializer;
import dtps.MachineState;
import dtps.MonitoringMachine;
import dtps.machines.MachineConfig;
import dtps.machines.MachineRegistry;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.logic.FlowLayout;
import gui.monitoring.FlowNode;
import gui.monitoring.MachineFlow;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MachineFlowTest extends DtpsMockTestSetup {

  MachineFlowTest() {
    super(ClientSetup.of(1));
  }

  private MachineFlow openFlow() {
    getBackend().activate();
    GlobalStatsInitializer.createIfAbsent();
    MachineRegistry.registerIfAbsent(MachineConfig.load("classpath:machines.json"), new Random(1));
    getClients(0).activate();
    MachineFlow page = new MachineFlow();
    page.init();
    return page;
  }

  /** The six positions in the order a workpiece first reaches them. */
  private static List<List<MonitoringMachine>> positions(MachineFlow page, List<MonitoringMachine> machines) {
    return List.of(page.getSortingLine(machines), page.getFirstGripper(machines), page.getConveyorBelt(machines),
        page.getSecondGripper(machines), page.getMultiProcessing(machines), page.getHighBay(machines));
  }

  private static List<String> names(MachineFlow page, List<MonitoringMachine> machines) {
    return positions(page, machines).stream()
        .map(position -> String.join(",", position.stream().map(page::getName).toList()))
        .toList();
  }

  private static List<String> colours(FlowNode node, String state) {
    List<String> colours = new ArrayList<>();
    if (node.isStopped(state)) {
      colours.add("STOPPED");
    }
    if (node.isRunning(state)) {
      colours.add("RUNNING");
    }
    if (node.isUninitializedIdle(state)) {
      colours.add("UNINITIALIZED_IDLE");
    }
    if (node.isInitializedIdle(state)) {
      colours.add("INITIALIZED_IDLE");
    }
    if (node.isUninitializedActive(state)) {
      colours.add("UNINITIALIZED_ACTIVE");
    }
    if (node.isInitializedActive(state)) {
      colours.add("INITIALIZED_ACTIVE");
    }
    if (node.isError(state)) {
      colours.add("ERROR");
    }
    return colours;
  }

  @Test
  void placesEveryMachineOfTheLineOnItsPosition() {
    MachineFlow page = openFlow();

    assertEquals(List.of("SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1", "VacuumGripper #2",
        "MultiProcessingwithOven #1", "HighBay #1"), names(page, page.getMachines()));
  }

  @Test
  void aMissingMachineLeavesItsPositionEmptyAndShiftsNoOther() {
    MachineFlow page = openFlow();
    List<MonitoringMachine> withoutFirstGripper = page.getMachines().stream()
        .filter(m -> !FlowLayout.machineId(m.getMqttTopic()).equals(FlowLayout.FIRST_GRIPPER))
        .toList();

    assertEquals(List.of("SortingLine #1", "", "ConveyorBelt #1", "VacuumGripper #2",
        "MultiProcessingwithOven #1", "HighBay #1"), names(page, withoutFirstGripper));
    assertTrue(FlowLayout.withMachineId(null, FlowLayout.HIGH_BAY).isEmpty());
  }

  @Test
  void everyStateHasExactlyItsOwnColour() {
    openFlow();
    FlowNode node = new FlowNode();

    for (MachineState state : MachineState.values()) {
      assertEquals(List.of(state.name()), colours(node, state.name()));
    }
  }

  @Test
  void aChangeOfTheBackendArrivesAtTheOpenPage() {
    MachineFlow page = openFlow();

    getBackend().activate();
    MachineRegistry.inLineOrder().get(3).setState(MachineState.ERROR);
    getClients(0).activate();

    assertEquals("ERROR", page.getStateName(page.getSecondGripper(page.getMachines()).get(0)));
  }

  @Test
  void selectingANodeOpensTheDetailsOfThatMachine() {
    MachineFlow page = openFlow();
    assertTrue(page.getSelectedMachines(page.getMachines(), page.getSelectedId()).isEmpty());

    for (List<MonitoringMachine> position : positions(page, page.getMachines())) {
      page.openDetails(position.get(0)).accept(null);

      assertTrue(page.isDetailsOpen());
      assertEquals(position, page.getSelectedMachines(page.getMachines(), page.getSelectedId()));
    }
  }
}
