package dtps.ingest;

import java.util.OptionalInt;

/** Counts consecutive reconnect attempts (REL-2, interpretation I-12). */
final class ReconnectPolicy {

  private final int maxAttempts;
  private int attempts;

  ReconnectPolicy(int maxAttempts) {
    this.maxAttempts = maxAttempts;
  }

  /** The number of the attempt to make after a failed or lost connection, empty if none is left. */
  synchronized OptionalInt nextAttempt() {
    if (attempts >= maxAttempts) {
      return OptionalInt.empty();
    }
    return OptionalInt.of(++attempts);
  }

  /** A successful connection starts the count again. */
  synchronized void connected() {
    attempts = 0;
  }
}
