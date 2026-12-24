/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

import ftdt.ingest.MachineCatalog;
import java.util.List;
import java.util.Locale;

/**
 * The allowed ranges of the run parameters (SRS Table 3.2). {@link #validate} returns a message
 * that names the field and its range, or null if all values are valid.
 */
@jsweet.lang.Erased
public final class RunLimits {

  public static final int MAX_DAYS = 365;
  public static final int MAX_HOURS = 23;
  public static final int MAX_MINUTES = 59;
  public static final int MIN_TOTAL_MINUTES = 1;
  public static final int MAX_TOTAL_MINUTES = 365 * 1440;
  public static final int MIN_SPEED = 1;
  public static final int MAX_SPEED = 500;
  public static final double MIN_INTERVAL = 1.0;
  public static final double MAX_INTERVAL = 5.0;
  public static final double MIN_MULTIPLIER = 0.5;
  public static final double MAX_MULTIPLIER = 2.0;

  private static final double TOLERANCE = 1e-9;

  private RunLimits() {
  }

  /** The total duration T in minutes. */
  public static long totalMinutes(int days, int hours, int minutes) {
    return days * 1440L + hours * 60L + minutes;
  }

  /**
   * Checks all parameters.
   *
   * @param machinePowerMultipliers the six multipliers in process order
   * @return null if everything is valid, otherwise the reason
   */
  public static String validate(int days, int hours, int minutes, int speedMultiplier,
      double packageGenerationInterval, List<Double> machinePowerMultipliers) {
    if (days < 0 || days > MAX_DAYS) {
      return "simulationDays must be between 0 and " + MAX_DAYS + " (was " + days + ")";
    }
    if (hours < 0 || hours > MAX_HOURS) {
      return "simulationHours must be between 0 and " + MAX_HOURS + " (was " + hours + ")";
    }
    if (minutes < 0 || minutes > MAX_MINUTES) {
      return "simulationMinutes must be between 0 and " + MAX_MINUTES + " (was " + minutes + ")";
    }
    long total = totalMinutes(days, hours, minutes);
    if (total < MIN_TOTAL_MINUTES || total > MAX_TOTAL_MINUTES) {
      return "The simulated duration must be between 1 minute and 365 days (was " + total
          + " minutes)";
    }
    if (speedMultiplier < MIN_SPEED || speedMultiplier > MAX_SPEED) {
      return "speedMultiplier must be between " + MIN_SPEED + " and " + MAX_SPEED + " (was "
          + speedMultiplier + ")";
    }
    if (!isStepOfOneTenth(packageGenerationInterval)
        || packageGenerationInterval < MIN_INTERVAL - TOLERANCE
        || packageGenerationInterval > MAX_INTERVAL + TOLERANCE) {
      return "packageGenerationInterval must be between 1.0 and 5.0 in steps of 0.1 (was "
          + format(packageGenerationInterval) + ")";
    }
    List<String> names = MachineCatalog.machineNames();
    if (machinePowerMultipliers == null || machinePowerMultipliers.size() != names.size()) {
      return "Exactly " + names.size() + " machine power multipliers are required";
    }
    for (int i = 0; i < names.size(); i++) {
      Double multiplier = machinePowerMultipliers.get(i);
      if (multiplier == null || !isStepOfOneTenth(multiplier)
          || multiplier < MIN_MULTIPLIER - TOLERANCE || multiplier > MAX_MULTIPLIER + TOLERANCE) {
        return "The power multiplier of " + names.get(i)
            + " must be between 0.5 and 2.0 in steps of 0.1 (was "
            + (multiplier == null ? "missing" : format(multiplier)) + ")";
      }
    }
    return null;
  }

  private static boolean isStepOfOneTenth(double value) {
    if (Double.isNaN(value) || Double.isInfinite(value)) {
      return false;
    }
    return Math.abs(value * 10.0 - Math.rint(value * 10.0)) < TOLERANCE * 10;
  }

  private static String format(double value) {
    return String.format(Locale.ROOT, "%s", value);
  }
}
