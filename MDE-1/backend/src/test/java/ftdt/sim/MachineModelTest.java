package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The tables of the model against SRS Table 4.2 and Table 4.1. */
class MachineModelTest {

  private static MachineModel.StateDef state(String machine, String name) {
    MachineModel.Machine m = MachineModel.machine(MachineModel.machineNames().indexOf(machine));
    return m.getStates().get(m.indexOf(name));
  }

  private static String nameOf(String machine, int stateIndex) {
    int index = MachineModel.machineNames().indexOf(machine);
    return stateIndex < 0 ? null : MachineModel.machine(index).getStates().get(stateIndex).getName();
  }

  @Test
  void machinesAreInProcessOrderWithTheirInitialStates() {
    assertEquals(Arrays.asList("SortingLine01", "VacuumGripper02", "ConveyorBelt01",
        "VacuumGripper01", "MultiProcessing01", "HighBay01"), MachineModel.machineNames());
    String[] initial = {"WaitingIncoming", "P1", "WaitingIncoming", "Idle", "WaitingIncoming",
        "NotReadyToReceive"};
    for (int i = 0; i < initial.length; i++) {
      MachineModel.Machine machine = MachineModel.machine(i);
      assertEquals(initial[i], machine.getStates().get(machine.getInitialState()).getName());
    }
  }

  @Test
  void stateCountsAndDurationsMatchTable42() {
    int[] counts = {5, 8, 4, 15, 4, 4};
    for (int i = 0; i < counts.length; i++) {
      assertEquals(counts[i], MachineModel.machine(i).getStates().size(),
          MachineModel.machineNames().get(i));
    }
    Object[][] durations = {
        {"SortingLine01", "Running", 5.28}, {"VacuumGripper02", "P1toP2", 12.0},
        {"VacuumGripper02", "P2toP3", 16.0}, {"VacuumGripper02", "P3toP4", 2.0},
        {"VacuumGripper02", "P4toP2", 3.0}, {"ConveyorBelt01", "Running", 3.68},
        {"VacuumGripper01", "IdleToConveyor", 7.0},
        {"VacuumGripper01", "ConveyorToMultiIncoming", 5.0},
        {"VacuumGripper01", "MultiIncomingToIdle2", 5.0},
        {"VacuumGripper01", "Idle2ToIdle3", 3.0},
        {"VacuumGripper01", "Idle3ToMultiOutgoing", 15.0},
        {"VacuumGripper01", "MultiOutgoingToHighbay", 6.0},
        {"VacuumGripper01", "HighbayToIdle3", 3.0}, {"VacuumGripper01", "Idle3ToConveyor", 2.0},
        {"MultiProcessing01", "Running", 33.0}, {"HighBay01", "GettingReadyToReceive", 32.0},
        {"HighBay01", "StoringPacket", 32.0}};
    for (Object[] row : durations) {
      MachineModel.StateDef def = state((String) row[0], (String) row[1]);
      assertEquals((double) row[2], def.getDurationSeconds(), 1e-9, row[0] + " " + row[1]);
      assertTrue(def.isActivity());
    }
  }

  @Test
  void waitStatesHaveNoDuration() {
    String[][] waits = {
        {"SortingLine01", "WaitingIncoming"}, {"SortingLine01", "WaitingOutgoingRed"},
        {"SortingLine01", "WaitingOutgoingBlue"}, {"SortingLine01", "WaitingOutgoingWhite"},
        {"VacuumGripper02", "P1"}, {"VacuumGripper02", "P2"}, {"VacuumGripper02", "P3"},
        {"VacuumGripper02", "P4"}, {"ConveyorBelt01", "WaitingIncoming"},
        {"ConveyorBelt01", "WaitingGripper"}, {"ConveyorBelt01", "WaitingOutgoing"},
        {"VacuumGripper01", "Idle"}, {"VacuumGripper01", "Conveyor"},
        {"VacuumGripper01", "MultiIncoming"}, {"VacuumGripper01", "Idle2"},
        {"VacuumGripper01", "Idle3"}, {"VacuumGripper01", "MultiOutgoing"},
        {"VacuumGripper01", "Highbay"}, {"MultiProcessing01", "WaitingIncoming"},
        {"MultiProcessing01", "WaitingGripper"}, {"MultiProcessing01", "WaitingOutgoing"},
        {"HighBay01", "NotReadyToReceive"}, {"HighBay01", "WaitingForGripperToLoad"}};
    for (String[] wait : waits) {
      assertFalse(state(wait[0], wait[1]).isActivity(), wait[0] + " " + wait[1]);
    }
  }

  @Test
  void receiveEjectAndTimedExitsMatchTable42() {
    assertEquals("Running", nameOf("SortingLine01",
        state("SortingLine01", "WaitingIncoming").getOnReceive()));
    assertEquals("Running", nameOf("SortingLine01",
        state("SortingLine01", "WaitingOutgoingBlue").getOnReceive()));
    assertEquals(-1, state("SortingLine01", "WaitingOutgoingBlue").getOnEject()); // stays
    MachineModel.StateDef running = state("SortingLine01", "Running");
    assertEquals("WaitingOutgoingRed", nameOf("SortingLine01",
        running.getColourNext(PackageColour.RED)));
    assertEquals("WaitingOutgoingBlue", nameOf("SortingLine01",
        running.getColourNext(PackageColour.BLUE)));
    assertEquals("WaitingOutgoingWhite", nameOf("SortingLine01",
        running.getColourNext(PackageColour.WHITE)));

    assertEquals("P2toP3", nameOf("VacuumGripper02", state("VacuumGripper02", "P2").getOnReceive()));
    assertEquals("P3toP4", nameOf("VacuumGripper02", state("VacuumGripper02", "P3").getOnEject()));
    assertEquals("P2", nameOf("VacuumGripper02", state("VacuumGripper02", "P4toP2").getNext()));
    assertEquals("WaitingGripper", nameOf("ConveyorBelt01",
        state("ConveyorBelt01", "WaitingIncoming").getOnReceive()));
    assertEquals("WaitingIncoming", nameOf("ConveyorBelt01",
        state("ConveyorBelt01", "WaitingOutgoing").getOnEject()));
    assertEquals("ConveyorToMultiIncoming", nameOf("VacuumGripper01",
        state("VacuumGripper01", "Conveyor").getOnReceive()));
    assertEquals("MultiIncomingToIdle2", nameOf("VacuumGripper01",
        state("VacuumGripper01", "MultiIncoming").getOnEject()));
    assertEquals("MultiOutgoingToHighbay", nameOf("VacuumGripper01",
        state("VacuumGripper01", "MultiOutgoing").getOnReceive()));
    assertEquals("HighbayToIdle3", nameOf("VacuumGripper01",
        state("VacuumGripper01", "Highbay").getOnEject()));
    assertEquals("Idle3", nameOf("VacuumGripper01",
        state("VacuumGripper01", "HighbayToIdle3").getNext()));
    assertEquals("Conveyor", nameOf("VacuumGripper01",
        state("VacuumGripper01", "Idle3ToConveyor").getNext()));
    assertEquals("StoringPacket", nameOf("HighBay01",
        state("HighBay01", "WaitingForGripperToLoad").getOnReceive()));
    MachineModel.StateDef storing = state("HighBay01", "StoringPacket");
    assertTrue(storing.isCompletesPackage());
    assertEquals("NotReadyToReceive", nameOf("HighBay01", storing.getNext()));
    assertFalse(state("HighBay01", "GettingReadyToReceive").isCompletesPackage());
  }

  @Test
  void idle3TriesItsThreeExitsInTheOrderAbc() {
    List<MachineModel.WhenExit> exits = state("VacuumGripper01", "Idle3").getWhenExits();
    assertEquals(3, exits.size());
    assertEquals("Idle3ToMultiOutgoing", nameOf("VacuumGripper01", exits.get(0).getTarget()));
    assertEquals("Idle3ToConveyor", nameOf("VacuumGripper01", exits.get(1).getTarget()));
    assertEquals("IdleToConveyor", nameOf("VacuumGripper01", exits.get(2).getTarget()));
    assertEquals(2, exits.get(0).getConditions().size());
  }

  @Test
  void whenConditionsReferenceTheMachinesOfTheTable() {
    // VacuumGripper02 P1: ConveyorBelt01 in WaitingIncoming and SortingLine01 in a WaitingOutgoing
    MachineModel.WhenExit exit = state("VacuumGripper02", "P1").getWhenExits().get(0);
    assertEquals(2, exit.getConditions().size());
    int[] states = new int[6];
    states[0] = MachineModel.machine(0).indexOf("WaitingOutgoingWhite");
    states[2] = MachineModel.machine(2).indexOf("WaitingIncoming");
    assertTrue(exit.holds(states));
    states[0] = MachineModel.machine(0).indexOf("Running");
    assertFalse(exit.holds(states));
    states[0] = MachineModel.machine(0).indexOf("WaitingOutgoingRed");
    states[2] = MachineModel.machine(2).indexOf("Running");
    assertFalse(exit.holds(states));
    assertEquals(1, state("ConveyorBelt01", "WaitingGripper").getWhenExits().size());
    assertEquals(1, state("MultiProcessing01", "WaitingGripper").getWhenExits().size());
    assertEquals(2, state("HighBay01", "NotReadyToReceive").getWhenExits().get(0)
        .getConditions().size());
  }

  @Test
  void theSixEdgesMatchTable41() {
    List<MachineModel.Edge> edges = MachineModel.edges();
    assertEquals(6, edges.size());
    String[] ids = {"E1", "E2", "E3", "E4", "E5", "E6"};
    int[][] ends = {{0, 1}, {1, 2}, {2, 3}, {3, 4}, {4, 3}, {3, 5}};
    String[] toStates = {"P2", "WaitingIncoming", "Conveyor", "WaitingIncoming",
        "MultiOutgoing", "WaitingForGripperToLoad"};
    for (int i = 0; i < 6; i++) {
      assertEquals(ids[i], edges.get(i).getId());
      assertEquals(ends[i][0], edges.get(i).getFrom(), ids[i]);
      assertEquals(ends[i][1], edges.get(i).getTo(), ids[i]);
      assertEquals(toStates[i], nameOf(MachineModel.machineNames().get(ends[i][1]),
          edges.get(i).getToState()), ids[i]);
    }
    MachineModel.Machine sorting = MachineModel.machine(0);
    for (String source : new String[] {"WaitingOutgoingRed", "WaitingOutgoingBlue",
        "WaitingOutgoingWhite"}) {
      assertTrue(edges.get(0).sourceStateMatches(sorting.indexOf(source)), source);
    }
    assertFalse(edges.get(0).sourceStateMatches(sorting.indexOf("Running")));
    assertFalse(edges.get(0).sourceStateMatches(sorting.indexOf("WaitingIncoming")));
    MachineModel.Machine gripper1 = MachineModel.machine(3);
    assertTrue(edges.get(3).sourceStateMatches(gripper1.indexOf("MultiIncoming")));
    assertTrue(edges.get(5).sourceStateMatches(gripper1.indexOf("Highbay")));
    assertFalse(edges.get(5).sourceStateMatches(gripper1.indexOf("MultiIncoming")));
  }

  @Test
  void aStateNameThatDoesNotExistIsRejected() {
    assertThrows(IllegalArgumentException.class, () -> MachineModel.machine(0).indexOf("Nope"));
  }
}
