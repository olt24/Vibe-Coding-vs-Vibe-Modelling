package dtps.replay;

import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class ReplayerTest {

  private static final long SECOND = 1_000_000_000L;
  private static final long GAP = SECOND / 2;

  /** Virtual time; interrupts the replay once it would pass the limit. */
  private static final class FakeTicker implements Ticker {
    long now = 100 * SECOND;
    long limit = Long.MAX_VALUE;

    @Override
    public long nanoTime() {
      return now;
    }

    @Override
    public void sleepUntil(long nanoTime) throws InterruptedException {
      if (nanoTime > limit) {
        throw new InterruptedException();
      }
      now = Math.max(now, nanoTime);
    }
  }

  private static final class FakePublisher implements Publisher {
    final FakeTicker ticker;
    final List<String> sent = new ArrayList<>();
    int connectFailures;
    int connects;
    int disconnects;
    String failOnceOn;
    long outage;
    String slowOn;

    FakePublisher(FakeTicker ticker) {
      this.ticker = ticker;
    }

    @Override
    public void connect() {
      connects++;
      if (connectFailures > 0) {
        connectFailures--;
        throw new IllegalStateException("unreachable");
      }
    }

    @Override
    public void publish(RecordedMessage message) {
      if (message.topic().equals(failOnceOn)) {
        failOnceOn = null;
        ticker.now += outage;
        throw new IllegalStateException("connection lost");
      }
      sent.add(message.topic() + "@" + (ticker.now - 100 * SECOND) / (SECOND / 10));
      if (message.topic().equals(slowOn)) {
        ticker.now += 3 * SECOND / 2;
      }
    }

    @Override
    public void disconnect() {
      disconnects++;
    }
  }

  /** Messages a, b, c at 0 s, 1 s and 3 s; 0.5 s between passes. Times below are in tenths of a second. */
  private static Recording recording() {
    return new Recording(List.of(message("a", 0), message("b", SECOND), message("c", 3 * SECOND)), GAP);
  }

  private static RecordedMessage message(String topic, long offset) {
    return new RecordedMessage(topic, new byte[0], 0, false, offset);
  }

  private final FakeTicker ticker = new FakeTicker();
  private final FakePublisher publisher = new FakePublisher(ticker);

  @Test
  void publishesOnePassWithRecordedSpacing() throws InterruptedException {
    long published = new Replayer(recording(), publisher, ticker, false).run();

    assertEquals(3, published);
    assertEquals(List.of("a@0", "b@10", "c@30"), publisher.sent);
    assertEquals(1, publisher.disconnects);
  }

  @Test
  void aLateMessageDoesNotMoveLaterDeadlines() throws InterruptedException {
    publisher.slowOn = "a";

    new Replayer(recording(), publisher, ticker, false).run();

    assertEquals(List.of("a@0", "b@15", "c@30"), publisher.sent);
  }

  @Test
  void repeatsAfterTheGapOfTheFirstLine() {
    ticker.limit = ticker.now + 8 * SECOND;

    assertThrows(InterruptedException.class, () -> new Replayer(recording(), publisher, ticker, true).run());

    assertEquals(List.of("a@0", "b@10", "c@30", "a@35", "b@45", "c@65", "a@70", "b@80"), publisher.sent);
  }

  @Test
  void retriesUntilTheBrokerIsReachable() throws InterruptedException {
    publisher.connectFailures = 3;

    new Replayer(recording(), publisher, ticker, false).run();

    assertEquals(4, publisher.connects);
    assertEquals(List.of("a@30", "b@40", "c@60"), publisher.sent);
  }

  @Test
  void resendsTheFailedMessageAndKeepsSpacingAfterAnOutage() throws InterruptedException {
    publisher.failOnceOn = "b";
    publisher.outage = 4 * SECOND;

    long published = new Replayer(recording(), publisher, ticker, false).run();

    // b was due at 1 s; the outage lasts 4 s and the retry pause 1 s
    assertEquals(3, published);
    assertEquals(List.of("a@0", "b@60", "c@80"), publisher.sent);
    assertEquals(2, publisher.connects);
  }

  @Test
  void onePassOfM1TakesItsRecordedDuration() throws IOException, InterruptedException {
    Recording m1 = RecordingReader.read(RecordingReaderTest.M1);
    long start = ticker.now;

    long published = new Replayer(m1, publisher, ticker, false).run();

    assertEquals(31_911, published);
    assertEquals(31_911, publisher.sent.size());
    assertEquals(226.288, (ticker.now - start) / 1e9, 0.001);
  }
}
