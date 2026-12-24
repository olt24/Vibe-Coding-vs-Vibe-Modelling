package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The figures of the run comparison (SRS ANA-2). */
class RunCompareRulesTest {

  @Test
  void theAc5RunIsFortyTwoPointSevenPercentBelowExpectation() {
    assertEquals("-42.7 %", RunCompareRules.differenceText(150, 86));
  }

  @Test
  void moreThanExpectedHasNoSign() {
    assertEquals("12.5 %", RunCompareRules.differenceText(80, 90));
  }

  @Test
  void asExpectedIsZero() {
    assertEquals("0.0 %", RunCompareRules.differenceText(100, 100));
  }

  @Test
  void nothingExpectedIsNotAvailable() {
    assertEquals("n/a", RunCompareRules.differenceText(0, 5));
    assertEquals(0.0, RunCompareRules.differencePercent(0, 5), 0.0);
  }

  @Test
  void aTinyNegativeDifferenceRoundsToZeroWithoutSign() {
    assertEquals("0.0 %", RunCompareRules.differenceText(10_000, 9_999));
    assertEquals("-0.1 %", RunCompareRules.differenceText(1_000, 999));
  }

  @Test
  void roundingIsHalfUpOnTheMagnitude() {
    assertEquals("-12.5 %", RunCompareRules.differenceText(80, 70));
    assertEquals("-100.0 %", RunCompareRules.differenceText(50, 0));
  }

  @Test
  void theDifferenceIsAFraction() {
    assertEquals(-42.666, RunCompareRules.differencePercent(150, 86), 0.001);
  }

  @Test
  void theNewestThreeIdsAreSortedDescending() {
    List<Long> ids = Arrays.asList(5L, 9L, 2L, 14L, 7L);
    assertEquals(Arrays.asList(14L, 9L, 7L), RunCompareRules.newestIds(ids));
  }

  @Test
  void fewerThanThreeIdsAreAllReturned() {
    assertEquals(Arrays.asList(4L, 3L), RunCompareRules.newestIds(Arrays.asList(3L, 4L)));
    assertEquals(new ArrayList<Long>(), RunCompareRules.newestIds(new ArrayList<Long>()));
  }

  @Test
  void theInputListIsNotChanged() {
    List<Long> ids = new ArrayList<Long>(Arrays.asList(1L, 3L, 2L, 4L));
    List<Long> result = RunCompareRules.newestIds(ids);
    assertEquals(Arrays.asList(1L, 3L, 2L, 4L), ids);
    assertNotSame(ids, result);
  }

  @Test
  void aColumnHasSevenLinesWithTheFigures() {
    List<String> lines = RunCompareRules.columnLines("2026-03-01 12:00:00", "5 min 36 s", 34.4,
        731.1, 150, 86);
    assertEquals(Arrays.asList("Started: 2026-03-01 12:00:00", "Real duration: 5 min 36 s",
        "Packages per hour: 34.4", "Total energy: 731.1 Wh", "Expected packages: 150",
        "Generated packages: 86", "Difference: -42.7 %"), lines);
  }
}
