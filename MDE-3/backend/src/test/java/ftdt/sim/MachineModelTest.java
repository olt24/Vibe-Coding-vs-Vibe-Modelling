package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The state-machine tables against SRS Tables 4.1 and 4.2. */
class MachineModelTest {

  private static MachineModel model(String machine) {
    return MachineModel.of(SimConstants.MACHINES.indexOf(machine));
  }

  private static List<String> names(MachineModel m) {
    List<String> out = new ArrayList<>();
    for (MachineModel.State s : m.states()) {
      out.add(s.name());
    }
    return out;
  }

  @Test
  void sixModelsInProcessOrder() {
    assertEquals(6, MachineModel.all().size());
    for (int i = 0; i < 6; i++) {
      assertEquals(SimConstants.MACHINES.get(i), MachineModel.of(i).machineName());
    }
  }

  @Test
  void stateCountsAndInitialStates() {
    int[] counts = {5, 8, 4, 15, 4, 4};
    String[] initial = {"WaitingIncoming", "P1", "WaitingIncoming", "Idle", "WaitingIncoming",
        "NotReadyToReceive"};
    for (int i = 0; i < 6; i++) {
      assertEquals(counts[i], MachineModel.of(i).states().size(), SimConstants.MACHINES.get(i));
      assertEquals(initial[i], MachineModel.of(i).initialState(), SimConstants.MACHINES.get(i));
    }
  }

  @Test
  void everyStateReferencedByAnExitExists() {
    for (MachineModel m : MachineModel.all()) {
      for (MachineModel.State s : m.states()) {
        if (s.next() != null) {
          m.state(s.next());
        }
        if (s.onReceive() != null) {
          m.state(s.onReceive());
        }
        if (s.onEject() != null) {
          m.state(s.onEject());
        }
        for (MachineModel.When w : s.whens()) {
          m.state(w.target());
        }
      }
    }
  }

  @Test
  void durationsOfTable42() {
    assertEquals(5.28, model("SortingLine01").state("Running").durationSeconds());
    MachineModel vg02 = model("VacuumGripper02");
    assertEquals(12, vg02.state("P1toP2").durationSeconds());
    assertEquals(16, vg02.state("P2toP3").durationSeconds());
    assertEquals(2, vg02.state("P3toP4").durationSeconds());
    assertEquals(3, vg02.state("P4toP2").durationSeconds());
    assertEquals(3.68, model("ConveyorBelt01").state("Running").durationSeconds());
    MachineModel vg01 = model("VacuumGripper01");
    double[] d = {7, 5, 5, 3, 15, 6, 3, 2};
    String[] n = {"IdleToConveyor", "ConveyorToMultiIncoming", "MultiIncomingToIdle2",
        "Idle2ToIdle3", "Idle3ToMultiOutgoing", "MultiOutgoingToHighbay", "HighbayToIdle3",
        "Idle3ToConveyor"};
    for (int i = 0; i < n.length; i++) {
      assertEquals(d[i], vg01.state(n[i]).durationSeconds(), n[i]);
    }
    assertEquals(33, model("MultiProcessing01").state("Running").durationSeconds());
    assertEquals(32, model("HighBay01").state("GettingReadyToReceive").durationSeconds());
    assertEquals(32, model("HighBay01").state("StoringPacket").durationSeconds());
  }

  @Test
  void waitStatesHaveNoDuration() {
    for (MachineModel m : MachineModel.all()) {
      for (MachineModel.State s : m.states()) {
        assertEquals(s.durationSeconds() > 0, s.isTimed(), s.name());
        if (s.isTimed()) {
          assertTrue(s.next() != null || s.sortsByColour(), s.name());
          assertTrue(s.whens().isEmpty(), s.name());
        }
      }
    }
  }

  @Test
  void sortingLineExitsFollowTheColour() {
    MachineModel m = model("SortingLine01");
    assertTrue(m.state("Running").sortsByColour());
    assertEquals("Running", m.state("WaitingIncoming").onReceive());
    for (String s : new String[] {"WaitingOutgoingRed", "WaitingOutgoingBlue",
        "WaitingOutgoingWhite"}) {
      assertEquals("Running", m.state(s).onReceive());
      assertNull(m.state(s).onEject(), "eject: stays");
    }
  }

  @Test
  void idle3HasThreeExitsInOrder() {
    List<MachineModel.When> w = model("VacuumGripper01").state("Idle3").whens();
    assertEquals(3, w.size());
    assertEquals("Idle3ToMultiOutgoing", w.get(0).target());
    assertEquals("Idle3ToConveyor", w.get(1).target());
    assertEquals("IdleToConveyor", w.get(2).target());
    // (a) needs HighBay01 in WaitingForGripperToLoad (AC-2 only works out with it)
    boolean highBay = false;
    for (MachineModel.Condition c : w.get(0).conditions()) {
      highBay |= c.machine() == MachineModel.HIGH_BAY && c.holdsFor("WaitingForGripperToLoad");
    }
    assertTrue(highBay);
  }

  @Test
  void onlyStoringPacketCompletesAPackage() {
    for (MachineModel m : MachineModel.all()) {
      for (MachineModel.State s : m.states()) {
        assertEquals(m.machineName().equals("HighBay01") && s.name().equals("StoringPacket"),
            s.completesPackage(), m.machineName() + "." + s.name());
      }
    }
  }

  @Test
  void transferEdgesOfTable41() {
    List<MachineModel.Edge> e = MachineModel.edges();
    assertEquals(6, e.size());
    assertEquals("E1", e.get(0).name());
    assertEquals(0, e.get(0).from());
    assertEquals(Arrays.asList("WaitingOutgoingRed", "WaitingOutgoingBlue",
        "WaitingOutgoingWhite"), e.get(0).fromStates());
    assertEquals(1, e.get(0).to());
    assertEquals("P2", e.get(0).toState());
    assertEdge(e.get(1), 1, "P3", 2, "WaitingIncoming");
    assertEdge(e.get(2), 2, "WaitingOutgoing", 3, "Conveyor");
    assertEdge(e.get(3), 3, "MultiIncoming", 4, "WaitingIncoming");
    assertEdge(e.get(4), 4, "WaitingOutgoing", 3, "MultiOutgoing");
    assertEdge(e.get(5), 3, "Highbay", 5, "WaitingForGripperToLoad");
    for (int i = 0; i < 6; i++) {
      assertEquals("E" + (i + 1), e.get(i).name());
    }
  }

  private static void assertEdge(MachineModel.Edge e, int from, String fromState, int to,
      String toState) {
    assertEquals(from, e.from());
    assertEquals(Arrays.asList(fromState), e.fromStates());
    assertEquals(to, e.to());
    assertEquals(toState, e.toState());
  }

  @Test
  void conditionPrefixMatchesAllWaitingOutgoingStates() {
    MachineModel.When w = model("VacuumGripper02").state("P1").whens().get(0);
    MachineModel.Condition sorting = null;
    for (MachineModel.Condition c : w.conditions()) {
      if (c.machine() == MachineModel.SORTING_LINE) {
        sorting = c;
      }
    }
    assertTrue(sorting.holdsFor("WaitingOutgoingBlue"));
    assertFalse(sorting.holdsFor("WaitingIncoming"));
    assertFalse(sorting.holdsFor("Running"));
  }
}
