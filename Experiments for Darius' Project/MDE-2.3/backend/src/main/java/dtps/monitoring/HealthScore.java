package dtps.monitoring;

import dtps.DtpsConstants;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.OptionalLong;

/** The health score of MON-6 (SRS). */
public final class HealthScore {

  public static final int UNKNOWN = -1;

  /**
   * @param lastMaintenance {@code yyyy-MM-dd} or any other text for "no date"
   * @param maintenanceDue  {@code yyyy-MM-dd} or any other text for "no date"
   */
  public record Maintenance(String lastMaintenance, String maintenanceDue, boolean inError) {
  }

  private HealthScore() {
  }

  /** The rounded mean of the machine scores, over the machines with dates and due after last. */
  public static int of(List<Maintenance> machines, LocalDate today) {
    long sum = 0;
    int scored = 0;
    for (Maintenance machine : machines) {
      OptionalLong score = score(machine, today);
      if (score.isPresent()) {
        sum += score.getAsLong();
        scored++;
      }
    }
    return scored == 0 ? UNKNOWN : (int) Math.round((double) sum / scored);
  }

  private static OptionalLong score(Maintenance machine, LocalDate today) {
    LocalDate last;
    LocalDate due;
    try {
      last = LocalDate.parse(machine.lastMaintenance());
      due = LocalDate.parse(machine.maintenanceDue());
    } catch (DateTimeParseException e) {
      return OptionalLong.empty();
    }
    if (!due.isAfter(last)) {
      return OptionalLong.empty();
    }
    double elapsed = (double) ChronoUnit.DAYS.between(last, today) / ChronoUnit.DAYS.between(last, due);
    long score = Math.max(0, Math.min(100, Math.round(100 * (1 - elapsed))));
    return OptionalLong.of(machine.inError() ? Math.min(score, DtpsConstants.ERROR_STATE_SCORE_CAP) : score);
  }
}
