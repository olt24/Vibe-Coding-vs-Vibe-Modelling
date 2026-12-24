package gui.logic;

import java.util.ArrayList;
import java.util.List;

/**
 * The simulated hourly throughput of a machine in a month and the two best hours for maintenance in it (SCH-9,
 * steps 5 and 6, interpretation I-27). The values are made up: they come from a pseudo-random generator seeded
 * with the machine and the month. Plain Java that JSweet can transpile, with the same numbers on the JVM.
 */
public class Timeline {

  private static final double MULTIPLIER = 48271;
  private static final double MODULUS = 2147483647;
  /** 100 % in thousandths of a percent. */
  private static final int WHOLE = 100000;

  /** One hour of the month. */
  public static class Hour {
    public int day;
    /** 0 to 23 */
    public int hour;
    public int throughput;
    /** The error rate in thousandths of a percent, so that all arithmetic stays whole. */
    public int errorMilliPercent;

    public Hour(int day, int hour, int throughput, int errorMilliPercent) {
      this.day = day;
      this.hour = hour;
      this.throughput = throughput;
      this.errorMilliPercent = errorMilliPercent;
    }

    /** The throughput times one plus the error rate, times 100,000; the lower, the better for maintenance. */
    public int score() {
      return throughput * (WHOLE + errorMilliPercent);
    }
  }

  public int year;
  public int month;
  /** The hours of the month in order. */
  public List<Hour> hours = new ArrayList<>();
  /** The hour with the lowest score, the earlier of equal ones. */
  public Hour best;
  /** The hour with the next lowest score. */
  public Hour second;

  /** The state of the generator, a whole number below {@link #MODULUS}. */
  private double state;

  private Timeline(int line, int year, int month) {
    this.year = year;
    this.month = month;
    state = (line + 1) * 100000000.0 + year * 100 + month;
    int offset = draw(30);
    for (int day = 1; day <= CalendarMath.daysInMonth(year, month); day++) {
      for (int hour = 0; hour < 24; hour++) {
        int throughputNoise = draw(101) - 50;
        // thousandths of a percentage point
        int errorNoise = draw(1001) - 500;
        int throughput = baseThroughput(hour) + offset + 3 * month + throughputNoise;
        int error = baseError(hour) + 100 * (offset % 5) + errorNoise;
        add(new Hour(day, hour, Math.max(0, throughput), Math.max(0, error)));
      }
    }
  }

  /**
   * @param scheduleKey the schedule key of a machine
   * @param month       {@code yyyy-MM}
   * @return the timeline, or null for an unknown machine or a text that is no month
   */
  public static Timeline of(String scheduleKey, String month) {
    int line = ScheduleInput.machineKeys().indexOf(scheduleKey);
    CalendarMath.Day first = month == null ? null : CalendarMath.parseDate(month + "-01");
    return line < 0 || first == null ? null : new Timeline(line, first.year, first.month);
  }

  public String date(Hour hour) {
    return CalendarMath.formatDate(year, month, hour.day);
  }

  /** The date and the hour from its start to its end, such as {@code 2027-03-29, 23:00\u201300:00}. */
  public String when(Hour hour) {
    return date(hour) + ", " + CalendarMath.formatTime(hour.hour * 60) + "\u2013"
        + CalendarMath.formatTime((hour.hour + 1) % 24 * 60);
  }

  public String describe(Hour hour) {
    return when(hour) + ": throughput " + hour.throughput + ", error rate " + percent(hour.errorMilliPercent);
  }

  /** Thousandths of a percent as a percentage with three decimals. */
  public static String percent(int milliPercent) {
    return milliPercent / 1000 + "." + ("" + (1000 + milliPercent % 1000)).substring(1) + " %";
  }

  private void add(Hour hour) {
    hours.add(hour);
    // only a lower score displaces an earlier hour
    if (best == null || hour.score() < best.score()) {
      second = best;
      best = hour;
    } else if (second == null || hour.score() < second.score()) {
      second = hour;
    }
  }

  /** The next number of the Park\u2013Miller generator, taken modulo the bound. */
  private int draw(int bound) {
    state = (state * MULTIPLIER) % MODULUS;
    return (int) (state % bound);
  }

  private static int baseThroughput(int hour) {
    if (hour < 6) {
      return 60;
    }
    if (hour < 12) {
      return 140;
    }
    return hour < 18 ? 180 : 100;
  }

  private static int baseError(int hour) {
    if (hour < 6) {
      return 2000;
    }
    return hour < 18 ? 1000 : 1500;
  }
}
