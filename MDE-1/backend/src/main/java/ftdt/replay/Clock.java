/* (c) https://github.com/MontiCore/monticore */

package ftdt.replay;

/** Time source of the player; a fake one makes pacing testable without waiting. */
@jsweet.lang.Erased
public interface Clock {

  /** A monotonic time in nanoseconds; only differences are meaningful. */
  long nanoTime();

  /** Waits for the given number of nanoseconds. */
  void sleepNanos(long nanos) throws InterruptedException;
}
