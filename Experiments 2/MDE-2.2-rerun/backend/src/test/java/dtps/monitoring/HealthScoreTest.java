/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

class HealthScoreTest {

  private static final LocalDate TODAY = LocalDate.of(2026, 3, 15);

  private static HealthScore.Machine maintained(int daysAgo, int dueInDays, boolean inError) {
    return new HealthScore.Machine(TODAY.minusDays(daysAgo).toString(), TODAY.plusDays(dueInDays).toString(),
        inError);
  }

  private static int of(HealthScore.Machine... machines) {
    return HealthScore.of(List.of(machines), TODAY);
  }

  @Test
  void scoresTheRemainingShareOfTheInterval() {
    assertEquals(67, of(maintained(10, 20, false)));
    assertEquals(100, of(maintained(0, 30, false)));
    assertEquals(0, of(maintained(30, 0, false)));
    assertEquals(50, of(maintained(5, 5, false)));
  }

  @Test
  void clampsToTheRange() {
    assertEquals(0, of(maintained(40, -10, false)));
    assertEquals(100, of(maintained(-5, 20, false)));
  }

  @Test
  void ignoresMachinesWithoutTwoDatesInOrder() {
    assertEquals(-1, of());
    assertEquals(-1, of(new HealthScore.Machine("Never", "Unknown", true),
        new HealthScore.Machine("Never", "2026-04-01", false),
        new HealthScore.Machine("2026-03-01", "Unknown", false),
        new HealthScore.Machine("2026-03-01", "2026-03-01", false),
        new HealthScore.Machine("2026-03-02", "2026-03-01", false)));
    assertEquals(67, of(new HealthScore.Machine("Never", "Unknown", false), maintained(10, 20, false)));
  }

  @Test
  void isTheRoundedMeanOfTheMachineScores() {
    assertEquals(84, of(maintained(10, 20, false), maintained(0, 30, false))); // (67 + 100) / 2 = 83.5
  }

  @Test
  void capsAMachineInError() {
    assertEquals(25, of(maintained(10, 20, true)));
    assertEquals(10, of(maintained(27, 3, true)));
    assertEquals(63, of(maintained(10, 20, true), maintained(0, 30, false))); // (25 + 100) / 2 = 62.5
  }
}
