package ftdt.sim;

/** Source of real time in ms, separate from the pacing arithmetic so tests can use a fake. */
@jsweet.lang.Erased
public interface Clock {

  long nowMs();

  /** The system clock. */
  Clock SYSTEM = new Clock() {
    @Override
    public long nowMs() {
      return System.currentTimeMillis();
    }
  };
}
