/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/**
 * The simulated throughput and error rate of a machine for every hour of a month, and the best
 * hours for maintenance in it (SCH-9, steps 5 and 6, I-27). The random numbers are Park-Miller in
 * {@code double}, the same on the JVM and in the browser. JSweet-safe.
 */
public class Timeline {

  private static final double MULTIPLIER = 48271;
  private static final double MODULUS = 2147483647.0;

  private final int year;
  private final int month;
  private double state;

  /** The machine's offset of the month, 0 to 29. */
  public int offset;
  /** Workpieces per hour, for each hour from the first day's 00:00. */
  public double[] throughput;
  /** Error rate in %, for the same hours. */
  public double[] errorRate;

  /** @param machine the position of the machine in line order, 0 to 5 */
  public Timeline(int machine, int year, int month) {
    this.year = year;
    this.month = month;
    this.state = (machine + 1) * 100000000.0 + year * 100 + month;
    offset = (int) (draw() % 30);
    int hours = CalendarDates.daysInMonth(year, month) * 24;
    throughput = new double[hours];
    errorRate = new double[hours];
    for (int i = 0; i < hours; i++) {
      int hour = i % 24;
      double noise = draw() % 101 - 50;
      throughput[i] = Math.max(0, base(hour) + offset + 3 * month + noise);
      double errorNoise = (draw() % 1001) / 1000 - 0.5;
      errorRate[i] = Math.max(0, errorBase(hour) + 0.1 * (offset % 5) + errorNoise);
    }
  }

  /** The timeline of a machine for the month of a date {@code yyyy-MM-dd}. */
  public static Timeline of(String machineKey, String date) {
    int machine = 0;
    for (int i = 0; i < ScheduleMachines.KEYS.length; i++) {
      if (ScheduleMachines.KEYS[i].equals(machineKey)) {
        machine = i;
      }
    }
    return new Timeline(machine, RunForm.wholeNumber(date.substring(0, 4)),
        RunForm.wholeNumber(date.substring(5, 7)));
  }

  private double draw() {
    state = (state * MULTIPLIER) % MODULUS;
    return state;
  }

  private static double base(int hour) {
    return hour < 6 ? 60 : hour < 12 ? 140 : hour < 18 ? 180 : 100;
  }

  private static double errorBase(int hour) {
    return hour < 6 ? 2 : hour < 18 ? 1 : 1.5;
  }

  public int hours() {
    return throughput.length;
  }

  /** The lower, the better the hour for maintenance. */
  public double score(int index) {
    return throughput[index] * (1 + errorRate[index] / 100);
  }

  /** The hours with the lowest and the next lowest score; ties go to the earlier hour. */
  public int[] bestHours() {
    int best = -1;
    int second = -1;
    for (int i = 0; i < hours(); i++) {
      if (best < 0 || score(i) < score(best)) {
        second = best;
        best = i;
      } else if (second < 0 || score(i) < score(second)) {
        second = i;
      }
    }
    return new int[] {best, second};
  }

  public int day(int index) {
    return (int) Math.floor(index / 24.0) + 1;
  }

  public String date(int index) {
    return CalendarDates.date(year, month, day(index));
  }

  /** The hour as a range, {@code 03:00-04:00} with a dash. */
  public String range(int index) {
    return two(index % 24) + ":00\u2013" + two((index % 24 + 1) % 24) + ":00";
  }

  private static String two(int value) {
    return value < 10 ? "0" + value : "" + value;
  }

  /** A rate in % with two decimals, rounded half up. */
  public static String percent(double rate) {
    int hundredths = (int) Math.floor(rate * 100 + 0.5);
    return (int) Math.floor(hundredths / 100.0) + "." + two(hundredths % 100) + " %";
  }

  /** The description of the best (rank 0) or second-best (rank 1) hour. */
  public static String line(String machineKey, String date, int rank) {
    Timeline timeline = of(machineKey, date);
    int hour = timeline.bestHours()[rank];
    return (rank == 0 ? "Best hour: " : "Second-best hour: ") + timeline.date(hour) + ", " + timeline.range(hour)
        + ", throughput " + (int) timeline.throughput[hour] + " pkg/h, error rate "
        + percent(timeline.errorRate[hour]);
  }

  /** The draft that applying the best (rank 0) or second-best (rank 1) hour records. */
  public static String draft(String machineKey, String date, int rank) {
    Timeline timeline = of(machineKey, date);
    int hour = timeline.bestHours()[rank];
    return "Draft: " + ScheduleMachines.displayName(machineKey) + ", " + timeline.date(hour) + " "
        + timeline.range(hour);
  }

  /** The month and machine a timeline is shown for. */
  public static String title(String machineKey, String date) {
    return ScheduleCalendar.title(RunForm.wholeNumber(date.substring(0, 4)),
        RunForm.wholeNumber(date.substring(5, 7))) + ", " + ScheduleMachines.displayName(machineKey);
  }
}
