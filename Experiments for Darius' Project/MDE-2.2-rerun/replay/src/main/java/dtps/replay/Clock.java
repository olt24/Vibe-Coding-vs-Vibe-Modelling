package dtps.replay;

import java.util.concurrent.TimeUnit;

/** Monotonic time in nanoseconds. */
public interface Clock {

  long nanoTime();

  /** Returns at once if the time has already passed. */
  void sleepUntil(long nanoTime) throws InterruptedException;

  Clock SYSTEM = new Clock() {
    @Override
    public long nanoTime() {
      return System.nanoTime();
    }

    @Override
    public void sleepUntil(long nanoTime) throws InterruptedException {
      long remaining;
      while ((remaining = nanoTime - System.nanoTime()) > 0) {
        TimeUnit.NANOSECONDS.sleep(remaining);
      }
    }
  };
}
