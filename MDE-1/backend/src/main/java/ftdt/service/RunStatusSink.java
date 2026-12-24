/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import ftdt.sim.PackageSnapshot;
import ftdt.sim.RunProgress;
import ftdt.sim.TwinSnapshot;
import java.util.List;

/** Where the run controller publishes its state; the production sink is the service singleton. */
@jsweet.lang.Erased
public interface RunStatusSink {

  /** Shows the reason of a rejected command (SIM-3). */
  void setStatusMessage(String message);

  /** A run was accepted and stored: shows it active and clears the status message. */
  void runStarted(long runId, long totalSimSeconds);

  /** The progress and the live statistics of the active run (SIM-7). */
  void progress(RunProgress progress);

  /** The run ended: shows no active run and remembers the run as the last ended one. */
  void runEnded(long runId);

  /** The most recent packages of the active run (SIM-8); the default ignores them. */
  default void packages(List<PackageSnapshot> snapshots) {
  }

  /** Removes all shown packages, at start-up and at the start of a run (SIM-8). */
  default void clearPackages() {
  }

  /** The simulated twins of the active run in process order (MON-5); the default ignores them. */
  default void twins(List<TwinSnapshot> snapshots) {
  }

  /** Sets the simulated twins back and removes their samples, at the start of a run. */
  default void resetTwins() {
  }
}
