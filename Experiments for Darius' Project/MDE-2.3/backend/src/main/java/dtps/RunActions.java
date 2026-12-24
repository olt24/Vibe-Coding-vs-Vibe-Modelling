package dtps;

import dtps.commands.StartSimulation;

/**
 * What the commands of {@code SimulationService} ask of the backend. MontiGem also compiles command classes
 * into the browser application, together with everything they import, so they know runs only through this
 * class, which a browser can compile. The backend installs the implementation.
 */
public abstract class RunActions {

  private static RunActions installed;

  /** Makes these the actions of the commands. */
  public static void install(RunActions actions) {
    installed = actions;
  }

  public static RunActions installed() {
    return installed;
  }

  /** @return whether a run was created and started from the parameters of the command */
  public abstract boolean startRun(StartSimulation parameters);

  /** @return whether the run with this identifier exists, was running and is now asked to stop */
  public abstract boolean stopRun(long simulationGemId);

  /** @return whether a new run was started from the ended run with this identifier */
  public abstract boolean restartRun(long simulationGemId);
}
