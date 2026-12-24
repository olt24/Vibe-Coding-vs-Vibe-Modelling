package ftdt.sim;

/** A clock that only moves when a test says so. */
final class FakeRunClock implements RunClock {

  private long now = 1_000_000L;

  @Override
  public long nowMillis() {
    return now;
  }

  void advance(long millis) {
    now += millis;
  }
}
