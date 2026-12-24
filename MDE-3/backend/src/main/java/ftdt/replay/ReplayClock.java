package ftdt.replay;

/** Time source of the replay, replaceable so that tests run without waiting. */
@jsweet.lang.Erased
public interface ReplayClock {

  /** A monotonic time in nanoseconds. */
  long nanoTime();

  /** Waits for the given number of nanoseconds. */
  void sleepNanos(long nanos) throws InterruptedException;

  /** The real clock. */
  ReplayClock SYSTEM = new ReplayClock() {
    @Override
    public long nanoTime() {
      return System.nanoTime();
    }

    @Override
    public void sleepNanos(long nanos) throws InterruptedException {
      if (nanos > 0) {
        Thread.sleep(nanos / 1_000_000L, (int) (nanos % 1_000_000L));
      }
    }
  };
}
