package gui;

import dtps.DtpsConstants;
import dtps.simulation.SlotType;
import gui.logic.DtpsUiConstants;
import gui.logic.RunEstimate;
import gui.logic.RunForm;
import org.junit.jupiter.api.Test;

import java.util.Arrays;
import java.util.List;
import java.util.function.Consumer;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

class RunEstimateTest {

  private static RunForm form(Consumer<RunForm> change) {
    RunForm form = new RunForm();
    form.mode = RunForm.PARTIAL_RUN;
    form.selectedKeys = List.of("highBay");
    change.accept(form);
    return form;
  }

  private static RunEstimate estimate(Consumer<RunForm> change) {
    return RunEstimate.of(form(change));
  }

  private static double plant(String... keys) {
    return estimate(f -> f.selectedKeys = List.of(keys)).plantMillis;
  }

  @Test
  void estimatesTheTwoRunsOfAc11() {
    RunEstimate full = estimate(f -> f.mode = RunForm.FULL_RUN);
    assertEquals("Estimate: 89 s plant time, 89 s real time", full.text());

    RunEstimate partial = estimate(f -> {
      f.selectedKeys = List.of("multiProcessing");
      f.redCount = "10";
      f.blueCount = "10";
      f.packageOrder = RunForm.RANDOM;
      f.errorChance = "10";
      f.recoveryTime = "10";
      f.speed = "100";
    });
    assertEquals("Estimate: 420 s plant time, 4.2 s real time", partial.text());
  }

  @Test
  void usesTheCyclesTransitionsAndSwapTimeOfTheEngine() {
    assertEquals(Arrays.stream(SlotType.values()).map(s -> "" + s.cycleMs()).collect(Collectors.joining(" ")),
        DtpsUiConstants.SLOT_CYCLES_MS);
    assertEquals(Arrays.stream(SlotType.values()).map(s -> "" + s.transitions().size())
        .collect(Collectors.joining(" ")), DtpsUiConstants.SLOT_TRANSITIONS);
    assertEquals(DtpsConstants.TOOL_SWAP_MS, DtpsUiConstants.TOOL_SWAP_MS);
    assertEquals(44_000, Arrays.stream(SlotType.values()).mapToLong(SlotType::cycleMs).sum());
  }

  @Test
  void countsTheSwapsOfEachCase() {
    assertEquals(4, RunEstimate.swaps(RunForm.RANDOM, 5, 2));
    assertEquals(4, RunEstimate.swaps(RunForm.RANDOM, 6, 0));
    assertEquals(1, RunEstimate.swaps(RunForm.RANDOM, 1, 0));
    assertEquals(2, RunEstimate.swaps(RunForm.COLOR_SORTED, 5, 2));
    assertEquals(1, RunEstimate.swaps(RunForm.COLOR_SORTED, 5, 0));
    assertEquals(1, RunEstimate.swaps(RunForm.COLOR_SORTED, 0, 2));
    // 7 workpieces of 4 s with 4 swaps of 0.5 s
    assertEquals(30_000, estimate(f -> {
      f.selectedKeys = List.of("sortingLine");
      f.redCount = "5";
      f.blueCount = "2";
      f.packageOrder = RunForm.RANDOM;
    }).plantMillis);
  }

  @Test
  void countsSwapsOnlyWithTheSortingLine() {
    // 1 red and 1 blue, COLOR_SORTED
    assertEquals(20_000, plant("highBay"));
    assertEquals(21_000, plant("highBay", "sortingLine"));
    assertEquals(14_000, plant("vacuumGripper-1", "vacuumGripper-2", "conveyorBelt"));
    assertEquals(24_000, plant("vacuumGripper-1", "multiProcessing", "highBay"));
  }

  @Test
  void takesTheTransitionsOfTheSortingLineWhenItTiesWithTheBelt() {
    Consumer<RunForm> errors = f -> {
      f.redCount = "1";
      f.blueCount = "0";
      f.errorChance = "50";
      f.recoveryTime = "2";
    };
    // 4 s cycle, and half of the transitions fail with 2 s recovery each
    assertEquals(4_000 + 500 + 4_000, estimate(errors.andThen(
        f -> f.selectedKeys = List.of("conveyorBelt", "sortingLine"))).plantMillis);
    assertEquals(4_000 + 3_000, estimate(errors.andThen(f -> f.selectedKeys = List.of("conveyorBelt"))).plantMillis);
    // the largest cycle decides, not the most transitions: 6 of the gripper
    assertEquals(7_000 + 500 + 6_000, estimate(errors.andThen(
        f -> f.selectedKeys = List.of("sortingLine", "vacuumGripper-2"))).plantMillis);
    // a full run has all 36
    assertEquals(44_000 + 500 + 36_000, estimate(errors.andThen(f -> f.mode = RunForm.FULL_RUN)).plantMillis);
  }

  @Test
  void flagsARealTimeAboveTenMinutes() {
    // 60 workpieces of 10 s are 600 s
    RunEstimate atLimit = estimate(f -> {
      f.redCount = "60";
      f.blueCount = "0";
    });
    assertEquals(600_000, atLimit.realMillis);
    assertFalse(atLimit.isLong());
    assertFalse(estimate(f -> {
      f.redCount = "59";
      f.blueCount = "0";
    }).isLong());
    assertTrue(estimate(f -> {
      f.redCount = "61";
      f.blueCount = "0";
    }).isLong());
    // just above: 1200 s of plant time and one swap at speed 2
    assertTrue(estimate(f -> {
      f.selectedKeys = List.of("sortingLine");
      f.redCount = "300";
      f.blueCount = "0";
      f.speed = "2";
    }).isLong());
    // the real time counts, not the plant time
    assertFalse(estimate(f -> {
      f.redCount = "1000";
      f.speed = "100";
    }).isLong());
  }

  @Test
  void showsNothingWithoutAWorkpieceOrAMachineOrWithAnUnacceptableValue() {
    assertNull(estimate(f -> {
      f.redCount = "0";
      f.blueCount = "0";
    }));
    assertNull(estimate(f -> f.selectedKeys = List.of()));
    assertNull(estimate(f -> f.redCount = ""));
    assertNull(estimate(f -> f.blueCount = "-1"));
    assertNull(estimate(f -> f.redCount = "100001"));
    assertNull(estimate(f -> f.errorChance = "101"));
    assertNull(estimate(f -> f.errorChance = ""));
    assertNull(estimate(f -> f.recoveryTime = "1.5"));
    assertNull(estimate(f -> f.speed = "3"));
    // values the estimate does not use
    assertEquals(20_000, estimate(f -> {
      f.name = "";
      f.seed = "x";
      f.retries = "";
    }).plantMillis);
    // a full run needs no selection
    assertEquals(89_000, estimate(f -> {
      f.mode = RunForm.FULL_RUN;
      f.selectedKeys = List.of();
    }).plantMillis);
  }

  @Test
  void writesSecondsWithAtMostThreeDecimals() {
    assertEquals("89 s", RunEstimate.seconds(89_000));
    assertEquals("4.2 s", RunEstimate.seconds(4_200));
    assertEquals("4.45 s", RunEstimate.seconds(4_450));
    assertEquals("0.009 s", RunEstimate.seconds(8.9));
    assertEquals("1 s", RunEstimate.seconds(999.6));
    assertEquals("0 s", RunEstimate.seconds(0.4));
    RunEstimate huge = estimate(f -> {
      f.mode = RunForm.FULL_RUN;
      f.redCount = "100000";
      f.blueCount = "100000";
      f.errorChance = "100";
      f.recoveryTime = "2147483647";
    });
    assertTrue(huge.isLong());
    assertTrue(huge.text().startsWith("Estimate: 1546188"), huge.text());
  }
}
