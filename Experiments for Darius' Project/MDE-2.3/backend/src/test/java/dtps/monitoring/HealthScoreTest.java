package dtps.monitoring;

import dtps.monitoring.HealthScore.Maintenance;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

class HealthScoreTest {

  private static final LocalDate TODAY = LocalDate.of(2026, 3, 11);

  private static Maintenance days(int sinceLast, int untilDue, boolean error) {
    return new Maintenance(TODAY.minusDays(sinceLast).toString(), TODAY.plusDays(untilDue).toString(), error);
  }

  private static int score(Maintenance... machines) {
    return HealthScore.of(List.of(machines), TODAY);
  }

  @Test
  void isUnknownWithoutUsableDates() {
    assertEquals(-1, score());
    assertEquals(-1, score(new Maintenance("Never", "Unknown", false),
        new Maintenance("Never", "2026-04-01", false),
        new Maintenance("2026-03-01", "Unknown", true),
        new Maintenance("2026-03-01", "2026-03-01", false),
        new Maintenance("2026-03-05", "2026-03-01", false)));
  }

  @Test
  void scoresTheRemainingShareRounded() {
    assertEquals(67, score(days(10, 20, false)));
    assertEquals(100, score(days(0, 20, false)));
    assertEquals(0, score(days(20, 0, false)));
    assertEquals(0, score(days(40, -10, false)), "overdue is clamped");
    assertEquals(100, score(days(-5, 20, false)), "a future last maintenance is clamped");
  }

  @Test
  void capsAMachineInError() {
    assertEquals(25, score(days(10, 20, true)));
    assertEquals(10, score(days(18, 2, true)), "a lower score stays");
  }

  @Test
  void isTheRoundedMeanOfTheScoredMachines() {
    // 67 and 100: 83.5 rounds to 84; the machine without dates does not take part
    assertEquals(84, score(days(10, 20, false), days(0, 20, false), new Maintenance("Never", "Unknown", true)));
  }
}
