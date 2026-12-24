package ftdt.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

class ReplayRunnerTest {

  private static final long SEC = 1_000_000_000L;

  /** Clock that only moves when the runner (or a sink) sleeps. */
  static final class FakeClock implements ReplayClock {
    long now = 5_000_000_000L; // arbitrary start
    int sleeps;
    long slept;

    @Override
    public long nanoTime() {
      return now;
    }

    @Override
    public void sleepNanos(long nanos) {
      sleeps++;
      slept += nanos;
      now += nanos;
    }
  }

  /** Sink that records (message, time) and may be slow or failing. */
  static class FakeSink implements MessageSink {
    final FakeClock clock;
    final List<ReplayMessage> got = new ArrayList<>();
    final List<Long> times = new ArrayList<>();
    final long start;
    long extraNanosForIndex = -1; // slow publish for the nth successful publish
    long extraNanos;
    int failFromAttempt = -1; // attempts numbered from 0
    int failCount;
    int attempts;

    FakeSink(FakeClock clock) {
      this.clock = clock;
      this.start = clock.now;
    }

    @Override
    public void publish(ReplayMessage m) throws Exception {
      int attempt = attempts++;
      if (failFromAttempt >= 0 && attempt >= failFromAttempt
          && attempt < failFromAttempt + failCount) {
        throw new IOException("broker down");
      }
      if (got.size() == extraNanosForIndex) {
        clock.now += extraNanos; // publishing takes long
      }
      got.add(m);
      times.add(clock.now - start);
    }
  }

  private static ReplayMessage msg(String topic, double delay) {
    return new ReplayMessage(topic, "{\"value\": 1}", false, delay);
  }

  private static List<ReplayMessage> sample() {
    return Arrays.asList(msg("a", 7.0), msg("b", 0.5), msg("c", 1.0), msg("d", 0.25));
  }

  @Test
  void publishesInFileOrderWithRecordedContent() throws Exception {
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);
    new ReplayRunner(sample(), sink, clock, 1, p -> { }).run();
    assertEquals(4, sink.got.size());
    assertEquals("a", sink.got.get(0).topic());
    assertEquals("b", sink.got.get(1).topic());
    assertEquals("c", sink.got.get(2).topic());
    assertEquals("d", sink.got.get(3).topic());
    assertEquals("{\"value\": 1}", sink.got.get(0).payload());
  }

  @Test
  void firstMessageHasNoDelayAndOthersFollowRecordedSpacing() throws Exception {
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);
    new ReplayRunner(sample(), sink, clock, 1, p -> { }).run();
    assertEquals(Arrays.asList(0L, SEC / 2, SEC / 2 + SEC, SEC / 2 + SEC + SEC / 4), sink.times);
  }

  @Test
  void passesFollowEachOtherWithoutGap() throws Exception {
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);
    List<Long> passes = new ArrayList<>();
    new ReplayRunner(sample(), sink, clock, 3, passes::add).run();
    assertEquals(Arrays.asList(1L, 2L, 3L), passes);
    assertEquals(12, sink.got.size());
    // last message of pass 1 and first message of pass 2 are published at the same instant
    assertEquals(sink.times.get(3), sink.times.get(4));
    assertEquals(sink.times.get(7), sink.times.get(8));
    // pass 2 spacing equals pass 1 spacing
    long pass = sink.times.get(3);
    assertEquals(sink.times.get(1) + pass, (long) sink.times.get(5));
  }

  @Test
  void onePassOfRecordingTakesTheRecordedDuration() throws Exception {
    List<ReplayMessage> rows = ReplayFile.read(RecordingPath.find());
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);
    new ReplayRunner(rows, sink, clock, 1, p -> { }).run();
    assertEquals(31911, sink.got.size());
    double expected = 0;
    for (int i = 1; i < rows.size(); i++) {
      expected += rows.get(i).delaySeconds();
    }
    long last = sink.times.get(sink.times.size() - 1);
    // no accumulated rounding or drift: within one microsecond per message
    assertEquals(expected, last / 1e9, 0.04);
    assertEquals(226.3, last / 1e9, 0.5);
  }

  @Test
  void slowPublishDoesNotShiftLaterTargets() throws Exception {
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);
    sink.extraNanosForIndex = 1; // publishing "b" takes 3 s although "c" is due after 1 more s
    sink.extraNanos = 3 * SEC;
    new ReplayRunner(sample(), sink, clock, 1, p -> { }).run();
    // b is due at 0.5 s and finishes at 3.5 s (stamped after the delay); c is overdue and goes
    // out at once, d is back on the absolute schedule: 0.5 + 1.0 + 0.25 s
    assertEquals(SEC / 2 + 3 * SEC, (long) sink.times.get(1));
    assertEquals(SEC / 2 + 3 * SEC, (long) sink.times.get(2));
    assertEquals(SEC / 2 + 3 * SEC, (long) sink.times.get(3)); // d (1.75 s) is overdue too
  }

  @Test
  void scheduleIsMetAgainAfterASlowPublish() throws Exception {
    List<ReplayMessage> msgs = Arrays.asList(msg("a", 0), msg("b", 1.0), msg("c", 1.0),
        msg("d", 1.0), msg("e", 1.0));
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);
    sink.extraNanosForIndex = 1; // b takes 1.5 s extra
    sink.extraNanos = SEC + SEC / 2;
    new ReplayRunner(msgs, sink, clock, 1, p -> { }).run();
    assertEquals(Arrays.asList(0L, 2 * SEC + SEC / 2, 2 * SEC + SEC / 2, 3 * SEC, 4 * SEC),
        sink.times);
  }

  @Test
  void retryKeepsEveryMessageExactlyOnce() throws Exception {
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);
    sink.failFromAttempt = 2; // third attempt fails (message "c"), for three attempts
    sink.failCount = 3;
    new ReplayRunner(sample(), sink, clock, 1, p -> { }).run();
    List<String> topics = new ArrayList<>();
    for (ReplayMessage m : sink.got) {
      topics.add(m.topic());
    }
    assertEquals(Arrays.asList("a", "b", "c", "d"), topics);
    // one sleep per failed attempt plus the pacing sleeps before b, c and d
    assertEquals(3 + 3, clock.sleeps);
  }

  @Test
  void noBurstAfterRecovery() throws Exception {
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);
    sink.failFromAttempt = 1; // "b" fails for 10 attempts = 10 s of outage
    sink.failCount = 10;
    new ReplayRunner(sample(), sink, clock, 1, p -> { }).run();
    long b = sink.times.get(1);
    assertTrue(b >= 10 * SEC, "b published after the outage: " + b);
    // c and d keep their recorded spacing after b instead of being sent back to back
    assertEquals(b + SEC, (long) sink.times.get(2));
    assertEquals(b + SEC + SEC / 4, (long) sink.times.get(3));
  }

  @Test
  void stopEndsTheRun() throws Exception {
    FakeClock clock = new FakeClock();
    final ReplayRunner[] holder = new ReplayRunner[1];
    FakeSink sink = new FakeSink(clock) {
      @Override
      public void publish(ReplayMessage m) throws Exception {
        super.publish(m);
        if (got.size() == 2) {
          holder[0].stop();
        }
      }
    };
    holder[0] = new ReplayRunner(sample(), sink, clock, 1_000_000L, p -> { });
    holder[0].run();
    assertEquals(2, sink.got.size());
  }
}
