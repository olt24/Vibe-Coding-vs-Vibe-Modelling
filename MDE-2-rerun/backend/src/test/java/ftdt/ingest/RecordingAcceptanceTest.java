package ftdt.ingest;

import ftdt.Branch;
import ftdt.Colour;
import ftdt.GripperPosition;
import ftdt.MachineState;
import ftdt.replay.RecordedMessage;
import ftdt.replay.RecordingReader;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.nio.file.Path;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** AC-1: one complete pass of the recording M-1 ends as in SRS Table 7.1. */
class RecordingAcceptanceTest {

  /** Recording M-1, relative to the backend project directory. */
  private static final Path RECORDING = Path.of("..", "material", "simple_process.csv");

  private static final LocalDateTime START = LocalDateTime.of(2025, 5, 12, 11, 59, 13);

  @Test
  void onePassOfTheRecordingEndsAsInTable71() throws IOException {
    TwinState state = new TwinState();
    MessageProcessor processor = new MessageProcessor(state);
    List<RecordedMessage> recording = RecordingReader.read(RECORDING);
    assertEquals(31_911, recording.size());

    int line = 0;
    for (RecordedMessage message : recording) {
      processor.process(message.topic(), message.payload(), START.plusNanos(1_000_000L * line++));
    }

    for (String machine : MachineCatalog.machineNames()) {
      assertEquals(MachineState.IDLE, state.values(machine).getState(), machine);
    }

    MachineValues.SortingLine sorting = (MachineValues.SortingLine) state.values("SortingLine01");
    assertFalse(sorting.isConveyorRunning());
    assertEquals(Colour.RED, sorting.getColorPresent());
    assertEquals(Branch.MIDDLE, sorting.getEjectedToBranch());

    assertGripper(state, "VacuumGripper02", 124.7, 54, 124);
    assertGripper(state, "VacuumGripper01", 296.5, 0, 0);

    MachineValues.ConveyorBelt belt = (MachineValues.ConveyorBelt) state.values("ConveyorBelt01");
    assertFalse(belt.isForward());
    assertFalse(belt.isConveyorRunning());

    MachineValues.MultiProcessing processing =
        (MachineValues.MultiProcessing) state.values("MultiProcessing01");
    assertTrue(processing.isTurntablePosBelt());
    assertTrue(processing.isSensOven());
    assertFalse(processing.isTurntablePosVacuum());
    assertFalse(processing.isTurntablePosSaw());
    assertFalse(processing.isOvenLight());
    assertFalse(processing.isCompressorOn());
    assertEquals(GripperPosition.TURNTABLE, processing.getGripperPosition());

    MachineValues.HighBay highBay = (MachineValues.HighBay) state.values("HighBay01");
    assertFalse(highBay.isCantileverForward());
    assertFalse(highBay.isCantileverBackward());
    assertFalse(highBay.isCantileverUp());
    assertFalse(highBay.isCantileverDown());
    assertFalse(highBay.isConveyorForward());
    assertFalse(highBay.isConveyorBackward());
    assertEquals(0L, highBay.getHorizontal());
    assertEquals(0L, highBay.getHeight());

    List<Integer> transitions = new ArrayList<>();
    for (String machine : MachineCatalog.machineNames()) {
      transitions.add(state.stateTransitions(machine));
    }
    assertEquals(List.of(2, 4, 2, 14, 2, 4), transitions);
  }

  private static void assertGripper(TwinState state, String machine, double rotation, int height, int forward) {
    MachineValues.VacuumGripper gripper = (MachineValues.VacuumGripper) state.values(machine);
    assertEquals(rotation, Math.round(gripper.getRotation() * 10) / 10.0, 1e-9, machine);
    assertEquals(height, gripper.getHeight(), machine);
    assertEquals(forward, gripper.getForward(), machine);
  }
}
