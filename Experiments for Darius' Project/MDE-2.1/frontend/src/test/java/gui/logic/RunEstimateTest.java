/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.simulation.SlotKey;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The estimated plant and real time of a run configuration (SRS SIM-2, MOD-9, Table 4.1, AC-11). */
class RunEstimateTest {

  private static final boolean[] NONE = new boolean[6];

  private static boolean[] slots(String... keys) {
    boolean[] chosen = new boolean[6];
    for (String key : keys) {
      for (int i = 0; i < SimulationForm.SLOT_KEYS.length; i++) {
        if (SimulationForm.SLOT_KEYS[i].equals(key)) {
          chosen[i] = true;
        }
      }
    }
    return chosen;
  }

  private static double[] full(String speed, String chance, String recovery, String red, String blue, String order) {
    return RunEstimate.estimate(true, NONE, speed, chance, recovery, red, blue, order);
  }

  private static double[] partial(boolean[] chosen, String speed, String chance, String recovery, String red,
                                  String blue, String order) {
    return RunEstimate.estimate(false, chosen, speed, chance, recovery, red, blue, order);
  }

  // ---- the table

  @Test
  void theTableIsTheBackendsTable41() {
    SlotKey[] backend = SlotKey.values();

    assertEquals(backend.length, RunEstimate.CYCLE_MS.length);
    long cycles = 0;
    int transitions = 0;
    for (int i = 0; i < backend.length; i++) {
      assertEquals(SimulationForm.SLOT_KEYS[i], backend[i].key());
      assertEquals(backend[i].cycleMs(), RunEstimate.CYCLE_MS[i], backend[i].key());
      assertEquals(backend[i].transitions().size(), RunEstimate.TRANSITIONS[i], backend[i].key());
      cycles += RunEstimate.CYCLE_MS[i];
      transitions += RunEstimate.TRANSITIONS[i];
    }
    assertEquals(44_000, cycles);
    assertEquals(RunEstimate.FULL_CYCLE_MS, cycles);
    assertEquals(36, transitions);
    assertEquals(RunEstimate.FULL_TRANSITIONS, transitions);
    assertEquals(dtps.DtpsConstants.TOOL_SWAP_MS, RunEstimate.TOOL_SWAP_MS);
  }

  // ---- AC-11

  @Test
  void ac11AFullRunWithOneRedAndOneBlueWorkpieceAtSpeed1() {
    double[] estimate = full("1", "0", "10", "1", "1", "COLOR_SORTED");

    assertEquals(89_000, estimate[RunEstimate.PLANT], 1e-9);
    assertEquals(89_000, estimate[RunEstimate.REAL], 1e-9);
    assertEquals("89 s", RunEstimate.plantText(estimate));
    assertEquals("89 s", RunEstimate.realText(estimate));
    assertFalse(RunEstimate.isLong(estimate));
  }

  @Test
  void ac11APartialMultiProcessingRunAtSpeed100() {
    double[] estimate = partial(slots("multiProcessing"), "100", "10", "10", "10", "10", "RANDOM");

    assertEquals(420_000, estimate[RunEstimate.PLANT], 1e-9, "20 x 12,000 ms + 20 x 9 x 0.1 x 10,000 ms");
    assertEquals(4_200, estimate[RunEstimate.REAL], 1e-9);
    assertEquals("420 s", RunEstimate.plantText(estimate));
    assertEquals("4.2 s", RunEstimate.realText(estimate));
    assertFalse(RunEstimate.isLong(estimate));
  }

  @Test
  void theSameRunAtSpeed1TakesTheSamePlantTimeInRealTime() {
    double[] estimate = partial(slots("multiProcessing"), "1", "10", "10", "10", "10", "RANDOM");

    assertEquals("420 s", RunEstimate.plantText(estimate));
    assertEquals("420 s", RunEstimate.realText(estimate));
  }

  // ---- swaps

  @Test
  void randomOrderNeedsFloorOfHalfTheWorkpiecesPlusOneSwaps() {
    // a full run, no error time: N x 44,000 + 500 x swaps
    assertEquals(5 * 44_000 + 500 * 3, full("1", "0", "0", "3", "2", "RANDOM")[RunEstimate.PLANT], 1e-9, "N = 5: 3 swaps");
    assertEquals(4 * 44_000 + 500 * 3, full("1", "0", "0", "2", "2", "RANDOM")[RunEstimate.PLANT], 1e-9, "N = 4: 3 swaps");
    assertEquals(1 * 44_000 + 500 * 1, full("1", "0", "0", "1", "0", "RANDOM")[RunEstimate.PLANT], 1e-9, "N = 1: 1 swap");
  }

  @Test
  void colorSortedWithBothColoursNeedsTwoSwaps() {
    assertEquals(10 * 44_000 + 1000, full("1", "0", "0", "9", "1", "COLOR_SORTED")[RunEstimate.PLANT], 1e-9);
  }

  @Test
  void colorSortedWithOneColourNeedsOneSwap() {
    assertEquals(3 * 44_000 + 500, full("1", "0", "0", "3", "0", "COLOR_SORTED")[RunEstimate.PLANT], 1e-9, "red only");
    assertEquals(3 * 44_000 + 500, full("1", "0", "0", "0", "3", "COLOR_SORTED")[RunEstimate.PLANT], 1e-9, "blue only");
  }

  @Test
  void aPartialRunWithTheSortingLineCountsTheSwapsAndOneWithoutItDoesNot() {
    assertEquals(2 * 4_000 + 1000, partial(slots("sortingLine"), "1", "0", "0", "1", "1", "COLOR_SORTED")[RunEstimate.PLANT], 1e-9);
    assertEquals(2 * 4_000, partial(slots("conveyorBelt"), "1", "0", "0", "1", "1", "COLOR_SORTED")[RunEstimate.PLANT], 1e-9);
    assertEquals(2 * 12_000, partial(slots("multiProcessing", "highBay"), "1", "0", "0", "1", "1", "RANDOM")[RunEstimate.PLANT], 1e-9);
  }

  @Test
  void theSortingLineAnywhereInTheSelectionCountsItsSwaps() {
    // the largest cycle is the gripper's 7,000 ms, the sorting line also takes part: swaps are added
    assertEquals(2 * 7_000 + 1000, partial(slots("sortingLine", "vacuumGripper-1"), "1", "0", "0", "1", "1", "COLOR_SORTED")[RunEstimate.PLANT], 1e-9);
  }

  // ---- the cycle and the transitions of a partial run

  @Test
  void theLargestSelectedCycleIsUsedAndTheTransitionsAreThoseOfItsSlot() {
    // conveyorBelt 4,000 ms / 3 transitions and highBay 10,000 ms / 8 transitions; 100 % errors, 1 s recovery
    double[] estimate = partial(slots("conveyorBelt", "highBay"), "1", "100", "1", "1", "0", "RANDOM");

    assertEquals(10_000 + 1 * 8 * 100 * 1 * 10, estimate[RunEstimate.PLANT], 1e-9, "N x cycle + N x 8 x 1.0 x 1,000 ms");
  }

  @Test
  void aTieBetweenTheSortingLineAndTheConveyorBeltTakesTheSortingLinesFourTransitions() {
    // both cycles are 4,000 ms; 4 transitions (sorting line) against 3 (conveyor belt)
    double[] both = partial(slots("sortingLine", "conveyorBelt"), "1", "100", "1", "1", "0", "COLOR_SORTED");
    double[] beltOnly = partial(slots("conveyorBelt"), "1", "100", "1", "1", "0", "COLOR_SORTED");
    double[] lineOnly = partial(slots("sortingLine"), "1", "100", "1", "1", "0", "COLOR_SORTED");

    assertEquals(4_000 + 500 + 4 * 1000, both[RunEstimate.PLANT], 1e-9);
    assertEquals(both[RunEstimate.PLANT], lineOnly[RunEstimate.PLANT], 1e-9);
    assertEquals(4_000 + 3 * 1000, beltOnly[RunEstimate.PLANT], 1e-9);
  }

  @Test
  void theTwoGrippersTieWithTheSameSixTransitions() {
    double[] one = partial(slots("vacuumGripper-1"), "1", "100", "1", "1", "0", "RANDOM");
    double[] both = partial(slots("vacuumGripper-1", "vacuumGripper-2"), "1", "100", "1", "1", "0", "RANDOM");

    assertEquals(7_000 + 6 * 1000, one[RunEstimate.PLANT], 1e-9);
    assertEquals(one[RunEstimate.PLANT], both[RunEstimate.PLANT], 1e-9);
  }

  @Test
  void aFullRunUsesTheSixCyclesAnd36Transitions() {
    assertEquals(2 * 44_000 + 500 * 2 + 2 * 36 * 100 * 1 * 10, full("1", "100", "1", "1", "1", "COLOR_SORTED")[RunEstimate.PLANT], 1e-9);
  }

  @Test
  void theColourSurchargesAreNotPartOfTheEstimate() {
    // red adds 500 ms per transition in multiProcessing and blue 400 ms in highBay in the simulation, not here
    assertEquals(3 * 12_000, partial(slots("multiProcessing"), "1", "0", "0", "3", "0", "RANDOM")[RunEstimate.PLANT], 1e-9);
    assertEquals(3 * 10_000, partial(slots("highBay"), "1", "0", "0", "0", "3", "RANDOM")[RunEstimate.PLANT], 1e-9);
  }

  @Test
  void theErrorChanceRunsFromNoErrorTimeToEveryTransition() {
    assertEquals(44_000, full("1", "0", "10", "1", "0", "COLOR_SORTED")[RunEstimate.PLANT] - 500, 1e-9, "0 %: none");
    assertEquals(44_000 + 500 + 36 * 10_000, full("1", "100", "10", "1", "0", "COLOR_SORTED")[RunEstimate.PLANT], 1e-9, "100 %: all");
  }

  // ---- the real time and the flag

  @Test
  void theRealTimeIsThePlantTimeDividedByTheSpeed() {
    assertEquals(89_000.0 / 2, full("2", "0", "10", "1", "1", "COLOR_SORTED")[RunEstimate.REAL], 1e-9);
    assertEquals(89.0, full("1000", "0", "10", "1", "1", "COLOR_SORTED")[RunEstimate.REAL], 1e-9);
    assertEquals("0.09 s", RunEstimate.realText(full("1000", "0", "10", "1", "1", "COLOR_SORTED")));
  }

  @Test
  void aRealTimeOfExactlyTenMinutesIsNotFlaggedAndTenMillisecondsMoreIs() {
    // highBay, 1 workpiece, 1 %: plant = 10,000 + 80 x recovery ms; 7,375 s makes exactly 600,000 ms
    double[] exactly = partial(slots("highBay"), "1", "1", "7375", "1", "0", "RANDOM");
    double[] above = partial(slots("highBay"), "1", "1", "7376", "1", "0", "RANDOM");
    double[] below = partial(slots("highBay"), "1", "1", "7374", "1", "0", "RANDOM");

    assertEquals(600_000, exactly[RunEstimate.PLANT], 1e-9);
    assertFalse(RunEstimate.isLong(exactly), "10 min exactly");
    assertTrue(RunEstimate.isLong(above), "above 10 min");
    assertFalse(RunEstimate.isLong(below));
    assertEquals("600 s", RunEstimate.realText(exactly));
    assertEquals("600.08 s", RunEstimate.realText(above));
  }

  @Test
  void theFlagLooksAtTheRealTimeNotThePlantTime() {
    // a plant time of 10 hours at speed 100 takes 6 minutes
    double[] estimate = partial(slots("highBay"), "100", "1", "442_000".replace("_", ""), "1", "0", "RANDOM");

    assertTrue(estimate[RunEstimate.PLANT] > 600_000);
    assertTrue(estimate[RunEstimate.REAL] < 600_000);
    assertFalse(RunEstimate.isLong(estimate));
    // at speed 1 the same run is long
    assertTrue(RunEstimate.isLong(partial(slots("highBay"), "1", "1", "442000", "1", "0", "RANDOM")));
  }

  // ---- no estimate

  @Test
  void withoutAWorkpieceThereIsNoEstimate() {
    assertEquals(0, full("1", "0", "10", "0", "0", "RANDOM").length);
    assertEquals(0, partial(slots("highBay"), "1", "0", "10", "0", "0", "RANDOM").length);
    assertEquals("", RunEstimate.plantText(full("1", "0", "10", "0", "0", "RANDOM")));
    assertEquals("", RunEstimate.realText(full("1", "0", "10", "0", "0", "RANDOM")));
    assertFalse(RunEstimate.isLong(full("1", "0", "10", "0", "0", "RANDOM")));
  }

  @Test
  void aPartialRunWithoutAMachineHasNoEstimate() {
    assertEquals(0, partial(NONE, "1", "0", "10", "1", "1", "RANDOM").length);
    assertEquals(0, partial(null, "1", "0", "10", "1", "1", "RANDOM").length);
    // a full run needs no choice
    assertEquals(3, full("1", "0", "10", "1", "1", "RANDOM").length);
  }

  @Test
  void anEntryThatIsNotValidGivesNoEstimate() {
    for (String bad : new String[] {"", " ", null, "x", "-1", "1.5"}) {
      assertEquals(0, full("1", bad, "10", "1", "1", "RANDOM").length, "chance " + bad);
      assertEquals(0, full("1", "0", bad, "1", "1", "RANDOM").length, "recovery " + bad);
      assertEquals(0, full("1", "0", "10", bad, "1", "RANDOM").length, "red " + bad);
      assertEquals(0, full("1", "0", "10", "1", bad, "RANDOM").length, "blue " + bad);
      assertEquals(0, full(bad, "0", "10", "1", "1", "RANDOM").length, "speed " + bad);
    }
    assertEquals(0, full("1", "101", "10", "1", "1", "RANDOM").length, "chance above 100 %");
    assertEquals(0, full("3", "0", "10", "1", "1", "RANDOM").length, "speed that is no preset");
    assertEquals(0, full("1", "0", "10", "1", "1", "SHUFFLED").length, "unknown order");
    assertEquals(0, full("1", "0", "10", "1", "1", null).length);
    assertEquals(0, full("1", "0", "10", "2147483648", "1", "RANDOM").length, "above the limit of the form");
  }

  // ---- the text

  @Test
  void secondsAreRoundedHalfUpToTwoDecimalsWithoutTrailingZeros() {
    assertEquals("0 s", RunEstimate.secondsText(0));
    assertEquals("0.01 s", RunEstimate.secondsText(10));
    assertEquals("0.5 s", RunEstimate.secondsText(500));
    assertEquals("1 s", RunEstimate.secondsText(1000));
    assertEquals("1 s", RunEstimate.secondsText(1004));
    assertEquals("1.01 s", RunEstimate.secondsText(1005), "half up");
    assertEquals("4.2 s", RunEstimate.secondsText(4200));
    assertEquals("89 s", RunEstimate.secondsText(89_000));
    assertEquals("12.35 s", RunEstimate.secondsText(12_345));
    assertEquals("36000 s", RunEstimate.secondsText(36_000_000));
  }

  @Test
  void hugeValuesStayFiniteAndAreWrittenWithoutAnExponent() {
    double[] estimate = full("1", "100", "2147483647", "2147483647", "2147483647", "RANDOM");

    assertEquals(3, estimate.length);
    assertTrue(estimate[RunEstimate.PLANT] > 1e15 && !Double.isInfinite(estimate[RunEstimate.PLANT]));
    assertEquals("more than 1000000000000 s", RunEstimate.plantText(estimate));
    assertTrue(RunEstimate.isLong(estimate));
    assertTrue(estimate[RunEstimate.PLANT] > 0);
    // a large value that still has a digit text
    assertEquals("864000 s", RunEstimate.secondsText(864_000_000.0));
    assertFalse(RunEstimate.secondsText(9.9e14).contains("e"), RunEstimate.secondsText(9.9e14));
  }
}
