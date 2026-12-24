package dtps.replay;

import java.util.List;
import java.util.function.Consumer;

/**
 * Publishes a recording with its recorded spacing. Message i is due at
 * pass start + (receive time i - receive time of line 1); absolute due times avoid drift.
 */
public final class Replayer {

  private final List<Message> messages;
  private final MessageSink sink;
  private final Clock clock;
  private final Consumer<String> log;

  /** Start of the current pass on the clock; moved back when the sink was unavailable. */
  private long passStart;

  public Replayer(List<Message> messages, MessageSink sink, Clock clock, Consumer<String> log) {
    if (messages.isEmpty()) {
      throw new IllegalArgumentException("nothing to replay");
    }
    this.messages = messages;
    this.sink = sink;
    this.clock = clock;
    this.log = log;
  }

  /**
   * Publishes one pass, or pass after pass if {@code loop} is set (then it only ends by interrupt).
   * Between passes it waits the "seconds since the previous message" of line 1.
   *
   * @return the number of messages published in the single pass
   */
  public int run(boolean loop) throws InterruptedException {
    passStart = clock.nanoTime();
    for (long pass = 1; ; pass++) {
      for (Message message : messages) {
        publish(message);
      }
      log.accept("Pass " + pass + " finished: published " + messages.size() + " messages");
      if (!loop) {
        return messages.size();
      }
      passStart += offset(messages.get(messages.size() - 1)) + nanos(messages.get(0).sincePrevious());
    }
  }

  private void publish(Message message) throws InterruptedException {
    long due = passStart + offset(message);
    clock.sleepUntil(due);
    boolean failed = false;
    while (true) {
      try {
        sink.publish(message);
        break;
      } catch (RuntimeException e) {
        if (!failed) {
          log.accept("Publishing failed, retrying: " + e.getMessage());
          failed = true;
        }
        sink.recover();
      }
    }
    if (failed) {
      // Keep the recorded spacing from here on instead of catching up in a burst.
      passStart += Math.max(0, clock.nanoTime() - due);
      log.accept("Publishing resumed");
    }
  }

  private long offset(Message message) {
    return nanos(message.receiveTime() - messages.get(0).receiveTime());
  }

  private static long nanos(double seconds) {
    return Math.max(0, Math.round(seconds * 1_000_000_000d));
  }
}
