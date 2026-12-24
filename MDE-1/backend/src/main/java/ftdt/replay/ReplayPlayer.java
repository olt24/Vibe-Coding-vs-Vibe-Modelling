/* (c) https://github.com/MontiCore/monticore */

package ftdt.replay;

import java.util.List;
import java.util.logging.Logger;

/**
 * Plays the recording to a sink with the recorded spacing.
 *
 * <p>Message n is due at {@code anchor + sum of the gaps of messages 1..n}, all in integer
 * nanoseconds, so neither the time spent publishing nor sleeping overshoot accumulates. The
 * player only sleeps if the due time is more than {@link #SLEEP_THRESHOLD_NANOS} away; a message
 * that is late is published at once and the following ones catch up as the recorded gaps allow.
 * The first message of every pass is published immediately.
 */
@jsweet.lang.Erased
public final class ReplayPlayer {

  /** Shorter waits are not worth a sleep. */
  static final long SLEEP_THRESHOLD_NANOS = 1_000_000L;

  /** Pause before a message is tried again after a repeated failure. */
  static final long RETRY_BACKOFF_NANOS = 100_000_000L;

  private static final Logger LOG = Logger.getLogger(ReplayPlayer.class.getName());

  private final Clock clock;
  private final MessageSink sink;

  public ReplayPlayer(Clock clock, MessageSink sink) {
    this.clock = clock;
    this.sink = sink;
  }

  /**
   * Replays the messages {@code repetitions} times and returns the number of completed passes.
   */
  public long play(List<RecordedMessage> messages, long repetitions) throws InterruptedException {
    if (messages.isEmpty()) {
      LOG.warning("The recording has no messages; nothing to replay");
      return 0;
    }
    long pass = 0;
    while (pass < repetitions) {
      pass++;
      LOG.info("Replay pass " + pass + " of " + repetitions + " (" + messages.size()
          + " messages)");
      playPass(messages);
    }
    return pass;
  }

  private void playPass(List<RecordedMessage> messages) throws InterruptedException {
    long anchor = clock.nanoTime();
    long offset = 0;
    for (int i = 0; i < messages.size(); i++) {
      RecordedMessage message = messages.get(i);
      if (i > 0) {
        offset += message.getGapNanos();
      }
      waitUntil(anchor + offset);
      anchor = publishWithRetry(message, anchor, offset);
    }
  }

  /**
   * Publishes the message, retrying it after every failure. Returns the anchor to use for the
   * rest of the pass: after an outage the schedule restarts at the retried message, so the
   * recorded gaps are applied again without a burst.
   */
  private long publishWithRetry(RecordedMessage message, long anchor, long offset)
      throws InterruptedException {
    int attempts = 0;
    long currentAnchor = anchor;
    while (true) {
      attempts++;
      try {
        sink.publish(message);
        return currentAnchor;
      } catch (PublishFailedException e) {
        LOG.warning("Publishing to " + message.getTopic() + " failed (" + e.getMessage()
            + "); waiting for the broker and trying again");
        if (attempts > 1) {
          clock.sleepNanos(RETRY_BACKOFF_NANOS);
        }
        sink.awaitConnected();
        currentAnchor = clock.nanoTime() - offset;
      }
    }
  }

  private void waitUntil(long dueNanos) throws InterruptedException {
    long remaining = dueNanos - clock.nanoTime();
    if (remaining > SLEEP_THRESHOLD_NANOS) {
      clock.sleepNanos(remaining);
    }
  }
}
