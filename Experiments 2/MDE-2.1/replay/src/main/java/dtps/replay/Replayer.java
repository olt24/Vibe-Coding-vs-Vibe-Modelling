package dtps.replay;

import java.util.Objects;
import java.util.concurrent.TimeUnit;
import java.util.function.Consumer;

/**
 * Publishes a recording with its recorded spacing. Every message has an absolute deadline,
 * start of the pass plus its recorded offset, so that delays do not add up.
 */
final class Replayer {

  private static final long RETRY_DELAY_NANOS = TimeUnit.SECONDS.toNanos(1);
  /** While the reason stays the same, a failing connection is reported only this often. */
  private static final int ATTEMPTS_PER_REMINDER = 30;

  private final Recording recording;
  private final Publisher publisher;
  private final Clock clock;
  private final Consumer<String> log;

  Replayer(Recording recording, Publisher publisher, Clock clock, Consumer<String> log) {
    this.recording = recording;
    this.publisher = publisher;
    this.clock = clock;
    this.log = log;
  }

  /**
   * Replays the recording once, or endlessly if {@code loop} is set.
   *
   * @return the number of messages published; with {@code loop} the method does not return
   */
  long run(boolean loop) throws InterruptedException {
    connect();
    long published = 0;
    long passStart = clock.nanoTime();
    long pass = 1;
    while (true) {
      log.accept("Pass " + pass + " started");
      for (RecordedMessage message : recording.messages()) {
        clock.sleepUntil(passStart + message.offsetNanos());
        passStart = publish(message, passStart);
        published++;
      }
      log.accept("Pass " + pass + " ended, " + published + " messages published in total");
      if (!loop) {
        publisher.disconnect();
        return published;
      }
      passStart += recording.spanNanos() + recording.repeatDelayNanos();
      pass++;
    }
  }

  /**
   * Publishes a due message, reconnecting for as long as that fails.
   *
   * @return the start of the pass, moved by the time an outage has cost, so that the
   *     following messages keep their spacing instead of arriving as a burst
   */
  private long publish(RecordedMessage message, long passStart) throws InterruptedException {
    long start = passStart;
    while (true) {
      try {
        publisher.publish(message);
        return start;
      } catch (PublisherException e) {
        log.accept("Publishing failed, reconnecting: " + e.getMessage());
        connect();
        long late = clock.nanoTime() - (start + message.offsetNanos());
        start += Math.max(0, late);
      }
    }
  }

  private void connect() throws InterruptedException {
    String lastReason = null;
    for (long attempt = 1; ; attempt++) {
      try {
        publisher.connect();
        log.accept("Connected to the broker");
        return;
      } catch (PublisherException e) {
        if (!Objects.equals(lastReason, e.getMessage()) || attempt % ATTEMPTS_PER_REMINDER == 0) {
          log.accept("Broker not reachable (attempt " + attempt + "), retrying: " + e.getMessage());
          lastReason = e.getMessage();
        }
        clock.sleepUntil(clock.nanoTime() + RETRY_DELAY_NANOS);
      }
    }
  }
}
