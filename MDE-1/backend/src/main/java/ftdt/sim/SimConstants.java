/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

/**
 * Constants of SRS Table 1.3 under their exact SRS names. Time constants are simulated
 * milliseconds; {@link #OVERHEAT_TIMEOUT} and {@link #RESTART_TIME} are divided by the machine
 * speed multiplier where they are used.
 */
public final class SimConstants {

  /** Power of a simulated machine in a wait state, in W. */
  public static final double IDLE_ENERGY_USAGE = 24;
  /** Power of a simulated machine during an activity, in W. */
  public static final double ACTIVE_ENERGY_USAGE = 120;
  /** Power while restarting after overheating, in W. */
  public static final double RESTART_ENERGY_USAGE = 60;
  /** Overheating starts when a heat level exceeds this value. */
  public static final int HEAT_THRESHOLD = 20;
  /** Every heat level drops by 1 at each multiple of this period (simulated ms). */
  public static final long COOLING_INTERVAL_MS = 180_000;
  /** Length of the overheated phase at 0 W (simulated ms, divided by the multiplier). */
  public static final long OVERHEAT_TIMEOUT = 30_000;
  /** Length of the restart phase (simulated ms, divided by the multiplier). */
  public static final long RESTART_TIME = 5_000;
  /** Most recent packages shown in package tracking. */
  public static final int MAX_PACKETS = 100;
  /** Stored runs used per prediction. */
  public static final int K = 5;
  /** Candidate parameter sets per optimization request. */
  public static final int PREDICTION_RANDOM_SAMPLES = 1000;

  private SimConstants() {
  }
}
