package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import org.junit.jupiter.api.Test;

/** The figures of the progress display without any GUI. */
class RunProgressRulesTest {

  @Test
  void halfWayIsFiftyPercent() {
    assertEquals(50, RunProgressRules.percent(300, 600));
  }

  @Test
  void thePercentageIsRoundedDown() {
    assertEquals(66, RunProgressRules.percent(2, 3));
    assertEquals(0, RunProgressRules.percent(1, 1000));
    assertEquals(99, RunProgressRules.percent(999, 1000));
    assertEquals(33, RunProgressRules.percent(1, 3));
  }

  @Test
  void theBoundaries() {
    assertEquals(0, RunProgressRules.percent(0, 600));
    assertEquals(100, RunProgressRules.percent(600, 600));
    assertEquals(100, RunProgressRules.percent(900, 600), "never above 100");
    assertEquals(0, RunProgressRules.percent(-5, 600));
    assertEquals(0, RunProgressRules.percent(10, 0), "no total");
    assertEquals(0, RunProgressRules.percent(10, -1));
  }

  @Test
  void largeRunsDoNotOverflow() {
    long year = 365L * 24 * 3600;
    assertEquals(50, RunProgressRules.percent(year / 2, year));
    assertEquals(100, RunProgressRules.percent(year, year));
  }

  @Test
  void minutesAndSeconds() {
    assertEquals("5 min 0 s", RunProgressRules.minutesAndSeconds(300));
    assertEquals("0 min 0 s", RunProgressRules.minutesAndSeconds(0));
    assertEquals("0 min 59 s", RunProgressRules.minutesAndSeconds(59));
    assertEquals("1 min 1 s", RunProgressRules.minutesAndSeconds(61));
    assertEquals("10 min 0 s", RunProgressRules.minutesAndSeconds(600));
    assertEquals("2 min 30 s", RunProgressRules.minutesAndSeconds(150));
    assertEquals("0 min 0 s", RunProgressRules.minutesAndSeconds(-3));
    assertEquals("525600 min 0 s", RunProgressRules.minutesAndSeconds(365L * 24 * 3600));
  }

  @Test
  void filledSegmentsAreHalfThePercentRoundedDown() {
    assertEquals(0, RunProgressRules.filledSegments(0));
    assertEquals(0, RunProgressRules.filledSegments(1));
    assertEquals(1, RunProgressRules.filledSegments(2));
    assertEquals(25, RunProgressRules.filledSegments(50));
    assertEquals(37, RunProgressRules.filledSegments(75));
    assertEquals(50, RunProgressRules.filledSegments(100));
    assertEquals(50, RunProgressRules.filledSegments(250), "limited");
    assertEquals(0, RunProgressRules.filledSegments(-10));
  }

  @Test
  void theBarHasFiftySegmentsAndGrows() {
    List<String> half = RunProgressRules.segments(50);
    assertEquals(50, half.size());
    int filled = 0;
    for (int i = 0; i < half.size(); i++) {
      if (half.get(i).equals(RunProgressRules.FILLED)) {
        filled++;
        assertEquals(RunProgressRules.FILLED, half.get(i));
      } else {
        assertEquals(RunProgressRules.EMPTY, half.get(i));
      }
    }
    assertEquals(25, filled);
    assertEquals(RunProgressRules.FILLED, half.get(0));
    assertEquals(RunProgressRules.FILLED, half.get(24));
    assertEquals(RunProgressRules.EMPTY, half.get(25));
    assertEquals(RunProgressRules.EMPTY, half.get(49));
  }

  @Test
  void aBarForEachPercentIsAFreshListThatOnlyGrows() {
    int previous = -1;
    for (int p = 0; p <= 100; p++) {
      List<String> bar = RunProgressRules.segments(p);
      int filled = 0;
      for (String s : bar) {
        if (s.equals(RunProgressRules.FILLED)) {
          filled++;
        }
      }
      assertEquals(RunProgressRules.filledSegments(p), filled);
      assertEquals(true, filled >= previous);
      previous = filled;
    }
    assertEquals(false, RunProgressRules.segments(10) == RunProgressRules.segments(10));
  }

  @Test
  void theResultsRoute() {
    assertEquals("/gui/RunView/7", RunProgressRules.resultsRoute(7));
    assertEquals("/gui/RunView/3454", RunProgressRules.resultsRoute(3454L));
  }
}
