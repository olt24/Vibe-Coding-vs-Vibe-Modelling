package ftdt.ingest;

import ftdt.Branch;
import ftdt.Colour;
import ftdt.GripperPosition;
import ftdt.MachineState;
import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class TwinStateTest {

  private static final LocalDateTime TIME = LocalDateTime.of(2025, 5, 12, 11, 59, 13);

  private final TwinState state = new TwinState();

  @Test
  void startsWithTheInitialValuesOfTable31() {
    for (String machine : MachineCatalog.machineNames()) {
      assertEquals(machine, state.values(machine).getMachineName());
      assertEquals(MachineState.IDLE, state.values(machine).getState());
      assertNull(state.values(machine).getTimestamp());
      assertEquals(0, state.stateTransitions(machine));
      assertTrue(state.takeChanged(machine).isEmpty());
    }
    MachineValues.SortingLine sorting = (MachineValues.SortingLine) state.values("SortingLine01");
    assertEquals(Colour.NONE, sorting.getColorPresent());
    assertEquals(Branch.NONE, sorting.getEjectedToBranch());
    MachineValues.MultiProcessing processing =
        (MachineValues.MultiProcessing) state.values("MultiProcessing01");
    assertEquals(GripperPosition.NONE, processing.getGripperPosition());
    assertThrows(IllegalArgumentException.class, () -> state.values("PunchingMachine01"));
  }

  @Test
  void handsOutCopies() {
    MachineValues before = state.values("HighBay01");

    state.update("HighBay01", TIME, machine -> {
      machine.state = MachineState.RUNNING;
      return true;
    });

    assertEquals(MachineState.IDLE, before.getState());
    assertNotSame(state.values("HighBay01"), state.values("HighBay01"));
  }

  @Test
  void countsTransitionsAndReportsAChangeOnce() {
    for (MachineState next : new MachineState[] {MachineState.RUNNING, MachineState.RUNNING, MachineState.IDLE}) {
      state.update("HighBay01", TIME, machine -> {
        machine.state = next;
        return true;
      });
    }

    assertEquals(2, state.stateTransitions("HighBay01"));
    assertEquals(TIME, state.takeChanged("HighBay01").orElseThrow().getTimestamp());
    assertTrue(state.takeChanged("HighBay01").isEmpty());
    assertTrue(state.takeChanged("SortingLine01").isEmpty());
  }

  @Test
  void anIgnoredMessageLeavesNoTrace() {
    assertFalse(state.update("HighBay01", TIME, machine -> false));

    assertNull(state.values("HighBay01").getTimestamp());
    assertTrue(state.takeChanged("HighBay01").isEmpty());
  }
}
