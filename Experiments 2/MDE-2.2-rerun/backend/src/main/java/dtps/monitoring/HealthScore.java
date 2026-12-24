/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import dtps.Constants;
import dtps.DtpsServerApplication;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.OptionalInt;

/** The health score of MON-6. */
@jsweet.lang.Erased
public final class HealthScore {

  /** @param lastMaintenance a date or "Never"; @param maintenanceDue a date or "Unknown" */
  @jsweet.lang.Erased
  public record Machine(String lastMaintenance, String maintenanceDue, boolean inError) {
  }

  private HealthScore() {
  }

  /** The rounded mean of the machine scores, or −1 if no machine has usable maintenance dates. */
  public static int of(List<Machine> machines, LocalDate today) {
    long sum = 0;
    int scored = 0;
    for (Machine machine : machines) {
      OptionalInt score = score(machine, today);
      if (score.isPresent()) {
        sum += score.getAsInt();
        scored++;
      }
    }
    return scored == 0 ? DtpsServerApplication.UNKNOWN_HEALTH_SCORE : (int) Math.round(sum / (double) scored);
  }

  private static OptionalInt score(Machine machine, LocalDate today) {
    LocalDate last;
    LocalDate due;
    try {
      last = LocalDate.parse(machine.lastMaintenance());
      due = LocalDate.parse(machine.maintenanceDue());
    } catch (DateTimeParseException e) {
      return OptionalInt.empty();
    }
    if (!due.isAfter(last)) {
      return OptionalInt.empty();
    }
    double elapsed = ChronoUnit.DAYS.between(last, today);
    double interval = ChronoUnit.DAYS.between(last, due);
    int score = (int) Math.max(0, Math.min(100, Math.round(100 * (1 - elapsed / interval))));
    return OptionalInt.of(machine.inError() ? Math.min(score, Constants.ERROR_STATE_SCORE_CAP) : score);
  }
}
