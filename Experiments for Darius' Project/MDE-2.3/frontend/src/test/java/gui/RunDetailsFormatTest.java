package gui;

import dtps.DtpsConstants;
import dtps.SimulationState;
import dtps.simulation.SlotType;
import gui.logic.DtpsUiConstants;
import gui.logic.RunDetailsFormat;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

class RunDetailsFormatTest {

  private static String log(int from, int to) {
    List<String> lines = new ArrayList<>();
    for (int i = from; i <= to; i++) {
      lines.add("line " + i);
    }
    return String.join("\n", lines);
  }

  @Test
  void summarisesEachStatus() {
    assertEquals("running for 3 s", RunDetailsFormat.summary(SimulationState.RUNNING, 3, ""));
    assertEquals("completed in 1 s", RunDetailsFormat.summary(SimulationState.FINISHED, 1, ""));
    assertEquals("failed after 2 s: sortingLine: Not enough power",
        RunDetailsFormat.summary(SimulationState.FAILED, 2, "sortingLine: Not enough power"));
    assertEquals("stopped by user after 5 s", RunDetailsFormat.summary(SimulationState.FAILED, 5, "Stopped by user"));
  }

  @Test
  void namesTheSlotsAsTheEngineDoes() {
    assertEquals(Arrays.stream(SlotType.values()).map(SlotType::slotKey).toList(),
        Arrays.stream(SlotType.values()).map(type -> RunDetailsFormat.slotKey(type.processName())).toList());
  }

  @Test
  void showsAtMost400LogLines() {
    assertEquals(DtpsConstants.MAX_LOG_LINES, DtpsUiConstants.MAX_LOG_LINES);
    assertEquals("", RunDetailsFormat.visibleLog(null));
    assertEquals(log(1, 400), RunDetailsFormat.visibleLog(log(1, 400)));
    assertEquals("2 lines skipped\n" + log(3, 401), RunDetailsFormat.visibleLog(log(1, 401)));
    // a first line that already tells of skipped ones is counted on, not shown twice
    assertEquals("12 lines skipped\n" + log(3, 401),
        RunDetailsFormat.visibleLog("10 lines skipped\n" + log(1, 401)));
    assertEquals(400, RunDetailsFormat.visibleLog(log(1, 5000)).split("\n").length);
  }
}
