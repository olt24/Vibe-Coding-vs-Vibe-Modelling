package ftdt.sim;

/** Where run control writes its status; the production sink is the SimulationService singleton. */
@jsweet.lang.Erased
public interface RunStatusSink {

  /** Makes the status visible. The sink may keep the object, so the controller passes a copy. */
  void publish(RunStatus status);

  /** Forget what was written before, so the next publish writes every attribute. */
  default void invalidate() {
  }
}
