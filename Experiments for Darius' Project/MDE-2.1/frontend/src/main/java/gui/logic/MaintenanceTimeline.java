/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/**
 * The simulated hourly throughput and error rate of one machine in one month (SRS SCH-9, step 5) and the
 * best and second-best maintenance hour (step 6). Hour {@code h} is the hour of day {@code h mod 24} of
 * day {@code h ÷ 24 + 1}. The offset and the noises come from {@link TimelineRandom}, seeded by machine
 * line index, year and month, so a machine and month always give the same values. The month number in
 * the throughput is the calendar month, 1 to 12. The error rate is in percent; the score uses it as a
 * fraction (Interpretation I-27). Plain Java that also runs in the browser.
 */
public class MaintenanceTimeline {

  private final int year;
  private final int month;
  private final int offset;
  private final int hours;
  private final double[] throughput;
  private final double[] errorRate;
  private int best = -1;
  private int second = -1;

  /** Computes the timeline; the machine is its index in line order, 0 to 5. */
  public MaintenanceTimeline(int lineIndex, int year, int month) {
    this.year = year;
    this.month = month;
    this.hours = ScheduleDates.daysInMonth(year, month) * 24;
    this.throughput = new double[hours];
    this.errorRate = new double[hours];
    TimelineRandom random = new TimelineRandom(seed(lineIndex, year, month));
    this.offset = (int) (random.next() % 30);
    for (int h = 0; h < hours; h++) {
      int hourOfDay = h % 24;
      double throughputNoise = (random.next() % 101) - 50;
      double errorNoise = (random.next() % 1001) / 1000.0 - 0.5;
      throughput[h] = Math.max(0, baseThroughput(hourOfDay) + offset + 3 * month + throughputNoise);
      errorRate[h] = Math.max(0, baseErrorRate(hourOfDay) + 0.1 * (offset % 5) + errorNoise);
    }
    findBest();
  }

  /** {@code (line index + 1) × 100000000 + year × 100 + month}. */
  public static double seed(int lineIndex, int year, int month) {
    return (lineIndex + 1) * 100000000.0 + year * 100.0 + month;
  }

  /** The throughput base of an hour of day: 60, 140, 180 or 100. */
  public static int baseThroughput(int hourOfDay) {
    if (hourOfDay < 6) {
      return 60;
    }
    if (hourOfDay < 12) {
      return 140;
    }
    return hourOfDay < 18 ? 180 : 100;
  }

  /** The error rate base in percent of an hour of day: 2, 1 or 1.5. */
  public static double baseErrorRate(int hourOfDay) {
    if (hourOfDay < 6) {
      return 2;
    }
    return hourOfDay < 18 ? 1 : 1.5;
  }

  /** The two lowest scores in one pass; equal scores keep the earlier hour first (strict comparisons). */
  private void findBest() {
    for (int h = 0; h < hours; h++) {
      double score = score(h);
      if (best < 0 || score < score(best)) {
        second = best;
        best = h;
      } else if (second < 0 || score < score(second)) {
        second = h;
      }
    }
  }

  public int getYear() {
    return year;
  }

  public int getMonth() {
    return month;
  }

  /** The machine offset, 0 to 29. */
  public int getOffset() {
    return offset;
  }

  /** The number of hours: 24 times the days of the month. */
  public int getHours() {
    return hours;
  }

  public double throughputAt(int hour) {
    return throughput[hour];
  }

  /** The error rate of an hour in percent. */
  public double errorRateAt(int hour) {
    return errorRate[hour];
  }

  /** Throughput × (1 + error rate ÷ 100). */
  public double score(int hour) {
    return throughput[hour] * (1 + errorRate[hour] / 100);
  }

  /** The hour with the lowest score. */
  public int getBestHour() {
    return best;
  }

  /** The hour with the next lowest score. */
  public int getSecondHour() {
    return second;
  }

  public static int hourOfDay(int hour) {
    return hour % 24;
  }

  /** The day of the month, from 1. */
  public static int dayOf(int hour) {
    return (int) Math.floor(hour / 24.0) + 1;
  }
}
