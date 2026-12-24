/* (c) https://github.com/MontiCore/monticore */

package gui;

import dtps.DtpsManager;
import dtps.MachineState;
import dtps.MonitoringMachine;
import dtps.machines.MachineConfiguration;
import dtps.machines.MachineRegistry;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.monitoring.FlowNode;
import gui.monitoring.MachineFlow;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MachineFlowTest extends DtpsMockTestSetup {

  MachineFlowTest() {
    super(ClientSetup.of(1));
  }

  private static void register() {
    MachineRegistry.register(MachineConfiguration.load("classpath:machines.json"), new Random(7));
  }

  private static FlowNode place(List<MonitoringMachine> machines, int linePosition) {
    FlowNode node = new FlowNode();
    node.setMachines(machines);
    node.setLinePosition(linePosition);
    node.init();
    return node;
  }

  private static List<MonitoringMachine> clientMachines() {
    List<MonitoringMachine> machines = new ArrayList<>();
    for (MonitoringMachine machine : DtpsManager.getMonitoringMachineList()) {
      machines.add(machine);
    }
    return machines;
  }

  @Test
  void everyPlaceOfTheFlowHoldsItsMachine() {
    getBackend().activate();
    register();
    getClients(0).activate();
    MachineFlow flow = new MachineFlow();
    flow.init();

    List<Integer> positions = List.of(flow.getSortingPlaceLinePosition(), flow.getGripperOnePlaceLinePosition(),
        flow.getBeltPlaceLinePosition(), flow.getGripperTwoPlaceLinePosition(),
        flow.getProcessingPlaceLinePosition(), flow.getHighBayPlaceLinePosition());
    List<String> names = new ArrayList<>();
    for (int position : positions) {
      FlowNode node = place(clientMachines(), position);
      assertTrue(node.hasMachine(node.getMachines(), position));
      names.add(node.getNodeEntryMachine().getDisplayName());
    }
    assertEquals(List.of("SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1", "VacuumGripper #2",
        "MultiProcessingwithOven #1", "HighBay #1"), names);
  }

  @Test
  void theConnectorsPointAlongTheLine() {
    getBackend().activate();
    register();
    getClients(0).activate();
    MachineFlow flow = new MachineFlow();
    flow.init();

    assertEquals("arrow_forward", flow.getArrowSortingToGripperOneName());
    assertEquals("arrow_forward", flow.getArrowGripperOneToBeltName());
    assertEquals("arrow_forward", flow.getArrowBeltToGripperTwoName());
    assertEquals("arrow_downward", flow.getArrowGripperTwoToProcessingName());
    assertEquals("arrow_upward", flow.getArrowProcessingToGripperTwoName());
    assertEquals("arrow_forward", flow.getArrowGripperTwoToHighBayName());
  }

  @Test
  void aMissingLineMachineLeavesOnlyItsPlaceUnconfigured() {
    getBackend().activate();
    register();
    getClients(0).activate();
    List<MonitoringMachine> without = clientMachines();
    without.removeIf(machine -> machine.getLineIndex() == 3);

    FlowNode missing = place(without, 3);
    assertFalse(missing.hasMachine(without, 3));
    assertEquals("not configured", missing.getMissingMachineValue());
    FlowNode other = place(without, 5);
    assertEquals("HighBay #1", other.getNodeEntryMachine().getDisplayName());
  }

  @Test
  void aPlaceFollowsTheStateOfItsMachine() {
    getBackend().activate();
    register();
    getClients(0).activate();
    FlowNode belt = place(clientMachines(), 2);
    assertEquals(MachineState.STOPPED, belt.getNodeEntryMachine().getState());

    getBackend().activate();
    MachineRegistry.byScheduleKey("conveyorBelt").orElseThrow().setState(MachineState.ERROR);

    getClients(0).activate();
    assertEquals(MachineState.ERROR, belt.getNodeEntryMachine().getState());
  }
}
