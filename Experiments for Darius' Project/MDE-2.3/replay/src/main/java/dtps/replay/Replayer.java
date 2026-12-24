package dtps.replay;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.List;
import java.util.concurrent.TimeUnit;

/**
 * Publishes a recording with its recorded spacing. Every message has an absolute deadline (pass start
 * plus its offset), so a late message does not delay the following ones.
 */
public final class Replayer {

  static final long RETRY_PAUSE_NANOS = TimeUnit.SECONDS.toNanos(1);

  private static final Logger LOG = LoggerFactory.getLogger(Replayer.class);

  private final Recording recording;
  private final Publisher publisher;
  private final Ticker ticker;
  private final boolean loop;
  private long passStart;

  public Replayer(Recording recording, Publisher publisher, Ticker ticker, boolean loop) {
    this.recording = recording;
    this.publisher = publisher;
    this.ticker = ticker;
    this.loop = loop;
  }

  /**
   * Replays until interrupted when looping, otherwise for one pass.
   *
   * @return the number of messages published in the single pass
   */
  public long run() throws InterruptedException {
    connect();
    List<RecordedMessage> messages = recording.messages();
    long lastOffset = messages.get(messages.size() - 1).offsetNanos();
    passStart = ticker.nanoTime();
    for (long pass = 1; ; pass++) {
      long published = 0;
      for (RecordedMessage message : messages) {
        ticker.sleepUntil(passStart + message.offsetNanos());
        publish(message);
        published++;
      }
      if (!loop) {
        publisher.disconnect();
        LOG.info("Replay finished after one pass: published {} messages", published);
        return published;
      }
      LOG.info("Pass {} finished: published {} messages", pass, published);
      passStart += lastOffset + recording.loopGapNanos();
    }
  }

  private void publish(RecordedMessage message) throws InterruptedException {
    while (true) {
      try {
        publisher.publish(message);
        return;
      } catch (RuntimeException e) {
        LOG.warn("Publishing failed, reconnecting: {}", e.toString());
        publisher.disconnect();
        pause();
        connect();
        // Count the retried message as on time. Otherwise everything that fell due while the
        // connection was down would be sent in one burst.
        passStart = ticker.nanoTime() - message.offsetNanos();
      }
    }
  }

  private void connect() throws InterruptedException {
    while (true) {
      try {
        publisher.connect();
        LOG.info("Connected to the broker");
        return;
      } catch (RuntimeException e) {
        LOG.warn("Broker not reachable, retrying: {}", e.toString());
        pause();
      }
    }
  }

  private void pause() throws InterruptedException {
    ticker.sleepUntil(ticker.nanoTime() + RETRY_PAUSE_NANOS);
  }
}
