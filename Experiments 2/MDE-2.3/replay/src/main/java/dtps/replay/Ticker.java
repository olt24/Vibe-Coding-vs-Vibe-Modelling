package dtps.replay;

import java.util.concurrent.TimeUnit;

/** Monotonic clock, replaceable in tests. */
public interface Ticker {

  long nanoTime();

  /** Returns at once if the time has already passed. */
  void sleepUntil(long nanoTime) throws InterruptedException;

  static Ticker system() {
    return new Ticker() {
      @Override
      public long nanoTime() {
        return System.nanoTime();
      }

      @Override
      public void sleepUntil(long nanoTime) throws InterruptedException {
        for (long left = nanoTime - System.nanoTime(); left > 0; left = nanoTime - System.nanoTime()) {
          TimeUnit.NANOSECONDS.sleep(left);
        }
      }
    };
  }
}
