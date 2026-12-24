package ftdt.ingest;

import ftdt.MachineState;
import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class TwinResumeTest {

  private static final LocalDateTime TIME = LocalDateTime.of(2025, 5, 12, 11, 59, 13);

  private static MachineValues bay(MachineState state, LocalDateTime time, long horizontal) {
    return MachineValues.HighBay.of("HighBay01", state, time,
        false, false, true, false, false, false, horizontal, 7);
  }

  @Test
  void comparisonIgnoresOnlyTheTimestamp() {
    MachineValues values = bay(MachineState.IDLE, TIME, 5);

    assertTrue(values.sameAttributes(bay(MachineState.IDLE, TIME.plusDays(1), 5)));
    assertFalse(values.sameAttributes(bay(MachineState.RUNNING, TIME, 5)));
    assertFalse(values.sameAttributes(bay(MachineState.IDLE, TIME, 6)));
    assertFalse(values.sameAttributes(new TwinState().values("ConveyorBelt01")));
    assertFalse(values.sameAttributes(null));
  }

  @Test
  void resumingSetsTheValuesWithoutATransitionOrAChange() {
    TwinState state = new TwinState();

    state.resume(bay(MachineState.RUNNING, TIME, 1200));

    MachineValues.HighBay resumed = (MachineValues.HighBay) state.values("HighBay01");
    assertEquals(MachineState.RUNNING, resumed.getState());
    assertEquals(TIME, resumed.getTimestamp());
    assertEquals(1200, resumed.getHorizontal());
    assertEquals(7, resumed.getHeight());
    assertTrue(resumed.isCantileverUp());
    assertEquals(0, state.stateTransitions("HighBay01"));
    assertTrue(state.takeChanged("HighBay01").isEmpty());
    state.markChanged("HighBay01");
    assertTrue(state.takeChanged("HighBay01").isPresent());
    assertThrows(IllegalArgumentException.class, () -> state.resume(MachineValues.ConveyorBelt.of(
        "HighBay01", MachineState.IDLE, TIME, false, false)));
  }
}
