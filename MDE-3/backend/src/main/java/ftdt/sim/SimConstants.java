package ftdt.sim;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

/**
 * Constants of SRS Table 1.3 and the machine names of Table 1.2.
 * Names are the exact SRS identifiers. Simulated-time constants are in milliseconds
 * (OVERHEAT_TIMEOUT and RESTART_TIME are divided by the machine multiplier by the caller).
 */
@jsweet.lang.Erased
public final class SimConstants {

  /** Power of a simulated machine in a wait state, in W. */
  public static final double IDLE_ENERGY_USAGE = 24;
  /** Power of a simulated machine during an activity, in W. */
  public static final double ACTIVE_ENERGY_USAGE = 120;
  /** Power while restarting after overheating, in W. */
  public static final double RESTART_ENERGY_USAGE = 60;
  /** Overheating starts when a heat level exceeds this value. */
  public static final int HEAT_THRESHOLD = 20;
  /** Every heat level drops by 1 at each multiple of this period, in simulated ms. */
  public static final long COOLING_INTERVAL_MS = 180_000L;
  /** Length of the overheated phase at 0 W, in simulated ms at multiplier 1. */
  public static final long OVERHEAT_TIMEOUT = 30_000L;
  /** Length of the restart phase, in simulated ms at multiplier 1. */
  public static final long RESTART_TIME = 5_000L;
  /** Most recent packages shown in package tracking. */
  public static final int MAX_PACKETS = 100;
  /** Stored runs used per prediction. */
  public static final int K = 5;
  /** Candidate parameter sets per optimization request. */
  public static final int PREDICTION_RANDOM_SAMPLES = 1000;

  /** Machine names in process order (SRS Table 1.2). */
  public static final List<String> MACHINES = Collections.unmodifiableList(Arrays.asList(
      "SortingLine01",
      "VacuumGripper02",
      "ConveyorBelt01",
      "VacuumGripper01",
      "MultiProcessing01",
      "HighBay01"));

  private SimConstants() {
  }
}
