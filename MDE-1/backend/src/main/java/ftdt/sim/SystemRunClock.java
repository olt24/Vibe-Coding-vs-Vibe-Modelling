/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

/** The real clock: monotonic time from {@link System#nanoTime()}. */
@jsweet.lang.Erased
public final class SystemRunClock implements RunClock {

  @Override
  public long nowMillis() {
    return System.nanoTime() / 1_000_000L;
  }
}
