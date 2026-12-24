/* (c) https://github.com/MontiCore/monticore */

package ftdt.ingest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.Branch;
import ftdt.Colour;
import ftdt.GripperPosition;
import ftdt.MachineState;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;

/** Feeds the whole recording M-1 into the processor (SRS AC-1 and Table 7.1). */
class RecordingM1Test {

  private static final int MESSAGES = 31_911;

  /** Machine names in process order, used to read the transition counts. */
  private static final List<String> ORDER = MachineCatalog.machineNames();

  /** Splits one CSV line; quoted fields may contain commas and doubled quotes. */
  static List<String> parseCsvLine(String line) {
    List<String> fields = new ArrayList<>();
    StringBuilder current = new StringBuilder();
    boolean quoted = false;
    for (int i = 0; i < line.length(); i++) {
      char c = line.charAt(i);
      if (quoted) {
        if (c == '"' && i + 1 < line.length() && line.charAt(i + 1) == '"') {
          current.append('"');
          i++;
        } else if (c == '"') {
          quoted = false;
        } else {
          current.append(c);
        }
      } else if (c == '"') {
        quoted = true;
      } else if (c == ',') {
        fields.add(current.toString());
        current.setLength(0);
      } else {
        current.append(c);
      }
    }
    fields.add(current.toString());
    return fields;
  }

  /** Finds material/simple_process.csv by walking up from the working directory. */
  static Path findRecording() {
    Path dir = Paths.get("").toAbsolutePath();
    while (dir != null) {
      Path candidate = dir.resolve("material").resolve("simple_process.csv");
      if (Files.isRegularFile(candidate)) {
        return candidate;
      }
      dir = dir.getParent();
    }
    throw new AssertionError("material/simple_process.csv not found above "
        + Paths.get("").toAbsolutePath());
  }

  @Test
  void csvReaderHandlesQuotedJsonWithDoubledQuotes() {
    List<String> fields = parseCsvLine(
        "PLC/Island 1/A/B/c/d/e,\"{\"\"value\"\": 2690, \"\"timestamp\"\": \"\"x\"\"}\",0,True,1.5,0.25");

    assertEquals(6, fields.size());
    assertEquals("PLC/Island 1/A/B/c/d/e", fields.get(0));
    assertEquals("{\"value\": 2690, \"timestamp\": \"x\"}", fields.get(1));
    assertEquals("0.25", fields.get(5));
  }

  @Test
  void onePassOfM1ReproducesTable71AndAc1() throws IOException {
    TwinState state = new TwinState();
    MessageProcessor processor = new MessageProcessor(state);
    LocalDateTime arrival = LocalDateTime.of(2026, 1, 1, 0, 0, 0);

    int lines = 0;
    for (String line : Files.readAllLines(findRecording(), StandardCharsets.UTF_8)) {
      if (line.isEmpty()) {
        continue;
      }
      List<String> fields = parseCsvLine(line);
      assertEquals(6, fields.size(), "line " + (lines + 1));
      processor.process(fields.get(0), fields.get(1), arrival);
      arrival = arrival.plusNanos(1_000_000);
      lines++;
    }

    assertEquals(MESSAGES, lines);
    assertEquals(MESSAGES, processor.getTotal());
    assertTrue(processor.getIgnored() >= 27, "ignored " + processor.getIgnored());
    assertEquals(0, processor.getErrors());

    // Table 7.1
    MachineRecord sorting = state.get("SortingLine01");
    assertEquals(MachineState.IDLE, sorting.getState());
    assertFalse(sorting.isConveyorRunning());
    assertEquals(Colour.RED, sorting.getColorPresent());
    assertEquals(Branch.MIDDLE, sorting.getEjectedToBranch());

    MachineRecord gripper2 = state.get("VacuumGripper02");
    assertEquals(MachineState.IDLE, gripper2.getState());
    assertEquals(124.7, Math.round(gripper2.getRotation() * 10) / 10.0, 1e-9);
    assertEquals(54, gripper2.getHeight());
    assertEquals(124, gripper2.getForwardMm());

    MachineRecord belt = state.get("ConveyorBelt01");
    assertEquals(MachineState.IDLE, belt.getState());
    assertFalse(belt.isBeltForward());
    assertFalse(belt.isConveyorRunning());

    MachineRecord gripper1 = state.get("VacuumGripper01");
    assertEquals(MachineState.IDLE, gripper1.getState());
    assertEquals(296.5, Math.round(gripper1.getRotation() * 10) / 10.0, 1e-9);
    assertEquals(0, gripper1.getHeight());
    assertEquals(0, gripper1.getForwardMm());

    MachineRecord multi = state.get("MultiProcessing01");
    assertEquals(MachineState.IDLE, multi.getState());
    assertTrue(multi.isTurntablePosBelt());
    assertTrue(multi.isSensOven());
    assertFalse(multi.isTurntablePosVacuum());
    assertFalse(multi.isTurntablePosSaw());
    assertFalse(multi.isOvenLight());
    assertFalse(multi.isCompressorOn());
    assertEquals(GripperPosition.TURNTABLE, multi.getGripperPosition());

    MachineRecord highBay = state.get("HighBay01");
    assertEquals(MachineState.IDLE, highBay.getState());
    assertFalse(highBay.isCantileverForward());
    assertFalse(highBay.isCantileverBackward());
    assertFalse(highBay.isCantileverUp());
    assertFalse(highBay.isCantileverDown());
    assertFalse(highBay.isConveyorForward());
    assertFalse(highBay.isConveyorBackward());
    assertEquals(0, highBay.getHorizontal());
    assertEquals(0, highBay.getHeight());

    // AC-1: state changes in process order
    long[] expected = {2, 4, 2, 14, 2, 4};
    for (int i = 0; i < ORDER.size(); i++) {
      assertEquals(expected[i], state.getStateTransitions(ORDER.get(i)), ORDER.get(i));
    }
  }
}
