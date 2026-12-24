package ftdt.ingest;

/**
 * Counters of the message ingestion: processed (applied to a twin), ignored (ignored by the
 * rules or failed) and total (all received). Thread-safe; a reading is always consistent, so
 * {@code total == processed + ignored}.
 */
@jsweet.lang.Erased
public final class IngestStats {

  private long processed;
  private long ignored;

  /** Counts one received message with the given outcome. */
  public synchronized void record(Outcome outcome) {
    if (outcome == Outcome.APPLIED) {
      processed++;
    } else {
      ignored++;
    }
  }

  /** Messages that were applied to a live twin. */
  public synchronized long processed() {
    return processed;
  }

  /** Messages that were ignored by the rules or failed. */
  public synchronized long ignored() {
    return ignored;
  }

  /** All received messages. */
  public synchronized long total() {
    return processed + ignored;
  }

  /** The log line with the current counts. */
  public synchronized String line() {
    return "Ingest counts: processed=" + processed + " ignored=" + ignored
        + " total=" + (processed + ignored);
  }
}
