/* (c) https://github.com/MontiCore/monticore */

package dtps;

import java.time.DateTimeException;
import java.time.LocalDateTime;
import java.time.format.DateTimeParseException;
import java.time.temporal.ChronoUnit;
import java.util.Optional;

/**
 * The occurrences of a schedule that the transfer of maintenance dates needs (SRS SCH-8;
 * Interpretations I-4 and I-6): the latest at or before now and the earliest after now, over the
 * unlimited series. Occurrence k is the start plus k times the interval, computed from the start;
 * hours to weeks are wall-clock arithmetic (a local time has no daylight-saving shift), months and
 * years keep the day of the month and use the last day of a shorter month. Plain Java; the
 * frontend's {@code ScheduleOccurrences} follows the same rules, and a test compares them.
 */
@jsweet.lang.Erased
public final class MaintenanceDates {

  private MaintenanceDates() {
  }

  /** The start of a schedule, local time yyyy-MM-ddTHH:mm; empty if the text is none. */
  public static Optional<LocalDateTime> parseStart(String startTime) {
    if (startTime == null || startTime.length() != 16) {
      return Optional.empty();
    }
    try {
      return Optional.of(LocalDateTime.parse(startTime));
    } catch (DateTimeParseException e) {
      return Optional.empty();
    }
  }

  /** Now to the minute. */
  public static LocalDateTime minute(LocalDateTime now) {
    return now.truncatedTo(ChronoUnit.MINUTES);
  }

  /** The last occurrence at or before now; empty before the start and for an impossible series. */
  public static Optional<LocalDateTime> latestAtOrBefore(LocalDateTime start, int every, String unit,
                                                         LocalDateTime now) {
    return indexAtOrBefore(start, every, unit, minute(now)).flatMap(k -> occurrence(start, every, unit, k));
  }

  /** The first occurrence after now; the start before it; empty for an impossible series. */
  public static Optional<LocalDateTime> earliestAfter(LocalDateTime start, int every, String unit,
                                                      LocalDateTime now) {
    LocalDateTime at = minute(now);
    if (every < 1 || !known(unit)) {
      return Optional.empty();
    }
    if (start.isAfter(at)) {
      return Optional.of(start);
    }
    return indexAtOrBefore(start, every, unit, at).flatMap(k -> occurrence(start, every, unit, k + 1));
  }

  /** Occurrence k of the series, empty if it leaves the range of dates. */
  public static Optional<LocalDateTime> occurrence(LocalDateTime start, int every, String unit, long k) {
    if (every < 1 || k < 0 || !known(unit)) {
      return Optional.empty();
    }
    try {
      long stride = Math.multiplyExact((long) every, k);
      switch (unit) {
        case "hours":
          return Optional.of(start.plusMinutes(Math.multiplyExact(stride, 60L)));
        case "days":
          return Optional.of(start.plusMinutes(Math.multiplyExact(stride, 1440L)));
        case "weeks":
          return Optional.of(start.plusMinutes(Math.multiplyExact(stride, 10080L)));
        case "months":
          return Optional.of(start.plusMonths(stride));
        default:
          return Optional.of(start.plusMonths(Math.multiplyExact(stride, 12L)));
      }
    } catch (DateTimeException | ArithmeticException e) {
      return Optional.empty();
    }
  }

  private static boolean known(String unit) {
    return "hours".equals(unit) || "days".equals(unit) || "weeks".equals(unit) || "months".equals(unit)
        || "years".equals(unit);
  }

  /** The k of the last occurrence at or before now; empty before the start. */
  private static Optional<Long> indexAtOrBefore(LocalDateTime start, int every, String unit, LocalDateTime now) {
    if (every < 1 || !known(unit) || start.isAfter(now)) {
      return Optional.empty();
    }
    long k;
    if ("months".equals(unit) || "years".equals(unit)) {
      long unitMonths = (long) every * ("years".equals(unit) ? 12 : 1);
      long months = ChronoUnit.MONTHS.between(start.toLocalDate().withDayOfMonth(1), now.toLocalDate().withDayOfMonth(1));
      k = Math.max(0, months / unitMonths);
      // the guess is at most one step off, in either direction
      while (k > 0 && occurrence(start, every, unit, k).map(o -> o.isAfter(now)).orElse(true)) {
        k--;
      }
      while (occurrence(start, every, unit, k + 1).map(o -> !o.isAfter(now)).orElse(false)) {
        k++;
      }
    } else {
      long stride = (long) every * ("hours".equals(unit) ? 60L : "days".equals(unit) ? 1440L : 10080L);
      k = ChronoUnit.MINUTES.between(start, now) / stride;
    }
    return Optional.of(k);
  }
}
