package ftdt.replay;

import java.util.concurrent.TimeUnit;

/** A monotonic clock, replaceable in tests. */
public interface ReplayClock {

  long nanoTime();

  /** Returns once {@link #nanoTime()} has reached the given value; immediately if it already has. */
  void sleepUntil(long nanoTime) throws InterruptedException;

  static ReplayClock system() {
    return new ReplayClock() {
      @Override
      public long nanoTime() {
        return System.nanoTime();
      }

      @Override
      public void sleepUntil(long nanoTime) throws InterruptedException {
        long remaining = nanoTime - System.nanoTime();
        while (remaining > 0) {
          TimeUnit.NANOSECONDS.sleep(remaining);
          remaining = nanoTime - System.nanoTime();
        }
      }
    };
  }
}
