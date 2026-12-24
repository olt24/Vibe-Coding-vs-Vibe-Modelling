package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** Parsing, ranges, messages and durations of the simulation form. */
class SimulationFormLogicTest {

  private static List<String> ones() {
    return new ArrayList<>(Arrays.asList("1.0", "1.0", "1.0", "1.0", "1.0", "1.0"));
  }

  private static void assertMessage(String message, String... parts) {
    assertNotNull(message, "expected a message");
    for (String part : parts) {
      assertTrue(message.contains(part), message + " should contain " + part);
    }
  }

  // --- parsing --------------------------------------------------------------------------------

  @Test
  void numbersAreRecognisedStrictly() {
    for (String ok : new String[] {"0", "7", "12", "1.5", "0.5", ".5", "-3", "-0.5", " 4 ", "2.50"}) {
      assertTrue(SimulationFormLogic.isNumber(ok), ok);
    }
    for (String bad : new String[] {"", " ", "abc", "1,5", "1.", "1.2.3", "--1", "1-", "-",
        "1e3", "0x10", "+1", "1 2", "12345678901234567", null}) {
      assertFalse(SimulationFormLogic.isNumber(bad), String.valueOf(bad));
    }
  }

  @Test
  void valuesAreConvertedWithoutBinaryParsing() {
    assertEquals(0.0, SimulationFormLogic.toNumber("0"));
    assertEquals(150.0, SimulationFormLogic.toNumber("150"));
    assertEquals(1.5, SimulationFormLogic.toNumber("1.5"), 1e-12);
    assertEquals(2.3, SimulationFormLogic.toNumber("2.3"), 1e-12);
    assertEquals(-0.5, SimulationFormLogic.toNumber("-0.5"), 1e-12);
    assertEquals(0.5, SimulationFormLogic.toNumber(".5"), 1e-12);
    assertEquals(0.0, SimulationFormLogic.toNumber("abc"));
    assertEquals(2, SimulationFormLogic.toInt("2", -1));
    assertEquals(2, SimulationFormLogic.toInt("2.0", -1));
    assertEquals(-1, SimulationFormLogic.toInt("2.5", -1));
    assertEquals(-1, SimulationFormLogic.toInt("", -1));
  }

  @Test
  void wholeNumbersHaveNoFraction() {
    assertTrue(SimulationFormLogic.isWholeNumber("5"));
    assertTrue(SimulationFormLogic.isWholeNumber("5.0"));
    assertFalse(SimulationFormLogic.isWholeNumber("5.1"));
    assertFalse(SimulationFormLogic.isWholeNumber("five"));
  }

  // --- ranges ---------------------------------------------------------------------------------

  @Test
  void theDaysHoursAndMinutesHaveTheirRanges() {
    assertNull(SimulationFormLogic.daysMessage("0"));
    assertNull(SimulationFormLogic.daysMessage("365"));
    assertMessage(SimulationFormLogic.daysMessage("366"), "Days", "0", "365");
    assertMessage(SimulationFormLogic.daysMessage("-1"), "Days");
    assertMessage(SimulationFormLogic.daysMessage("1.5"), "Days", "whole number");
    assertMessage(SimulationFormLogic.daysMessage(""), "Days");
    assertNull(SimulationFormLogic.hoursMessage("23"));
    assertMessage(SimulationFormLogic.hoursMessage("24"), "Hours", "23");
    assertNull(SimulationFormLogic.minutesMessage("59"));
    assertMessage(SimulationFormLogic.minutesMessage("60"), "Minutes", "59");
    assertMessage(SimulationFormLogic.minutesMessage("abc"), "Minutes", "whole number");
  }

  @Test
  void theSpeedMultiplierIsBetween1And500() {
    assertNull(SimulationFormLogic.speedMessage("1"));
    assertNull(SimulationFormLogic.speedMessage("500"));
    assertMessage(SimulationFormLogic.speedMessage("0"), "Speed multiplier", "1", "500");
    assertMessage(SimulationFormLogic.speedMessage("501"), "Speed multiplier");
    assertMessage(SimulationFormLogic.speedMessage("2.5"), "Speed multiplier", "whole number");
  }

  @Test
  void theIntervalIsBetween1And5InStepsOfOneTenth() {
    for (String ok : new String[] {"1.0", "1", "5.0", "5", "2.3", "1.50"}) {
      assertNull(SimulationFormLogic.intervalMessage(ok), ok);
    }
    assertMessage(SimulationFormLogic.intervalMessage("0.9"), "interval", "1.0", "5.0");
    assertMessage(SimulationFormLogic.intervalMessage("5.1"), "interval");
    assertMessage(SimulationFormLogic.intervalMessage("1.25"), "interval", "one decimal");
    assertMessage(SimulationFormLogic.intervalMessage("1,5"), "interval", "decimal point");
    assertMessage(SimulationFormLogic.intervalMessage(""), "interval");
  }

  @Test
  void everyMultiplierIsBetween05And2InStepsOfOneTenthAndNamesItsMachine() {
    for (String machine : SimulationFormLogic.MACHINES) {
      for (String ok : new String[] {"0.5", "2.0", "2", "1.3"}) {
        assertNull(SimulationFormLogic.multiplierMessage(machine, ok), machine + " " + ok);
      }
      for (String bad : new String[] {"0.4", "2.1", "1.05", "abc", "", "-1"}) {
        assertMessage(SimulationFormLogic.multiplierMessage(machine, bad), machine, "0.5", "2.0");
      }
    }
  }

  @Test
  void theTotalDurationHasToBeBetweenOneMinuteAnd365Days() {
    assertMessage(SimulationFormLogic.durationMessage("0", "0", "0"), "between 1 minute", "365 days");
    assertNull(SimulationFormLogic.durationMessage("0", "0", "1"));
    assertNull(SimulationFormLogic.durationMessage("365", "0", "0"));
    assertMessage(SimulationFormLogic.durationMessage("365", "0", "1"), "365 days");
    assertMessage(SimulationFormLogic.durationMessage("365", "1", "0"), "365 days");
    // while a part is invalid the part's own message is shown, not this one
    assertNull(SimulationFormLogic.durationMessage("366", "0", "0"));
    assertNull(SimulationFormLogic.durationMessage("x", "0", "0"));
  }

  @Test
  void theFormIsValidOnlyIfEveryFieldIs() {
    assertTrue(SimulationFormLogic.isFormValid("0", "2", "30", "2", "1.0", ones()));
    assertTrue(SimulationFormLogic.isFormValid("365", "0", "0", "500", "5.0", ones()));
    assertFalse(SimulationFormLogic.isFormValid("0", "0", "0", "2", "1.0", ones()));
    assertFalse(SimulationFormLogic.isFormValid("0", "2", "30", "0", "1.0", ones()));
    assertFalse(SimulationFormLogic.isFormValid("0", "2", "30", "2", "1.25", ones()));
    assertFalse(SimulationFormLogic.isFormValid("0", "24", "30", "2", "1.0", ones()));
    for (int i = 0; i < 6; i++) {
      List<String> m = ones();
      m.set(i, "2.1");
      assertFalse(SimulationFormLogic.isFormValid("0", "2", "30", "2", "1.0", m), "machine " + i);
    }
    assertFalse(SimulationFormLogic.isFormValid("0", "2", "30", "2", "1.0", null));
    assertFalse(SimulationFormLogic.isFormValid("0", "2", "30", "2", "1.0",
        new ArrayList<>(Arrays.asList("1.0", "1.0"))));
  }

  @Test
  void theMachinesAreInProcessOrder() {
    assertEquals(Arrays.asList("SortingLine01", "VacuumGripper02", "ConveyorBelt01",
        "VacuumGripper01", "MultiProcessing01", "HighBay01"),
        Arrays.asList(SimulationFormLogic.MACHINES));
  }

  // --- durations ------------------------------------------------------------------------------

  @Test
  void theDurationsOfTheDefaults() {
    long total = SimulationFormLogic.totalMinutes(0, 2, 30);
    assertEquals(150L, total);
    assertEquals(4500L, SimulationFormLogic.realSeconds(total, 2));
    assertEquals("150 min (2 h 30 min)", SimulationFormLogic.formatMinutes(total));
    assertEquals("4500 s (1 h 15 min 0 s)", SimulationFormLogic.formatSeconds(4500));
  }

  @Test
  void theRealDurationFollowsTheSpeedMultiplier() {
    assertEquals(180L, SimulationFormLogic.realSeconds(150, 50));
    assertEquals(18L, SimulationFormLogic.realSeconds(150, 500));
    assertEquals(9000L, SimulationFormLogic.realSeconds(150, 1));
    assertEquals(1L, SimulationFormLogic.realSeconds(1, 60));
    assertEquals(0L, SimulationFormLogic.realSeconds(150, 0));
    assertEquals("180 s (3 min 0 s)", SimulationFormLogic.formatSeconds(180));
  }

  @Test
  void durationsAreFormattedWithoutLocaleOrRegex() {
    assertEquals("5 min", SimulationFormLogic.formatMinutes(5));
    assertEquals("60 min (1 h)", SimulationFormLogic.formatMinutes(60));
    assertEquals("61 min (1 h 1 min)", SimulationFormLogic.formatMinutes(61));
    assertEquals("1440 min (1 d 0 h)", SimulationFormLogic.formatMinutes(1440));
    assertEquals("525600 min (365 d 0 h)", SimulationFormLogic.formatMinutes(365L * 1440));
    assertEquals("45 s", SimulationFormLogic.formatSeconds(45));
    assertEquals("60 s (1 min 0 s)", SimulationFormLogic.formatSeconds(60));
    assertEquals("3600 s (1 h 0 min 0 s)", SimulationFormLogic.formatSeconds(3600));
    assertEquals("90061 s (1 d 1 h 1 min 1 s)", SimulationFormLogic.formatSeconds(90061));
    assertEquals("0 s", SimulationFormLogic.formatSeconds(0));
  }

  @Test
  void theDurationTextShowsBothDurationsOrTheReason() {
    assertEquals("Simulated duration T = 150 min (2 h 30 min), real duration = 4500 s (1 h 15 min 0 s)",
        SimulationFormLogic.durationText("0", "2", "30", "2"));
    assertTrue(SimulationFormLogic.durationText("0", "2", "30", "50").contains("180 s (3 min 0 s)"));
    assertTrue(SimulationFormLogic.durationText("0", "99", "30", "2").contains("Hours"));
    assertTrue(SimulationFormLogic.durationText("0", "0", "0", "2").contains("between 1 minute"));
    assertTrue(SimulationFormLogic.durationText("0", "2", "30", "0").contains("Speed multiplier"));
  }

  @Test
  void theFirstProblemIsTheFirstInvalidFieldInOrder() {
    assertEquals("", SimulationFormLogic.firstProblem("0", "2", "30", "2", "1.0", ones()));
    assertMessage(SimulationFormLogic.firstProblem("0", "24", "30", "x", "1.0", ones()), "Hours");
    List<String> m = ones();
    m.set(5, "2.1");
    assertMessage(SimulationFormLogic.firstProblem("0", "2", "30", "2", "1.0", m), "HighBay01", "0.5", "2.0");
    assertMessage(SimulationFormLogic.firstProblem("0", "0", "0", "2", "1.0", ones()), "between 1 minute");
    assertNotNull(SimulationFormLogic.firstProblem("0", "2", "30", "2", "1.0", null));
  }

  @Test
  void theDefaultsAreTheSrsDefaults() {
    assertEquals("0", SimulationFormLogic.DEFAULT_DAYS);
    assertEquals("2", SimulationFormLogic.DEFAULT_HOURS);
    assertEquals("30", SimulationFormLogic.DEFAULT_MINUTES);
    assertEquals("2", SimulationFormLogic.DEFAULT_SPEED);
    assertEquals("1.0", SimulationFormLogic.DEFAULT_INTERVAL);
    assertEquals("1.0", SimulationFormLogic.DEFAULT_MULTIPLIER);
  }
}
