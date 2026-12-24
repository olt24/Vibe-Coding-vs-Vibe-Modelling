package dtps.schedules;

import dtps.RepeatUnit;

import java.time.Duration;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.time.temporal.ChronoUnit;
import java.util.Optional;

/**
 * The occurrences of a schedule without the two-year limit of the calendar, with its date rules (SCH-8,
 * interpretations I-4, I-6 and I-7): occurrence k is the start plus k intervals in local wall time, months and
 * years counted from the start, a day the target month lacks becoming its last one. There are no occurrences
 * after the year 9999.
 */
public final class OccurrenceSeries {

  private static final int LAST_YEAR = 9999;
  private static final long MONTHS_PER_YEAR = 12;

  private final LocalDateTime start;
  private final long every;
  private final RepeatUnit unit;

  /** @param every the number of units between two occurrences, at least 1 */
  public OccurrenceSeries(LocalDateTime start, int every, RepeatUnit unit) {
    this.start = start;
    this.every = every;
    this.unit = unit;
  }

  /** The latest occurrence that is not after the time, if the series has begun by then. */
  public Optional<LocalDateTime> latestAtOrBefore(LocalDateTime time) {
    return start.isAfter(time) ? Optional.empty() : Optional.of(occurrence(lastIndex(time)));
  }

  /** The earliest occurrence after the time. */
  public Optional<LocalDateTime> firstAfter(LocalDateTime time) {
    if (start.isAfter(time)) {
      return Optional.of(start);
    }
    long next = lastIndex(time) + 1;
    // far beyond the last year, and beyond what a date can hold
    if (monthly() && next * monthsPerStep() > (LAST_YEAR + 1) * MONTHS_PER_YEAR) {
      return Optional.empty();
    }
    LocalDateTime found = occurrence(next);
    return found.getYear() > LAST_YEAR ? Optional.empty() : Optional.of(found);
  }

  /** The index of the latest occurrence not after the time, which must not lie before the start. */
  private long lastIndex(LocalDateTime time) {
    if (!monthly()) {
      return Duration.between(start, time).toMinutes() / (every * minutesPerUnit());
    }
    long index = ChronoUnit.MONTHS.between(YearMonth.from(start), YearMonth.from(time)) / monthsPerStep();
    // in the month of the time the occurrence can still be to come
    return occurrence(index).isAfter(time) ? index - 1 : index;
  }

  private LocalDateTime occurrence(long index) {
    // plusMonths counted from the start keeps its day where the target month has it
    return monthly()
        ? start.plusMonths(index * monthsPerStep())
        : start.plusMinutes(index * every * minutesPerUnit());
  }

  private boolean monthly() {
    return unit == RepeatUnit.MONTHS || unit == RepeatUnit.YEARS;
  }

  private long monthsPerStep() {
    return unit == RepeatUnit.YEARS ? every * MONTHS_PER_YEAR : every;
  }

  private long minutesPerUnit() {
    if (unit == RepeatUnit.HOURS) {
      return 60;
    }
    return unit == RepeatUnit.DAYS ? 1440 : 7 * 1440;
  }
}
