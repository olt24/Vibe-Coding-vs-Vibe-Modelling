package ftdt.sim;

import jsweet.lang.Erased;

/** How far a run has to be simulated after some real time (SIM-5). */
@Erased
public final class Pacing {

  private Pacing() {
  }

  /**
   * Simulated time advances at {@code speed} times real time from 0 and stops at the end of the run.
   *
   * @return simulated milliseconds
   */
  public static long simulatedTime(long elapsedRealMs, int speed, long durationMs) {
    if (elapsedRealMs <= 0) {
      return 0;
    }
    // compared first, so that a long pause cannot overflow
    return elapsedRealMs >= durationMs / speed + 1 ? durationMs : Math.min(elapsedRealMs * speed, durationMs);
  }
}
