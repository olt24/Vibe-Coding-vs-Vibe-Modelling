/* (c) https://github.com/MontiCore/monticore */

package dtps.schedules;

import dtps.RepeatUnit;

import java.time.DateTimeException;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.Optional;

/**
 * The unlimited series of a schedule in wall-clock time, with the date rules of the calendar (I-4,
 * I-6): occurrence k is counted from the start; a month or year interval takes the last day of a
 * month that is shorter. There is no occurrence after the year 9999.
 */
@jsweet.lang.Erased
public record OccurrenceSeries(LocalDateTime start, int every, RepeatUnit unit) {

  private static final int LAST_YEAR = 9999;

  /** The latest occurrence at or before a moment; none if the series starts after it. */
  public Optional<LocalDateTime> latestAtOrBefore(LocalDateTime moment) {
    return start.isAfter(moment) ? Optional.empty() : occurrence(indexAtOrBefore(moment));
  }

  /** The earliest occurrence after a moment. */
  public Optional<LocalDateTime> earliestAfter(LocalDateTime moment) {
    return start.isAfter(moment) ? Optional.of(start) : occurrence(indexAtOrBefore(moment) + 1);
  }

  /** The index of the latest occurrence at or before a moment that is not before the start. */
  private long indexAtOrBefore(LocalDateTime moment) {
    // close to the answer; the clamping of short months is settled by the two loops
    long index = Math.max(0, step().between(start, moment) / every - 1);
    while (index > 0 && !isAtOrBefore(index, moment)) {
      index--;
    }
    while (isAtOrBefore(index + 1, moment)) {
      index++;
    }
    return index;
  }

  private boolean isAtOrBefore(long index, LocalDateTime moment) {
    return occurrence(index).map(at -> !at.isAfter(moment)).orElse(false);
  }

  private ChronoUnit step() {
    return switch (unit) {
      case HOURS -> ChronoUnit.HOURS;
      case DAYS -> ChronoUnit.DAYS;
      case WEEKS -> ChronoUnit.WEEKS;
      case MONTHS -> ChronoUnit.MONTHS;
      case YEARS -> ChronoUnit.YEARS;
    };
  }

  private Optional<LocalDateTime> occurrence(long index) {
    try {
      LocalDateTime at = start.plus(Math.multiplyExact(index, (long) every), step());
      return at.getYear() > LAST_YEAR ? Optional.empty() : Optional.of(at);
    } catch (DateTimeException | ArithmeticException e) {
      return Optional.empty();
    }
  }
}
