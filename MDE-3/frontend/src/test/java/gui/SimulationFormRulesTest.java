package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

/** The ranges of SRS Table 3.2 and the derived durations, without any GUI. */
class SimulationFormRulesTest {

  private static String[] ones() {
    return new String[] {"1.0", "1.0", "1.0", "1.0", "1.0", "1.0"};
  }

  private static String error(String d, String h, String m, String s, String g) {
    return SimulationFormRules.firstError(d, h, m, s, g, ones());
  }

  private static String errorWithMultiplier(int index, String value) {
    String[] m = ones();
    m[index] = value;
    return SimulationFormRules.firstError("0", "2", "30", "2", "1.0", m);
  }

  // ----------------------------------------------------------------- parsing

  @Test
  void integersAreDigitsOnly() {
    assertEquals(0, SimulationFormRules.parseInteger("0"));
    assertEquals(150, SimulationFormRules.parseInteger("150"));
    assertEquals(7, SimulationFormRules.parseInteger(" 07 "));
    assertNull(SimulationFormRules.parseInteger(""));
    assertNull(SimulationFormRules.parseInteger("  "));
    assertNull(SimulationFormRules.parseInteger(null));
    assertNull(SimulationFormRules.parseInteger("-1"));
    assertNull(SimulationFormRules.parseInteger("1.5"));
    assertNull(SimulationFormRules.parseInteger("abc"));
    assertNull(SimulationFormRules.parseInteger("12a"));
    assertNull(SimulationFormRules.parseInteger("1234567890"), "too long");
  }

  @Test
  void decimalsHaveAtMostOneDecimal() {
    assertEquals(1.0, SimulationFormRules.parseOneDecimal("1"));
    assertEquals(1.0, SimulationFormRules.parseOneDecimal("1.0"));
    assertEquals(1.5, SimulationFormRules.parseOneDecimal("1.5"));
    assertEquals(1.5, SimulationFormRules.parseOneDecimal("1,5"));
    assertEquals(0.5, SimulationFormRules.parseOneDecimal("0.5"));
    assertEquals(2.0, SimulationFormRules.parseOneDecimal(" 2.0 "));
    assertNull(SimulationFormRules.parseOneDecimal("1.25"));
    assertNull(SimulationFormRules.parseOneDecimal("1.5.5"));
    assertNull(SimulationFormRules.parseOneDecimal("1,5,0"));
    assertNull(SimulationFormRules.parseOneDecimal("."));
    assertNull(SimulationFormRules.parseOneDecimal(".5"));
    assertNull(SimulationFormRules.parseOneDecimal(""));
    assertNull(SimulationFormRules.parseOneDecimal("x"));
    assertNull(SimulationFormRules.parseOneDecimal("-1.0"));
    assertNull(SimulationFormRules.parseOneDecimal(null));
  }

  // ----------------------------------------------------------------- ranges

  @Test
  void theDefaultsAreValid() {
    assertNull(error("0", "2", "30", "2", "1.0"));
    assertNull(SimulationFormRules.firstError(SimulationFormRules.DEFAULT_DAYS,
        SimulationFormRules.DEFAULT_HOURS, SimulationFormRules.DEFAULT_MINUTES,
        SimulationFormRules.DEFAULT_SPEED, SimulationFormRules.DEFAULT_INTERVAL, ones()));
  }

  @Test
  void theBoundariesAreValid() {
    assertNull(error("0", "0", "1", "1", "1.0"), "1 minute, s = 1");
    assertNull(error("365", "0", "0", "500", "5.0"), "365 days, s = 500, g = 5.0");
    assertNull(error("0", "23", "59", "2", "2.5"));
    assertNull(errorWithMultiplier(0, "0.5"));
    assertNull(errorWithMultiplier(5, "2.0"));
  }

  @Test
  void daysHoursMinutes() {
    assertTrue(error("366", "0", "1", "2", "1.0").contains("Days"));
    assertTrue(error("-1", "2", "0", "2", "1.0").contains("Days"));
    assertTrue(error("0", "24", "0", "2", "1.0").contains("Hours"));
    assertTrue(error("0", "1", "60", "2", "1.0").contains("Minutes"));
    assertTrue(error("0", "x", "0", "2", "1.0").contains("Hours"));
    assertTrue(error("", "2", "30", "2", "1.0").contains("Days"));
  }

  @Test
  void durationLimits() {
    assertEquals("The simulated duration must be at least 1 minute.",
        error("0", "0", "0", "2", "1.0"));
    assertEquals("The simulated duration must not exceed 365 days.",
        error("365", "0", "1", "2", "1.0"));
    assertNull(error("365", "0", "0", "2", "1.0"));
  }

  @Test
  void speedRange() {
    assertTrue(error("0", "2", "30", "0", "1.0").contains("speed"));
    assertTrue(error("0", "2", "30", "501", "1.0").contains("between 1 and 500"));
    assertTrue(error("0", "2", "30", "2.5", "1.0").contains("speed"));
    assertTrue(error("0", "2", "30", "", "1.0").contains("speed"));
    assertNull(error("0", "2", "30", "500", "1.0"));
  }

  @Test
  void intervalRangeAndDecimals() {
    assertTrue(error("0", "2", "30", "2", "0.9").contains("interval"));
    assertTrue(error("0", "2", "30", "2", "5.1").contains("between 1.0 and 5.0"));
    assertTrue(error("0", "2", "30", "2", "1.25").contains("one decimal"));
    assertTrue(error("0", "2", "30", "2", "").contains("interval"));
    assertNull(error("0", "2", "30", "2", "4.9"));
  }

  @Test
  void everyMultiplierIsCheckedAndNamed() {
    for (int i = 0; i < 6; i++) {
      String name = SimulationFormRules.MACHINES[i];
      assertTrue(errorWithMultiplier(i, "0.4").contains(name), name);
      assertTrue(errorWithMultiplier(i, "2.1").contains(name), name);
      assertTrue(errorWithMultiplier(i, "1.05").contains(name), name);
      assertTrue(errorWithMultiplier(i, "").contains(name), name);
    }
    assertNull(errorWithMultiplier(3, "0.5"));
    assertNull(errorWithMultiplier(3, "1.7"));
  }

  @Test
  void theFirstProblemInInputOrderIsReported() {
    String[] m = ones();
    m[2] = "9.9";
    String both = SimulationFormRules.firstError("0", "2", "30", "501", "1.0", m);
    assertTrue(both.contains("speed"), "speed comes before the multipliers");
    assertTrue(SimulationFormRules.firstError("999", "2", "30", "501", "1.0", m).contains("Days"));
  }

  // ----------------------------------------------------------------- derived values

  @Test
  void totalMinutes() {
    assertEquals(150.0, SimulationFormRules.totalMinutes("0", "2", "30"));
    assertEquals(151.0, SimulationFormRules.totalMinutes("0", "2", "31"));
    assertEquals(1440.0 + 90.0, SimulationFormRules.totalMinutes("1", "1", "30"));
    assertEquals(365.0 * 1440.0, SimulationFormRules.totalMinutes("365", "0", "0"));
    assertNull(SimulationFormRules.totalMinutes("0", "x", "30"));
  }

  @Test
  void durationTexts() {
    assertEquals("150 minutes", SimulationFormRules.durationText("0", "2", "30"));
    assertEquals("151 minutes", SimulationFormRules.durationText("0", "2", "31"));
    assertEquals("-", SimulationFormRules.durationText("0", "", "30"));
  }

  @Test
  void realDurationIsTimesSixtyDividedBySpeed() {
    assertEquals("4500 seconds", SimulationFormRules.realDurationText("0", "2", "30", "2"));
    assertEquals("4530 seconds", SimulationFormRules.realDurationText("0", "2", "31", "2"));
    assertEquals("18 seconds", SimulationFormRules.realDurationText("0", "2", "30", "500"));
    assertEquals("9000 seconds", SimulationFormRules.realDurationText("0", "2", "30", "1"));
    assertNotNull(SimulationFormRules.realDurationText("365", "0", "0", "1"));
    assertEquals("31536000 seconds",
        SimulationFormRules.realDurationText("365", "0", "0", "1"));
  }

  @Test
  void realDurationHasOneDecimalWhenItIsNotWhole() {
    assertEquals("8.6 seconds", SimulationFormRules.realDurationText("0", "0", "1", "7"));
    assertEquals("0.1 seconds", SimulationFormRules.realDurationText("0", "0", "1", "500"));
    assertEquals("12 seconds", SimulationFormRules.realDurationText("0", "0", "1", "5"));
  }

  @Test
  void realDurationIsADashForInvalidInput() {
    assertEquals("-", SimulationFormRules.realDurationText("0", "2", "30", ""));
    assertEquals("-", SimulationFormRules.realDurationText("0", "2", "30", "0"));
    assertEquals("-", SimulationFormRules.realDurationText("a", "2", "30", "2"));
  }

  @Test
  void numbersAreFormattedWithoutExponent() {
    assertEquals("31536000", SimulationFormRules.wholeNumber(31_536_000.0));
    assertEquals("5.0", SimulationFormRules.oneDecimal(5));
    assertEquals("0.5", SimulationFormRules.oneDecimal(0.5));
  }
}
