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
class RunRequestTest {

  private static List<Double> ones() {
    return Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
  }

  private static RunParameters p(int d, int h, int m, int s, double g) {
    return new RunParameters(d, h, m, s, g, ones());
  }

  private static RunParameters withMultiplier(int index, double value) {
    List<Double> m = new ArrayList<>(ones());
    m.set(index, value);
    return new RunParameters(0, 2, 30, 2, 1.0, m);
  }

  @Test
  void theDefaultsAreValid() {
    assertNull(RunRequest.validate(p(0, 2, 30, 2, 1.0)));
  }

  @Test
  void theBoundariesAreValid() {
    assertNull(RunRequest.validate(p(0, 0, 1, 1, 1.0)), "1 minute, s = 1, g = 1.0");
    assertNull(RunRequest.validate(p(365, 0, 0, 500, 5.0)), "365 days, s = 500, g = 5.0");
    assertNull(RunRequest.validate(p(0, 23, 59, 2, 2.5)));
    assertNull(RunRequest.validate(withMultiplier(0, 0.5)));
    assertNull(RunRequest.validate(withMultiplier(5, 2.0)));
  }

  @Test
  void durationLimits() {
    assertNotNull(RunRequest.validate(p(0, 0, 0, 2, 1.0)), "0 minutes");
    assertNotNull(RunRequest.validate(p(365, 0, 1, 2, 1.0)), "365 days and 1 minute");
    assertNotNull(RunRequest.validate(p(366, 0, 0, 2, 1.0)));
    assertNotNull(RunRequest.validate(p(-1, 2, 0, 2, 1.0)));
  }

  @Test
  void hoursAndMinutesRanges() {
    assertNotNull(RunRequest.validate(p(0, 24, 0, 2, 1.0)));
    assertNotNull(RunRequest.validate(p(0, -1, 5, 2, 1.0)));
    assertNotNull(RunRequest.validate(p(0, 1, 60, 2, 1.0)));
    assertNotNull(RunRequest.validate(p(0, 1, -1, 2, 1.0)));
  }

  @Test
  void speedRange() {
    assertNotNull(RunRequest.validate(p(0, 2, 30, 0, 1.0)));
    assertNotNull(RunRequest.validate(p(0, 2, 30, 501, 1.0)));
    assertNotNull(RunRequest.validate(p(0, 2, 30, -5, 1.0)));
  }

  @Test
  void intervalRangeAndDecimals() {
    assertNotNull(RunRequest.validate(p(0, 2, 30, 2, 0.9)));
    assertNotNull(RunRequest.validate(p(0, 2, 30, 2, 5.1)));
    assertNotNull(RunRequest.validate(p(0, 2, 30, 2, 5.5)));
    assertNotNull(RunRequest.validate(p(0, 2, 30, 2, 1.25)), "two decimals");
    assertNotNull(RunRequest.validate(p(0, 2, 30, 2, Double.NaN)));
    assertNull(RunRequest.validate(p(0, 2, 30, 2, 1.1)));
    assertNull(RunRequest.validate(p(0, 2, 30, 2, 2.3)));
    assertNull(RunRequest.validate(p(0, 2, 30, 2, 4.9)));
  }

  @Test
  void everyMultiplierIsChecked() {
    for (int i = 0; i < 6; i++) {
      String low = RunRequest.validate(withMultiplier(i, 0.4));
      String high = RunRequest.validate(withMultiplier(i, 2.1));
      String decimals = RunRequest.validate(withMultiplier(i, 1.05));
      assertNotNull(low);
      assertNotNull(high);
      assertNotNull(decimals);
      assertTrue(low.contains(SimConstants.MACHINES.get(i)), low);
    }
    assertNull(RunRequest.validate(withMultiplier(3, 1.7)));
    assertNull(RunRequest.validate(withMultiplier(3, 0.7)));
  }

  @Test
  void theReasonNamesTheProblem() {
    assertTrue(RunRequest.validate(p(0, 2, 30, 501, 1.0)).contains("speed"));
    assertTrue(RunRequest.validate(p(0, 2, 30, 2, 5.5)).contains("interval"));
    assertTrue(RunRequest.validate(p(0, 0, 0, 2, 1.0)).contains("duration"));
    assertEquals(null, RunRequest.validate(p(1, 0, 0, 10, 3.0)));
  }
}
