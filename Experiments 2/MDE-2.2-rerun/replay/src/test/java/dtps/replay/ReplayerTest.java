package dtps.replay;

import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class ReplayerTest {

  private static final long MS = 1_000_000;

  /** Time only advances by sleeping, publishing delays and recovery. */
  private static final class FakeClock implements Clock {
    long now = 5_000 * MS;

    @Override
    public long nanoTime() {
      return now;
    }

    @Override
    public void sleepUntil(long nanoTime) {
      now = Math.max(now, nanoTime);
    }
  }

  private static final class Stop extends Error {
  }

  /** Records "topic@milliseconds since construction". */
  private static final class FakeSink implements MessageSink {
    final FakeClock clock;
    final long origin;
    final List<String> published = new ArrayList<>();
    int stopAfter = Integer.MAX_VALUE;
    int slowAttempt = -1;
    int failFrom = -1;
    int failures = 0;
    int attempts = 0;

    FakeSink(FakeClock clock) {
      this.clock = clock;
      this.origin = clock.now;
    }

    @Override
    public void publish(Message message) {
      int attempt = attempts++;
      if (attempt >= failFrom && failFrom >= 0 && failures > 0) {
        failures--;
        throw new IllegalStateException("broker gone");
      }
      published.add(message.topic() + "@" + (clock.now - origin) / MS);
      if (attempt == slowAttempt) {
        clock.now += 150 * MS;
      }
      if (published.size() >= stopAfter) {
        throw new Stop();
      }
    }

    @Override
    public void recover() {
      clock.now += 1000 * MS;
    }
  }

  private static final List<Message> MESSAGES = List.of(
      message("a", 100.0, 0.5),
      message("b", 100.1, 0.1),
      message("c", 100.4, 0.3),
      message("d", 100.5, 0.1));

  private final FakeClock clock = new FakeClock();
  private final FakeSink sink = new FakeSink(clock);
  private final Replayer replayer = new Replayer(MESSAGES, sink, clock, line -> { });

  private static Message message(String topic, double time, double gap) {
    return new Message(topic, new byte[0], 0, false, time, gap);
  }

  @Test
  void singlePassKeepsOrderAndSpacingAndReportsTheCount() throws InterruptedException {
    assertEquals(4, replayer.run(false));
    assertEquals(List.of("a@0", "b@100", "c@400", "d@500"), sink.published);
  }

  @Test
  void repeatsAfterTheGapOfLineOne() {
    sink.stopAfter = 9;

    assertThrows(Stop.class, () -> replayer.run(true));
    assertEquals(List.of("a@0", "b@100", "c@400", "d@500",
        "a@1000", "b@1100", "c@1400", "d@1500", "a@2000"), sink.published);
  }

  @Test
  void aLateMessageDoesNotShiftLaterOnes() throws InterruptedException {
    sink.slowAttempt = 0;

    replayer.run(false);

    assertEquals(List.of("a@0", "b@150", "c@400", "d@500"), sink.published);
  }

  @Test
  void retriesTheSameMessageAndKeepsSpacingAfterAnOutage() throws InterruptedException {
    sink.failFrom = 1;
    sink.failures = 3;

    assertEquals(4, replayer.run(false));
    assertEquals(List.of("a@0", "b@3100", "c@3400", "d@3500"), sink.published);
  }
}
