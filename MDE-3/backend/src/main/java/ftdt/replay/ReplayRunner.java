package ftdt.replay;

import java.util.List;
import java.util.function.LongConsumer;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Publishes a recording to a sink in file order, spaced by the recorded delays and scheduled
 * against absolute time (targets are {@code anchor + sum of delays}, so a slow publish never
 * shifts later messages). The recorded delay before the first message of a pass is ignored, so a
 * pass follows the previous one without a gap. A message that cannot be published is retried
 * after one second; none is skipped or repeated, and the schedule is re-anchored after an outage.
 */
@jsweet.lang.Erased
public final class ReplayRunner {

  private static final Logger LOG = Logger.getLogger(ReplayRunner.class.getName());

  /** Pause between publish attempts while the sink fails. */
  static final long RETRY_NANOS = 1_000_000_000L;

  private final List<ReplayMessage> messages;
  private final MessageSink sink;
  private final ReplayClock clock;
  private final long repetitions;
  private final LongConsumer passStart;

  private volatile boolean stopped;

  /**
   * @param passStart called with the pass number (from 1) at the start of every pass
   */
  public ReplayRunner(List<ReplayMessage> messages, MessageSink sink, ReplayClock clock,
      long repetitions, LongConsumer passStart) {
    this.messages = messages;
    this.sink = sink;
    this.clock = clock;
    this.repetitions = repetitions;
    this.passStart = passStart;
  }

  /** Asks the runner to stop before the next message. */
  public void stop() {
    stopped = true;
  }

  /** Runs all passes; returns when done, stopped or interrupted (then throws). */
  public void run() throws InterruptedException {
    long anchor = clock.nanoTime();
    long cumulative = 0;
    for (long pass = 1; pass <= repetitions && !stopped; pass++) {
      passStart.accept(pass);
      for (int i = 0; i < messages.size() && !stopped; i++) {
        ReplayMessage m = messages.get(i);
        if (i > 0) {
          cumulative += Math.round(m.delaySeconds() * 1_000_000_000.0);
        }
        long wait = anchor + cumulative - clock.nanoTime();
        if (wait > 0) {
          clock.sleepNanos(wait);
        }
        if (publishWithRetry(m)) {
          anchor = clock.nanoTime() - cumulative;
        }
      }
    }
  }

  /** Publishes one message, retrying until it succeeds; true if an outage was seen. */
  private boolean publishWithRetry(ReplayMessage m) throws InterruptedException {
    boolean outage = false;
    while (!stopped) {
      try {
        sink.publish(m);
        return outage;
      } catch (InterruptedException e) {
        throw e;
      } catch (Exception e) {
        if (!outage) {
          LOG.log(Level.WARNING, "Publishing failed, retrying every second: " + e);
          outage = true;
        }
        clock.sleepNanos(RETRY_NANOS);
      }
    }
    return outage;
  }
}
