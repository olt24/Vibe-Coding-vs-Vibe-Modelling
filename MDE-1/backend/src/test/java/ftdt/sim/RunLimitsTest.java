package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The ranges of SRS Table 3.2. */
class RunLimitsTest {

  private static List<Double> ones() {
    return new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0));
  }

  private static String check(int days, int hours, int minutes, int s, double g, List<Double> m) {
    return RunLimits.validate(days, hours, minutes, s, g, m);
  }

  private static void assertRejected(String message, String... mustContain) {
    assertNotNull(message, "expected a rejection");
    for (String part : mustContain) {
      assertTrue(message.contains(part), message + " should contain " + part);
    }
  }

  @Test
  void theDefaultsAreValid() {
    assertNull(check(0, 2, 30, 2, 1.0, ones()));
  }

  @Test
  void theDurationHasToBeBetweenOneMinuteAnd365Days() {
    assertRejected(check(0, 0, 0, 2, 1.0, ones()), "duration", "1 minute", "365 days");
    assertNull(check(0, 0, 1, 2, 1.0, ones()));
    assertNull(check(365, 0, 0, 2, 1.0, ones()));
    assertRejected(check(365, 0, 1, 2, 1.0, ones()), "duration");
    assertRejected(check(365, 1, 0, 2, 1.0, ones()), "duration");
  }

  @Test
  void theSinglePartsHaveTheirOwnRanges() {
    assertRejected(check(366, 0, 0, 2, 1.0, ones()), "simulationDays");
    assertRejected(check(-1, 1, 0, 2, 1.0, ones()), "simulationDays");
    assertRejected(check(0, 24, 0, 2, 1.0, ones()), "simulationHours", "23");
    assertRejected(check(0, -1, 5, 2, 1.0, ones()), "simulationHours");
    assertRejected(check(0, 0, 60, 2, 1.0, ones()), "simulationMinutes", "59");
    assertRejected(check(0, 1, -1, 2, 1.0, ones()), "simulationMinutes");
    assertNull(check(0, 23, 59, 2, 1.0, ones()));
    assertNull(check(365, 0, 0, 500, 5.0, ones()));
  }

  @Test
  void theSpeedMultiplierIsBetween1And500() {
    assertRejected(check(0, 1, 0, 0, 1.0, ones()), "speedMultiplier", "1", "500");
    assertRejected(check(0, 1, 0, 501, 1.0, ones()), "speedMultiplier");
    assertRejected(check(0, 1, 0, -5, 1.0, ones()), "speedMultiplier");
    assertNull(check(0, 1, 0, 1, 1.0, ones()));
    assertNull(check(0, 1, 0, 500, 1.0, ones()));
  }

  @Test
  void theGenerationIntervalIsBetween1And5InStepsOfOneTenth() {
    assertRejected(check(0, 1, 0, 2, 0.9, ones()), "packageGenerationInterval", "1.0", "5.0");
    assertRejected(check(0, 1, 0, 2, 5.1, ones()), "packageGenerationInterval");
    assertRejected(check(0, 1, 0, 2, 1.25, ones()), "packageGenerationInterval", "0.1");
    assertRejected(check(0, 1, 0, 2, Double.NaN, ones()), "packageGenerationInterval");
    assertNull(check(0, 1, 0, 2, 1.0, ones()));
    assertNull(check(0, 1, 0, 2, 5.0, ones()));
    assertNull(check(0, 1, 0, 2, 2.3, ones()));
    assertNull(check(0, 1, 0, 2, 1.1 + 1.1 + 0.1, ones())); // 2.3000000000000003
  }

  @Test
  void everyMachineMultiplierIsBetween05And2InStepsOfOneTenth() {
    String[] names = {"SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01",
        "MultiProcessing01", "HighBay01"};
    for (int i = 0; i < names.length; i++) {
      for (double bad : new double[] {0.4, 2.1, 1.05, 0.0, -1.0}) {
        List<Double> m = ones();
        m.set(i, bad);
        assertRejected(check(0, 1, 0, 2, 1.0, m), names[i], "0.5", "2.0");
      }
      for (double good : new double[] {0.5, 2.0, 1.3}) {
        List<Double> m = ones();
        m.set(i, good);
        assertNull(check(0, 1, 0, 2, 1.0, m), names[i] + " " + good);
      }
    }
  }

  @Test
  void theMultipliersHaveToBeSixAndComplete() {
    assertRejected(check(0, 1, 0, 2, 1.0, new ArrayList<>(Arrays.asList(1.0, 1.0))), "6");
    assertRejected(check(0, 1, 0, 2, 1.0, null), "6");
    List<Double> withNull = new ArrayList<>(Arrays.asList(1.0, 1.0, null, 1.0, 1.0, 1.0));
    assertRejected(check(0, 1, 0, 2, 1.0, withNull), "ConveyorBelt01", "missing");
  }

  @Test
  void theFirstProblemIsReported() {
    assertRejected(check(400, 30, 99, 0, 9.0, ones()), "simulationDays");
  }

  @Test
  void totalMinutesAddsDaysHoursAndMinutes() {
    assertEquals(1440L + 120 + 5, RunLimits.totalMinutes(1, 2, 5));
    assertEquals(365L * 1440, RunLimits.totalMinutes(365, 0, 0));
  }
}
