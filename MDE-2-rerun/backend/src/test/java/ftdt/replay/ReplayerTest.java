package ftdt.replay;

import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

/** The scheduling arithmetic, with a clock that only moves when it is told to. */
class ReplayerTest {

  private static final long MS = 1_000_000L;

  private static final class FakeClock implements ReplayClock {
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

  private final FakeClock clock = new FakeClock();
  private final long start = clock.now;
  /** When each message was published, in ms after the start. */
  private final List<Long> sent = new ArrayList<>();
  private final List<String> topics = new ArrayList<>();

  private static List<RecordedMessage> messages(double... gaps) {
    List<RecordedMessage> messages = new ArrayList<>();
    for (int i = 0; i < gaps.length; i++) {
      messages.add(new RecordedMessage("t" + i, "{}", 0, false, 0, gaps[i]));
    }
    return messages;
  }

  /** A sink whose publication of message number n takes the given time. */
  private MessageSink sink(long... durationsMs) {
    return message -> {
      sent.add((clock.now - start) / MS);
      topics.add(message.topic());
      int number = sent.size() - 1;
      clock.now += number < durationsMs.length ? durationsMs[number] * MS : 0;
      return false;
    };
  }

  @Test
  void waitsTheRecordedGapsButNotTheOneBeforeTheFirstLine() throws InterruptedException {
    new Replayer(clock, sink()).replay(messages(9.0, 0.5, 0.25, 1.0), 1);

    assertEquals(List.of(0L, 500L, 750L, 1750L), sent);
    assertEquals(List.of("t0", "t1", "t2", "t3"), topics);
  }

  @Test
  void slowPublishingDoesNotAddUp() throws InterruptedException {
    new Replayer(clock, sink(80, 80, 300, 0)).replay(messages(0, 0.1, 0.1, 0.1, 0.5), 1);

    // the third publication overruns the fourth slot only; the fifth is on schedule again
    assertEquals(List.of(0L, 100L, 200L, 500L, 800L), sent);
  }

  @Test
  void thePassesFollowEachOtherWithoutAPause() throws InterruptedException {
    new Replayer(clock, sink()).replay(messages(9.0, 1.0, 2.0), 3);

    assertEquals(List.of(0L, 1000L, 3000L, 3000L, 4000L, 6000L, 6000L, 7000L, 9000L), sent);
  }

  @Test
  void resumesTheSpacingAfterAnInterruption() throws InterruptedException {
    MessageSink outage = message -> {
      boolean second = message.topic().equals("t1");
      if (second) {
        clock.now += 60_000 * MS;
      }
      sent.add((clock.now - start) / MS);
      return second;
    };

    new Replayer(clock, outage).replay(messages(0, 1.0, 1.0, 1.0), 1);

    assertEquals(List.of(0L, 61_000L, 62_000L, 63_000L), sent);
  }

  @Test
  void onePassOfTheRecordingTakesAbout226Seconds() throws IOException, InterruptedException {
    List<RecordedMessage> recording = RecordingReader.read(RecordingReaderTest.RECORDING);

    new Replayer(clock, sink()).replay(recording, 1);

    assertEquals(31_911, sent.size());
    assertEquals(226_288, sent.get(sent.size() - 1), 1);
    // offsets stay those of the recorded receive times
    double recorded = recording.get(20_000).receiveTime() - recording.get(0).receiveTime();
    assertEquals(recorded * 1000, sent.get(20_000), 2);
  }
}
