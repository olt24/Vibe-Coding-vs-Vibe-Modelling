package ftdt.sim;

/** Validation of run parameters against the ranges of SRS Table 3.2 (SIM-1, SIM-3). */
@jsweet.lang.Erased
public final class RunRequest {

  public static final int MAX_DAYS = 365;
  public static final long MAX_MINUTES = 365L * 1440L;

  private RunRequest() {
  }

  /**
   * @return the reason the parameters are rejected, or null if they are valid
   */
  public static String validate(RunParameters p) {
    if (p.simulationDays() < 0 || p.simulationDays() > MAX_DAYS) {
      return "Days must be between 0 and 365.";
    }
    if (p.simulationHours() < 0 || p.simulationHours() > 23) {
      return "Hours must be between 0 and 23.";
    }
    if (p.simulationMinutes() < 0 || p.simulationMinutes() > 59) {
      return "Minutes must be between 0 and 59.";
    }
    long total = p.totalMinutes();
    if (total < 1) {
      return "The simulated duration must be at least 1 minute.";
    }
    if (total > MAX_MINUTES) {
      return "The simulated duration must not exceed 365 days.";
    }
    if (p.speedMultiplier() < 1 || p.speedMultiplier() > 500) {
      return "The speed multiplier must be between 1 and 500.";
    }
    if (!inRangeWithOneDecimal(p.packageGenerationInterval(), 1.0, 5.0)) {
      return "The package generation interval must be between 1.0 and 5.0 minutes with one decimal.";
    }
    for (int i = 0; i < SimConstants.MACHINES.size(); i++) {
      if (!inRangeWithOneDecimal(p.machinePowerMultipliers().get(i), 0.5, 2.0)) {
        return "The multiplier of " + SimConstants.MACHINES.get(i)
            + " must be between 0.5 and 2.0 with one decimal.";
      }
    }
    return null;
  }

  static boolean inRangeWithOneDecimal(double value, double min, double max) {
    if (Double.isNaN(value) || value < min - 1e-9 || value > max + 1e-9) {
      return false;
    }
    return Math.abs(value * 10 - Math.rint(value * 10)) < 1e-6;
  }
}
