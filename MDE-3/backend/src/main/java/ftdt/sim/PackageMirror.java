package ftdt.sim;

/**
 * Mirrors the packages of the active run into synchronised objects for the UI (SRS SIM-8). Run
 * control drives it; the production implementation is {@link SimPackageMirror}.
 */
@jsweet.lang.Erased
public interface PackageMirror {

  /** Removes every mirrored package (at run start and at backend start-up). */
  void clear();

  /** Brings the mirrored packages up to date with the engine. */
  void sync(SimulationEngine engine);
}
