package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** Window, summary and texts of the run list and the run view. */
class RunListLogicTest {

  @Test
  void theNewestIdsAreTheHighestOnesInDescendingOrder() {
    List<Long> ids = new ArrayList<>(Arrays.asList(5L, 100L, 7L, 42L, 3L, 99L));
    assertEquals(Arrays.asList(100L, 99L, 42L), RunListLogic.newestIds(ids, 3));
    assertEquals(Arrays.asList(100L, 99L, 42L, 7L, 5L, 3L), RunListLogic.newestIds(ids, 50));
    assertEquals(6, ids.size(), "the given list is not changed");
    assertEquals(5L, ids.get(0));
    assertTrue(RunListLogic.newestIds(null, 3).isEmpty());
    assertTrue(RunListLogic.newestIds(ids, 0).isEmpty());
  }

  @Test
  void aWindowOf50OutOfManyIdsHasTheNewest50() {
    List<Long> ids = new ArrayList<>();
    for (long i = 1; i <= 2000; i++) {
      ids.add(i * 3);
    }
    List<Long> window = RunListLogic.newestIds(ids, RunListLogic.RUN_PAGE_SIZE);
    assertEquals(50, window.size());
    assertEquals(6000L, window.get(0).longValue());
    assertEquals(6000L - 49 * 3, window.get(49).longValue());
  }

  @Test
  void theSummaryCountsTheMultipliersThatAreNotOne() {
    assertEquals("s = 2, g = 1.0, 0 machines with m ≠ 1.0",
        RunListLogic.summaryText(2, 1.0, new double[] {1, 1, 1, 1, 1, 1}));
    assertEquals("s = 50, g = 2.5, 1 machines with m ≠ 1.0",
        RunListLogic.summaryText(50, 2.5, new double[] {1, 1, 1, 2.0, 1, 1}));
    assertEquals(6, RunListLogic.changedMachines(new double[] {0.5, 1.1, 1.9, 2.0, 0.9, 1.5}));
    assertEquals(0, RunListLogic.changedMachines(new double[] {1.0000000001, 1, 1, 1, 1, 1}));
  }

  @Test
  void durationsAreHoursMinutesSeconds() {
    assertEquals("0 s", RunListLogic.formatDuration(0));
    assertEquals("45 s", RunListLogic.formatDuration(45_000));
    assertEquals("2 min 0 s", RunListLogic.formatDuration(120_000));
    assertEquals("1 h 15 min 0 s", RunListLogic.formatDuration(4_500_000));
    assertEquals("2 s", RunListLogic.formatDuration(1_600));
    assertEquals("0 s", RunListLogic.formatDuration(-5));
  }

  @Test
  void theStartTimeIsDateAndTime() {
    assertEquals("2026-11-17 23:08:56", RunListLogic.startText(2026, 11, 17, 23, 8, 56));
    assertEquals("2026-05-02 00:00:09", RunListLogic.startText(2026, 5, 2, 0, 0, 9));
  }

  @Test
  void numbersAreRoundedWithoutLocale() {
    assertEquals("1.0", RunListLogic.decimals(1.0, 1));
    assertEquals("12.35", RunListLogic.decimals(12.345, 2));
    assertEquals("0.05", RunListLogic.decimals(0.05, 2));
    assertEquals("7", RunListLogic.decimals(7.4, 0));
    assertEquals("-1.5", RunListLogic.decimals(-1.5, 1));
    assertEquals("0.0", RunListLogic.decimals(-0.01, 1));
  }

  @Test
  void theEnergyPerPackageIsZeroWithoutPackages() {
    assertEquals(0.0, RunListLogic.energyPerPackage(500.0, 0));
    assertEquals(0.0, RunListLogic.energyPerPackage(500.0, -1));
    assertEquals(5.0, RunListLogic.energyPerPackage(500.0, 100));
  }

  @Test
  void totalMinutesFollowTheParameters() {
    assertEquals(150L, RunListLogic.totalMinutes(0, 2, 30));
    assertEquals(1440L + 60 + 1, RunListLogic.totalMinutes(1, 1, 1));
  }

  @Test
  void theDifferenceOfGeneratedAgainstExpectedIsInPercent() {
    assertEquals("-42.7 %", RunListLogic.differenceText(150, 86));
    assertEquals("+10.0 %", RunListLogic.differenceText(100, 110));
    assertEquals("0.0 %", RunListLogic.differenceText(100, 100));
    assertEquals("-100.0 %", RunListLogic.differenceText(50, 0));
    assertEquals("0.0 %", RunListLogic.differenceText(10000, 10001));
    assertEquals("-", RunListLogic.differenceText(0, 5));
    assertEquals("-", RunListLogic.differenceText(-1, 5));
  }
}
