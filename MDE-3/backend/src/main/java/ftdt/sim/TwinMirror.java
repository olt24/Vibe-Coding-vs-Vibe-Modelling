package ftdt.sim;

/**
 * Mirrors the simulated machines into synchronised objects for the UI (SRS MON-5, MON-3). Run
 * control drives it; the production implementation is {@link SimulatedTwinMirror}.
 */
@jsweet.lang.Erased
public interface TwinMirror {

  /**
   * Makes sure the six simulated twins exist in process order in their initial state and removes
   * all simulated activity samples (at run start and at backend start-up).
   */
  void reset();

  /**
   * Brings the simulated twins up to date and writes the activity samples that are due.
   *
   * @param nowRealMs the real time in ms; one sample per machine is written for each second
   */
  void sync(TwinSource source, long nowRealMs);
}
