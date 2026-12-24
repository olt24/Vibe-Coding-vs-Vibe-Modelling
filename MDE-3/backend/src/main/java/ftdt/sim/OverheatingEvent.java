package ftdt.sim;

/** One overheating event (SRS MOD-6): which machine and when, in simulated ms. */
@jsweet.lang.Erased
public final class OverheatingEvent {

  private final int machine;
  private final long timeMs;

  OverheatingEvent(int machine, long timeMs) {
    this.machine = machine;
    this.timeMs = timeMs;
  }

  /** Machine index in process order. */
  public int machine() {
    return machine;
  }

  public String machineName() {
    return SimConstants.MACHINES.get(machine);
  }

  public long timeMs() {
    return timeMs;
  }

  @Override
  public String toString() {
    return machineName() + " overheated at " + timeMs + " ms";
  }
}
