/* (c) https://github.com/MontiCore/monticore */

package ftdt.replay;

/** The real clock: {@link System#nanoTime()} and {@link Thread#sleep(long, int)}. */
@jsweet.lang.Erased
public final class SystemClock implements Clock {

  private static final long NANOS_PER_MILLI = 1_000_000L;

  @Override
  public long nanoTime() {
    return System.nanoTime();
  }

  @Override
  public void sleepNanos(long nanos) throws InterruptedException {
    if (nanos <= 0) {
      return;
    }
    Thread.sleep(nanos / NANOS_PER_MILLI, (int) (nanos % NANOS_PER_MILLI));
  }
}
