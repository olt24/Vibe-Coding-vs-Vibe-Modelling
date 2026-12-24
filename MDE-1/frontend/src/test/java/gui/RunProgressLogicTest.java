package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

/** Percentage, time format and texts of the run progress display. */
class RunProgressLogicTest {

  @Test
  void thePercentageIsRoundedDown() {
    assertEquals(0, RunProgressLogic.percent(0, 300));
    assertEquals(33, RunProgressLogic.percent(1, 3));
    assertEquals(66, RunProgressLogic.percent(2, 3));
    assertEquals(50, RunProgressLogic.percent(150, 300));
    assertEquals(99, RunProgressLogic.percent(299, 300));
    assertEquals(100, RunProgressLogic.percent(300, 300));
  }

  @Test
  void thePercentageIsClampedAndSafeForAnEmptyTotal() {
    assertEquals(0, RunProgressLogic.percent(5, 0));
    assertEquals(0, RunProgressLogic.percent(5, -10));
    assertEquals(0, RunProgressLogic.percent(-5, 100));
    assertEquals(100, RunProgressLogic.percent(500, 300));
    assertEquals(0, RunProgressLogic.percent(0, 0));
  }

  @Test
  void largeValuesDoNotOverflow() {
    assertEquals(50, RunProgressLogic.percent(15_768_000L, 31_536_000L)); // 365 simulated days
  }

  @Test
  void timesAreMinutesAndSeconds() {
    assertEquals("00:00", RunProgressLogic.formatTime(0));
    assertEquals("00:09", RunProgressLogic.formatTime(9));
    assertEquals("02:30", RunProgressLogic.formatTime(150));
    assertEquals("05:00", RunProgressLogic.formatTime(300));
    assertEquals("60:00", RunProgressLogic.formatTime(3600));
    assertEquals("150:05", RunProgressLogic.formatTime(9005));
    assertEquals("00:00", RunProgressLogic.formatTime(-4));
  }

  @Test
  void theTextsShowTheFigures() {
    assertEquals("50%", RunProgressLogic.barWidth(150, 300));
    assertEquals("50 % done, elapsed 02:30 of 05:00 simulated", RunProgressLogic.timeText(150, 300));
    assertEquals("Packages: 10 expected, 7 generated, 5 completed; overheating events: 2",
        RunProgressLogic.packagesText(10, 7, 5, 2));
  }
}
