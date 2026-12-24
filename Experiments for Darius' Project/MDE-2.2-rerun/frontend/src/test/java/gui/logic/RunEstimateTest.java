/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.machines.LineMachine;
import dtps.simulation.SlotProcess;
import dtps.simulation.Transition;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class RunEstimateTest {

  private static double full(String order, int red, int blue) {
    return RunEstimate.plantMs(false, "", order, "" + red, "" + blue, "0", "10");
  }

  private static double partial(String keys, String order, int red, int blue, int chance) {
    return RunEstimate.plantMs(true, keys, order, "" + red, "" + blue, "" + chance, "10");
  }

  @Test
  void ac11() {
    double first = full("COLOR_SORTED", 1, 1);
    assertEquals("Estimated plant time 89 s, real time 89 s", RunEstimate.text(first, "1"));
    double second = partial("multiProcessing", "RANDOM", 10, 10, 10);
    assertEquals("Estimated plant time 420 s, real time 4.2 s", RunEstimate.text(second, "100"));
  }

  @Test
  void swapsDependOnTheOrderAndTheColoursWhereTheSortingLineTakesPart() {
    assertEquals(2 * 4000 + 2 * 500, partial("sortingLine", "COLOR_SORTED", 1, 1, 0));
    assertEquals(5 * 4000 + 500, partial("sortingLine", "COLOR_SORTED", 5, 0, 0));
    assertEquals(5 * 4000 + 500, partial("sortingLine", "COLOR_SORTED", 0, 5, 0));
    assertEquals(4 * 4000 + 3 * 500, partial("sortingLine", "RANDOM", 2, 2, 0), "4 / 2 + 1");
    assertEquals(5 * 4000 + 3 * 500, partial("sortingLine", "RANDOM", 5, 0, 0), "floor(5 / 2) + 1");
    assertEquals(1 * 4000 + 500, partial("sortingLine", "RANDOM", 1, 0, 0));
    assertEquals(4 * 4000, partial("conveyorBelt", "RANDOM", 2, 2, 0), "no sorting line, no swaps");
    assertEquals(4 * 12000, partial("multiProcessing", "COLOR_SORTED", 2, 2, 0), "no surcharges");
    assertEquals(2 * 44000 + 2 * 500, full("RANDOM", 1, 1));
  }

  @Test
  void theLargestCycleCountsAndOnATieTheSortingLine() {
    // 10 workpieces, every transition errs once, 10 s each
    assertEquals(10 * 4000 + 500 + 10 * 4 * 10000, partial("sortingLine,conveyorBelt", "COLOR_SORTED", 10, 0, 100));
    assertEquals(10 * 4000 + 10 * 3 * 10000, partial("conveyorBelt", "COLOR_SORTED", 10, 0, 100));
    assertEquals(10 * 7000 + 500 + 10 * 6 * 10000,
        partial("sortingLine,vacuumGripper-2", "COLOR_SORTED", 10, 0, 100));
    assertEquals(10 * 12000 + 10 * 9 * 10000,
        partial("vacuumGripper-1,multiProcessing,highBay", "COLOR_SORTED", 10, 0, 100));
    assertEquals(44000 + 500 + 36 * 10000, RunEstimate.plantMs(false, "", "COLOR_SORTED", "1", "0", "100", "10"));
  }

  @Test
  void flagsARealTimeAboveTenMinutesOnly() {
    double exactly = partial("highBay", "COLOR_SORTED", 60, 0, 0);
    assertEquals(RunEstimate.LONG_RUN_MS, exactly);
    assertFalse(RunEstimate.isLong(exactly, "1"));
    assertFalse(RunEstimate.isLong(partial("highBay", "COLOR_SORTED", 59, 0, 0), "1"));
    assertTrue(RunEstimate.isLong(partial("highBay", "COLOR_SORTED", 61, 0, 0), "1"));
    assertFalse(RunEstimate.isLong(partial("highBay", "COLOR_SORTED", 61, 0, 0), "2"));
    assertTrue(RunEstimate.isLong(partial("highBay", "COLOR_SORTED", 120, 1, 0), "2"));
  }

  @Test
  void thereIsNoEstimateWithoutAMachineOrAWorkpieceOrWithAnUnusableEntry() {
    assertEquals(-1, partial("", "COLOR_SORTED", 1, 1, 0));
    assertEquals(-1, full("COLOR_SORTED", 0, 0));
    for (String[] wrong : new String[][] {{"", "1", "0", "10"}, {"1", "x", "0", "10"}, {"1", "1", "101", "10"},
        {"1", "1", "-1", "10"}, {"1", "1", "0", ""}, {"1.5", "1", "0", "10"}}) {
      assertEquals(-1, RunEstimate.plantMs(false, "", "RANDOM", wrong[0], wrong[1], wrong[2], wrong[3]));
    }
    assertEquals("", RunEstimate.text(-1, "1"));
    assertEquals("", RunEstimate.text(1000, ""));
    assertFalse(RunEstimate.isLong(-1, "1"));
    assertTrue(full("RANDOM", Integer.MAX_VALUE, Integer.MAX_VALUE) > 1e14, "large counts do not overflow");
  }

  @Test
  void writesSecondsWithOneDecimalWhereNeeded() {
    assertEquals("0 s", RunEstimate.seconds(0));
    assertEquals("4.2 s", RunEstimate.seconds(4200));
    assertEquals("0.1 s", RunEstimate.seconds(89));
    assertEquals("44.5 s", RunEstimate.seconds(44450));
    assertEquals("45 s", RunEstimate.seconds(44950));
  }

  /** The frontend holds cycle and transitions of each slot itself; they must be the engine's. */
  @Test
  void theCyclesAreThoseOfTheEngine() {
    for (int i = 0; i < RunEstimate.SLOT_KEYS.length; i++) {
      SlotProcess process = SlotProcess.of(LineMachine.bySlotKey(RunEstimate.SLOT_KEYS[i]).orElseThrow());
      int cycle = 0;
      for (Transition transition : process.transitions()) {
        cycle += transition.durationMs();
      }
      assertEquals(cycle, RunEstimate.CYCLES_MS[i], RunEstimate.SLOT_KEYS[i]);
      assertEquals(process.transitions().size(), RunEstimate.TRANSITIONS[i], RunEstimate.SLOT_KEYS[i]);
      assertEquals(i, LineMachine.bySlotKey(RunEstimate.SLOT_KEYS[i]).orElseThrow().ordinal());
    }
    assertEquals(UiConstants.TOOL_SWAP_MS, SlotProcess.of(LineMachine.SORTING_LINE).toolSwapMs());
  }
}
