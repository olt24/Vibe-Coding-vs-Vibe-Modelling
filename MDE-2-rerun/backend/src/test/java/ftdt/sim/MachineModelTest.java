package ftdt.sim;

import ftdt.ingest.MachineCatalog;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;

/** The model data against SRS Tables 4.1 and 4.2. */
class MachineModelTest {

  private static MachineModel model(String machine) {
    return MachineModel.MACHINES.stream().filter(m -> m.machine().equals(machine)).findFirst().orElseThrow();
  }

  private static String states(String machine) {
    return model(machine).states().stream()
        .map(s -> s.isActivity() ? s.name() + " " + s.seconds() : s.name())
        .collect(Collectors.joining(", "));
  }

  @Test
  void listsTheMachinesInProcessOrder() {
    assertEquals(MachineCatalog.machineNames(),
        MachineModel.MACHINES.stream().map(MachineModel::machine).collect(Collectors.toList()));
  }

  @Test
  void hasTheStatesAndDurationsOfTable42() {
    assertEquals("WaitingIncoming, Running 5.28, WaitingOutgoingRed, WaitingOutgoingBlue, WaitingOutgoingWhite",
        states("SortingLine01"));
    assertEquals("P1, P1toP2 12.0, P2, P2toP3 16.0, P3, P3toP4 2.0, P4, P4toP2 3.0", states("VacuumGripper02"));
    assertEquals("WaitingIncoming, WaitingGripper, Running 3.68, WaitingOutgoing", states("ConveyorBelt01"));
    assertEquals("Idle, IdleToConveyor 7.0, Conveyor, ConveyorToMultiIncoming 5.0, MultiIncoming, "
            + "MultiIncomingToIdle2 5.0, Idle2, Idle2ToIdle3 3.0, Idle3, Idle3ToMultiOutgoing 15.0, MultiOutgoing, "
            + "MultiOutgoingToHighbay 6.0, Highbay, HighbayToIdle3 3.0, Idle3ToConveyor 2.0",
        states("VacuumGripper01"));
    assertEquals("WaitingIncoming, WaitingGripper, Running 33.0, WaitingOutgoing", states("MultiProcessing01"));
    assertEquals("NotReadyToReceive, GettingReadyToReceive 32.0, WaitingForGripperToLoad, StoringPacket 32.0",
        states("HighBay01"));
  }

  @Test
  void startsInTheInitialStates() {
    assertEquals(
        List.of("WaitingIncoming", "P1", "WaitingIncoming", "Idle", "WaitingIncoming", "NotReadyToReceive"),
        MachineModel.MACHINES.stream().map(m -> m.initial().name()).collect(Collectors.toList()));
  }

  @Test
  void triesTheExitsOfIdle3InTheListedOrder() {
    List<MachineModel.When> exits = model("VacuumGripper01").state("Idle3").whens();

    assertEquals(List.of("Idle3ToMultiOutgoing", "Idle3ToConveyor", "IdleToConveyor"),
        exits.stream().map(MachineModel.When::target).collect(Collectors.toList()));
    Map<String, String> line = Map.of("MultiProcessing01", "WaitingIncoming", "ConveyorBelt01", "Running",
        "HighBay01", "NotReadyToReceive");
    assertEquals(List.of(false, false, true), exits.stream()
        .map(exit -> exit.condition().test((machine, state) -> state.equals(line.get(machine))))
        .collect(Collectors.toList()));
  }

  @Test
  void everyTargetIsAStateOfItsMachine() {
    for (MachineModel model : MachineModel.MACHINES) {
      for (MachineModel.State state : model.states()) {
        for (String target : new String[] {state.onReceive(), state.onEject(), state.next()}) {
          if (target != null) {
            model.state(target);
          }
        }
        state.whens().forEach(exit -> model.state(exit.target()));
      }
    }
    for (MachineModel.Edge edge : MachineModel.EDGES) {
      edge.fromStates().forEach(state -> model(edge.from()).state(state));
      model(edge.to()).state(edge.toState());
    }
  }

  @Test
  void hasTheEdgesOfTable41() {
    assertEquals(List.of(
            "E1 SortingLine01 > VacuumGripper02 P2",
            "E2 VacuumGripper02 > ConveyorBelt01 WaitingIncoming",
            "E3 ConveyorBelt01 > VacuumGripper01 Conveyor",
            "E4 VacuumGripper01 > MultiProcessing01 WaitingIncoming",
            "E5 MultiProcessing01 > VacuumGripper01 MultiOutgoing",
            "E6 VacuumGripper01 > HighBay01 WaitingForGripperToLoad"),
        MachineModel.EDGES.stream()
            .map(e -> e.name() + " " + e.from() + " > " + e.to() + " " + e.toState())
            .collect(Collectors.toList()));
  }
}
