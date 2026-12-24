/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import dtps.monitoring.HealthScore.Maintenance;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import java.time.LocalDate;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

class HealthScoreTest {

  private static final LocalDate TODAY = LocalDate.of(2026, 3, 15);

  /** A machine maintained {@code elapsed} days ago with an interval of {@code interval} days. */
  private static Maintenance maintained(int elapsed, int interval, boolean inError) {
    LocalDate last = TODAY.minusDays(elapsed);
    return new Maintenance(last.toString(), last.plusDays(interval).toString(), inError);
  }

  @ParameterizedTest
  @CsvSource({
      "0,30,100", "10,30,67", "15,30,50", "20,30,33", "30,30,0", "45,30,0", // clamped below
      "-5,30,100", // maintained in the future: clamped above
      "1,8,88", "7,8,13", // 87.5 and 12.5 round up
      "100,365,73", "1,1,0"})
  void scoresAMachine(int elapsed, int interval, int score) {
    assertEquals(score, HealthScore.of(List.of(maintained(elapsed, interval, false)), TODAY));
  }

  @Test
  void aMachineInErrorScoresAtMost25() {
    assertEquals(25, HealthScore.of(List.of(maintained(10, 30, true)), TODAY));
    assertEquals(10, HealthScore.of(List.of(maintained(27, 30, true)), TODAY));
  }

  @Test
  void theHealthScoreIsTheRoundedMeanOfTheMachineScores() {
    assertEquals(59, HealthScore.of(List.of(maintained(10, 30, false), maintained(15, 30, false)), TODAY));
    // the cap applies to the machine, not to the mean: (25 + 100) / 2 = 62.5
    assertEquals(63, HealthScore.of(List.of(maintained(10, 30, true), maintained(0, 30, false)), TODAY));
  }

  @Test
  void onlyMachinesWithTwoDatesAndDueAfterLastCount() {
    List<Maintenance> unusable = List.of(
        new Maintenance("Never", "Unknown", false),
        new Maintenance("Never", "2026-04-01", false),
        new Maintenance("2026-03-01", "Unknown", false),
        new Maintenance("2026-03-01", "2026-03-01", false),
        new Maintenance("2026-03-02", "2026-03-01", false),
        new Maintenance("01.03.2026", "2026-04-01", false),
        new Maintenance("2026-02-30", "2026-04-01", false),
        new Maintenance(null, null, true));

    assertEquals(-1, HealthScore.of(unusable, TODAY));
    assertEquals(-1, HealthScore.of(List.of(), TODAY));
    var mixed = new java.util.ArrayList<>(unusable);
    mixed.add(maintained(10, 30, false));
    assertEquals(67, HealthScore.of(mixed, TODAY));
  }
}
