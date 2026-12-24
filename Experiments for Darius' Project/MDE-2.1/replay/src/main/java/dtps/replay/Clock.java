package dtps.replay;

import java.time.Duration;

/** A monotonic clock. */
interface Clock {

  long nanoTime();

  /** Returns once {@link #nanoTime()} has reached the deadline; at once if it already has. */
  void sleepUntil(long deadlineNanos) throws InterruptedException;

  static Clock system() {
    return new Clock() {
      @Override
      public long nanoTime() {
        return System.nanoTime();
      }

      @Override
      public void sleepUntil(long deadlineNanos) throws InterruptedException {
        long remaining = deadlineNanos - System.nanoTime();
        while (remaining > 0) {
          Thread.sleep(Duration.ofNanos(remaining));
          remaining = deadlineNanos - System.nanoTime();
        }
      }
    };
  }
}
