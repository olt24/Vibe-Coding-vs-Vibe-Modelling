/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

/** One overheating of a simulated machine (SRS MOD-6): which machine and when. */
@jsweet.lang.Erased
public final class OverheatingEvent {

  private final int machine;
  private final String machineName;
  private final long timeMs;

  OverheatingEvent(int machine, String machineName, long timeMs) {
    this.machine = machine;
    this.machineName = machineName;
    this.timeMs = timeMs;
  }

  /** The index of the machine in process order. */
  public int getMachine() {
    return machine;
  }

  public String getMachineName() {
    return machineName;
  }

  /** The simulated time of the event in ms. */
  public long getTimeMs() {
    return timeMs;
  }
}
