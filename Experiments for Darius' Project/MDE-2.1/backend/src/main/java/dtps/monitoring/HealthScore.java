/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import dtps.DtpsConstants;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.OptionalInt;

/** The health score of the line (SRS MON-6). */
@jsweet.lang.Erased
public final class HealthScore {

  /** The score while no machine has usable maintenance dates. */
  public static final int UNKNOWN = -1;

  /** The maintenance values of a machine, as the model holds them, and whether it is in ERROR. */
  @jsweet.lang.Erased
  public record Maintenance(String lastMaintenance, String maintenanceDue, boolean inError) {
  }

  private HealthScore() {
  }

  /** The rounded mean of the scores of the machines that have one, or {@link #UNKNOWN}. */
  public static int of(List<Maintenance> machines, LocalDate today) {
    long sum = 0;
    int count = 0;
    for (Maintenance machine : machines) {
      OptionalInt score = machineScore(machine, today);
      if (score.isPresent()) {
        sum += score.getAsInt();
        count++;
      }
    }
    return count == 0 ? UNKNOWN : (int) Math.round((double) sum / count);
  }

  /**
   * round(100 * (1 - d / D)) within 0 to 100, with d days from the last maintenance to today
   * and D from it to the due date; at most ERROR_STATE_SCORE_CAP in ERROR. Empty unless both
   * values are dates (yyyy-MM-dd) with the due date after the last maintenance.
   */
  static OptionalInt machineScore(Maintenance machine, LocalDate today) {
    LocalDate last = date(machine.lastMaintenance());
    LocalDate due = date(machine.maintenanceDue());
    if (last == null || due == null || !due.isAfter(last)) {
      return OptionalInt.empty();
    }
    long interval = ChronoUnit.DAYS.between(last, due);
    long elapsed = ChronoUnit.DAYS.between(last, today);
    // one division, so that an exact half stays exact and rounds up
    long score = Math.round(100.0 * (interval - elapsed) / interval);
    score = Math.max(0, Math.min(100, score));
    if (machine.inError()) {
      score = Math.min(score, DtpsConstants.ERROR_STATE_SCORE_CAP);
    }
    return OptionalInt.of((int) score);
  }

  private static LocalDate date(String value) {
    try {
      return value == null ? null : LocalDate.parse(value);
    } catch (DateTimeParseException e) {
      return null; // Never, Unknown or anything else
    }
  }
}
