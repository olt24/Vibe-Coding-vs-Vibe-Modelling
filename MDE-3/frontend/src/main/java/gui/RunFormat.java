package gui;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Texts of the run list and the run results page (SRS ANA-1, ANA-3). Plain static code that takes
 * plain values and is transpiled by JSweet: no exceptions, no integer division, no
 * <code>String.format</code>, no streams. Every list it returns is new.
 */
public final class RunFormat {

  private static final String[] PROCESS_ORDER = SimulationFormRules.MACHINES;

  private RunFormat() {
  }

  // ------------------------------------------------------------------ list row

  /**
   * "s = 20, g = 1.5, 1 machines with m ≠ 1.0": the speed, the interval and the number of
   * multipliers that are not 1.0 (compared as tenths, so rounding never makes 1.0 differ).
   */
  public static String summary(int speed, double interval, List<Double> multipliers) {
    return "s = " + speed + ", g = " + SimulationFormRules.oneDecimal(interval) + ", "
        + machinesChanged(multipliers) + " machines with m ≠ 1.0";
  }

  /** How many of the multipliers are not 1.0. */
  public static int machinesChanged(List<Double> multipliers) {
    int n = 0;
    if (multipliers != null) {
      for (int i = 0; i < multipliers.size(); i++) {
        Double m = multipliers.get(i);
        if (m == null || Math.floor(m.doubleValue() * 10.0 + 0.5) != 10.0) {
          n++;
        }
      }
    }
    return n;
  }

  /** The real duration in ms as "5 min 36 s", or "36 s" below one minute. */
  public static String durationText(long ms) {
    double seconds = Math.floor((ms < 0 ? 0 : ms) / 1000.0);
    double minutes = Math.floor(seconds / 60.0);
    long rest = (long) (seconds - minutes * 60.0);
    if (minutes < 1) {
      return rest + " s";
    }
    return (long) minutes + " min " + rest + " s";
  }

  /** "2026-11-25 18:50:38" from the fields of the time. */
  public static String startText(LocalDateTime t) {
    if (t == null) {
      return "-";
    }
    LocalDateTime local = localParts(t);
    return local.getYear() + "-" + two(local.getMonthValue()) + "-" + two(local.getDayOfMonth())
        + " " + two(local.getHour()) + ":" + two(local.getMinute()) + ":" + two(local.getSecond());
  }

  /**
   * The stored start time is a clock reading of the server, but the transpiled LocalDateTime
   * reads the fields of a date in UTC while the date was parsed as local time, which shows the
   * time shifted by the zone offset. In the browser the date is therefore shifted back first, so
   * that the fields read the same clock time as the run name. On the JVM the value is unchanged.
   */
  @jsweet.lang.Replace("return new Date(t.getTime() - t.getTimezoneOffset() * 60000);")
  static LocalDateTime localParts(LocalDateTime t) {
    return t;
  }

  private static String two(int value) {
    return value < 10 ? "0" + value : String.valueOf(value);
  }

  // ------------------------------------------------------------------ results page

  /** The parameters of a run: T, s, g and the six multipliers by machine name. */
  public static List<String> parameterLines(long totalMinutes, int speed, double interval,
      List<Double> multipliers) {
    List<String> lines = new ArrayList<String>();
    lines.add("Simulated duration T: " + totalMinutes + " minutes");
    lines.add("Speed multiplier s: " + speed);
    lines.add("Package generation interval g: " + SimulationFormRules.oneDecimal(interval)
        + " minutes");
    for (int i = 0; i < PROCESS_ORDER.length; i++) {
      double m = multipliers != null && i < multipliers.size() && multipliers.get(i) != null
          ? multipliers.get(i).doubleValue() : 1.0;
      lines.add(PROCESS_ORDER[i] + " multiplier m: " + SimulationFormRules.oneDecimal(m));
    }
    return lines;
  }

  /** Energy per package: total divided by the generated packages, 0 if none was generated. */
  public static double energyPerPackage(double totalEnergy, int generated) {
    return generated <= 0 ? 0.0 : totalEnergy / generated;
  }

  /** The stored results of Table 4.3 of a run. */
  public static List<String> resultLines(int expected, int generated, int estimatedThroughput,
      double realThroughput, int estimatedTimePerPackage, double realTimePerPackage,
      List<Integer> packagesPerHour, double totalEnergy) {
    List<String> lines = new ArrayList<String>();
    lines.add("Expected packages: " + expected);
    lines.add("Generated packages: " + generated);
    lines.add("Estimated throughput: " + estimatedThroughput + " packages/h");
    lines.add("Real throughput: " + SimulationFormRules.oneDecimal(realThroughput)
        + " packages/h");
    lines.add("Estimated time per package: " + estimatedTimePerPackage + " min");
    lines.add("Real time per package: " + SimulationFormRules.oneDecimal(realTimePerPackage)
        + " min");
    lines.add("Packages per hour: " + joined(packagesPerHour));
    lines.add("Total energy: " + SimulationFormRules.oneDecimal(totalEnergy) + " Wh");
    lines.add("Energy per package: "
        + SimulationFormRules.oneDecimal(energyPerPackage(totalEnergy, generated)) + " Wh");
    return lines;
  }

  /** "36, 34, 16", or "-" for no entry. */
  public static String joined(List<Integer> values) {
    if (values == null || values.size() == 0) {
      return "-";
    }
    String text = "";
    for (int i = 0; i < values.size(); i++) {
      text = text + (i > 0 ? ", " : "") + values.get(i);
    }
    return text;
  }

  /** "SortingLine01: energy 12.5 Wh, overheating 0, processed steps 86". */
  public static String machineLine(String machine, double energy, int overheating, int steps) {
    return machine + ": energy " + SimulationFormRules.oneDecimal(energy) + " Wh, overheating "
        + overheating + ", processed steps " + steps;
  }

  /** The index of the machine in process order, or the number of machines if it is unknown. */
  public static int machineIndex(String machine) {
    for (int i = 0; i < PROCESS_ORDER.length; i++) {
      if (PROCESS_ORDER[i].equals(machine)) {
        return i;
      }
    }
    return PROCESS_ORDER.length;
  }

  /** What the page says for results that are not stored (interpretation 17). */
  public static String unavailableNote() {
    return "Completed packages, packages per colour and the average lead time are not stored "
        + "for finished runs.";
  }
}
