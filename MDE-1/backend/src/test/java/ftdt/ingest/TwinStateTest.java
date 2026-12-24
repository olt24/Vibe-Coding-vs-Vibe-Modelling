/* (c) https://github.com/MontiCore/monticore */

package ftdt.ingest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.Branch;
import ftdt.Colour;
import ftdt.GripperPosition;
import ftdt.MachineState;
import java.time.LocalDateTime;
import java.util.List;
import org.junit.jupiter.api.Test;

class TwinStateTest {

  private static final LocalDateTime T1 = LocalDateTime.of(2026, 1, 1, 12, 0, 0);
  private static final LocalDateTime T2 = LocalDateTime.of(2026, 1, 1, 12, 0, 1);

  @Test
  void initialValuesFollowTable31() {
    TwinState state = new TwinState();
    for (String name : MachineCatalog.machineNames()) {
      MachineRecord r = state.get(name);
      assertEquals(MachineState.IDLE, r.getState(), name);
      assertNull(r.getTimestamp(), name);
      assertEquals(0, state.getStateTransitions(name), name);
    }
    assertFalse(state.get("SortingLine01").isConveyorRunning());
    assertEquals(Colour.NONE, state.get("SortingLine01").getColorPresent());
    assertEquals(Branch.NONE, state.get("SortingLine01").getEjectedToBranch());
    assertEquals(0.0, state.get("VacuumGripper01").getRotation(), 0.0);
    assertEquals(0, state.get("VacuumGripper02").getHeight());
    assertEquals(0, state.get("VacuumGripper02").getForwardMm());
    assertFalse(state.get("ConveyorBelt01").isBeltForward());
    assertEquals(GripperPosition.NONE, state.get("MultiProcessing01").getGripperPosition());
    assertFalse(state.get("MultiProcessing01").isSensOven());
    assertEquals(0, state.get("HighBay01").getHorizontal());
  }

  @Test
  void updateSetsTimestampAndAppliesChange() {
    TwinState state = new TwinState();

    state.update("HighBay01", T1, r -> r.cantileverUp = true);

    MachineRecord r = state.get("HighBay01");
    assertTrue(r.isCantileverUp());
    assertEquals(T1, r.getTimestamp());
  }

  @Test
  void stateTransitionsCountOnlyChangesOfValue() {
    TwinState state = new TwinState();

    state.update("SortingLine01", T1, r -> r.state = MachineState.RUNNING);
    state.update("SortingLine01", T1, r -> r.state = MachineState.RUNNING);
    state.update("SortingLine01", T2, r -> r.state = MachineState.IDLE);

    assertEquals(2, state.getStateTransitions("SortingLine01"));
    assertEquals(0, state.getStateTransitions("HighBay01"));
  }

  @Test
  void markerIsSetOnEveryUpdateAndClearedWhenDrained() {
    TwinState state = new TwinState();
    assertTrue(state.drainChanged().isEmpty());

    state.update("VacuumGripper01", T1, r -> r.height = 5);
    state.update("ConveyorBelt01", T1, r -> { });
    state.update("SortingLine01", T1, r -> { });

    List<MachineRecord> changed = state.drainChanged();
    assertEquals(3, changed.size());
    assertEquals("SortingLine01", changed.get(0).getMachineName());
    assertEquals("ConveyorBelt01", changed.get(1).getMachineName());
    assertEquals("VacuumGripper01", changed.get(2).getMachineName());
    assertTrue(state.drainChanged().isEmpty());
  }

  @Test
  void copiesAreIndependentOfTheState() {
    TwinState state = new TwinState();
    state.update("MultiProcessing01", T1, r -> r.sensOven = true);
    MachineRecord copy = state.get("MultiProcessing01");

    state.update("MultiProcessing01", T2, r -> r.sensOven = false);

    assertTrue(copy.isSensOven());
    assertEquals(T1, copy.getTimestamp());
    assertNotSame(copy, state.get("MultiProcessing01"));
  }

  @Test
  void sameAttributesIgnoresTheTimestampOnly() {
    TwinState state = new TwinState();
    state.update("HighBay01", T1, r -> r.horizontal = 7);
    MachineRecord before = state.get("HighBay01");

    state.update("HighBay01", T2, r -> r.horizontal = 7);
    assertTrue(before.sameAttributesAs(state.get("HighBay01")));

    state.update("HighBay01", T2, r -> r.horizontal = 8);
    assertFalse(before.sameAttributesAs(state.get("HighBay01")));

    state.update("HighBay01", T2, r -> r.horizontal = 7);
    state.update("HighBay01", T2, r -> r.state = MachineState.RUNNING);
    assertFalse(before.sameAttributesAs(state.get("HighBay01")));
  }
  @Test
  void restoreLoadsValuesWithoutCountingATransitionOrMarkingAChange() {
    TwinState state = new TwinState();
    state.update("VacuumGripper01", T1, r -> {
      r.state = MachineState.RUNNING;
      r.rotation = 123.5;
      r.height = 54;
      r.forwardMm = 12;
    });
    MachineRecord snapshot = state.get("VacuumGripper01");
    TwinState fresh = new TwinState();

    fresh.restore("VacuumGripper01", snapshot);

    MachineRecord restored = fresh.get("VacuumGripper01");
    assertEquals(MachineState.RUNNING, restored.getState());
    assertEquals(123.5, restored.getRotation(), 0.0);
    assertEquals(54, restored.getHeight());
    assertEquals(12, restored.getForwardMm());
    assertEquals(T1, restored.getTimestamp());
    assertEquals(0, fresh.getStateTransitions("VacuumGripper01"));
    assertTrue(fresh.drainChanged().isEmpty());
  }

  @Test
  void restoredRecordIsIndependentOfItsSourceAndOtherMachinesAreUntouched() {
    TwinState state = new TwinState();
    state.update("HighBay01", T1, r -> r.cantileverUp = true);
    MachineRecord source = state.get("HighBay01");
    TwinState fresh = new TwinState();

    fresh.restore("HighBay01", source);
    fresh.update("HighBay01", T2, r -> r.cantileverUp = false);

    assertTrue(source.isCantileverUp());
    assertFalse(fresh.get("HighBay01").isCantileverUp());
    assertEquals(MachineState.IDLE, fresh.get("SortingLine01").getState());
    assertEquals(0, fresh.getStateTransitions("HighBay01"));
  }

  @Test
  void restoreRejectsARecordOfAnotherMachineAndUnknownMachines() {
    TwinState state = new TwinState();
    MachineRecord highBay = state.get("HighBay01");

    org.junit.jupiter.api.Assertions.assertThrows(IllegalArgumentException.class,
        () -> state.restore("SortingLine01", highBay));
    org.junit.jupiter.api.Assertions.assertThrows(IllegalArgumentException.class,
        () -> state.restore("Punching01", new MachineRecord("Punching01", MachineType.HIGH_BAY)));
  }
}
