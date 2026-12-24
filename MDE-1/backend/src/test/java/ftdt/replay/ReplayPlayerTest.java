/* (c) https://github.com/MontiCore/monticore */

package ftdt.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.junit.jupiter.api.Test;

class ReplayPlayerTest {

  private static final long MS = 1_000_000L;

  /** A clock that only moves when somebody sleeps or the sink spends time. */
  static final class FakeClock implements Clock {
    long now = 5_000_000_000L;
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

  /** Records when each message was published; selected calls fail; publishing costs time. */
  static class FakeSink implements MessageSink {
    final FakeClock clock;
    long publishCost;
    long outage;
    final Set<Integer> failingCalls = new HashSet<>();
    final List<Long> times = new ArrayList<>();
    final List<String> topics = new ArrayList<>();
    int calls;
    int reconnectWaits;

    FakeSink(FakeClock clock) {
      this.clock = clock;
    }

    @Override
    public void publish(RecordedMessage message) throws PublishFailedException {
      calls++;
      if (failingCalls.contains(calls)) {
        throw new PublishFailedException("broker down");
      }
      times.add(clock.now);
      topics.add(message.getTopic());
      clock.now += publishCost;
    }

    @Override
    public void awaitConnected() {
      reconnectWaits++;
      clock.now += outage;
    }
  }

  /** Messages m0, m1, ... where gapsMs[i] is the recorded gap before message i. */
  private static List<RecordedMessage> messages(long... gapsMs) {
    List<RecordedMessage> list = new ArrayList<>();
    for (int i = 0; i < gapsMs.length; i++) {
      list.add(new RecordedMessage("m" + i, "{}", false, gapsMs[i] * MS));
    }
    return list;
  }

  @Test
  void messagesArePublishedInFileOrder() throws Exception {
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);

    new ReplayPlayer(clock, sink).play(messages(40, 10, 0, 5, 200), 1);

    assertEquals(List.of("m0", "m1", "m2", "m3", "m4"), sink.topics);
  }

  @Test
  void firstMessageOfThePassIsPublishedWithoutWaitingAndItsGapIsIgnored() throws Exception {
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);
    long start = clock.now;

    new ReplayPlayer(clock, sink).play(messages(5_000, 10), 1);

    assertEquals(start, sink.times.get(0));
    assertEquals(start + 10 * MS, sink.times.get(1));
  }

  @Test
  void publishingTimeDoesNotAccumulateAsDrift() throws Exception {
    // 1,000 messages 226 ms apart: the gaps sum to 225.8 s; each publish takes 3 ms
    long[] gaps = new long[1000];
    java.util.Arrays.fill(gaps, 226);
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);
    sink.publishCost = 3 * MS;
    long start = clock.now;

    new ReplayPlayer(clock, sink).play(messages(gaps), 1);

    for (int i = 0; i < sink.times.size(); i++) {
      assertEquals(start + i * 226 * MS, sink.times.get(i), "message " + i);
    }
    long span = sink.times.get(999) - sink.times.get(0);
    assertEquals(999 * 226 * MS, span);
  }

  @Test
  void burstOfZeroGapsNeedsNoSleep() throws Exception {
    long[] gaps = new long[100];
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);
    sink.publishCost = 3 * MS;

    new ReplayPlayer(clock, sink).play(messages(gaps), 1);

    assertEquals(100, sink.times.size());
    assertEquals(0, clock.sleeps);
  }

  @Test
  void waitsShorterThanOneMillisecondAreNotSlept() throws Exception {
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);
    List<RecordedMessage> list = new ArrayList<>();
    list.add(new RecordedMessage("a", "{}", false, 0));
    list.add(new RecordedMessage("b", "{}", false, 900_000L));
    list.add(new RecordedMessage("c", "{}", false, 1_100_000L));

    long start = clock.now;

    new ReplayPlayer(clock, sink).play(list, 1);

    // b is due 0.9 ms after a: too short to sleep, so it goes out at once;
    // c is due at the absolute time 2.0 ms after a and is waited for exactly
    assertEquals(1, clock.sleeps);
    assertEquals(start, sink.times.get(0));
    assertEquals(start, sink.times.get(1));
    assertEquals(start + 2_000_000L, sink.times.get(2));
  }

  @Test
  void lateMessageCatchesUpAsSoonAsTheGapsAllow() throws Exception {
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock) {
      @Override
      public void publish(RecordedMessage message) throws PublishFailedException {
        super.publish(message);
        if (message.getTopic().equals("m1")) {
          clock.now += 25 * MS; // one slow publish
        }
      }
    };
    long start = clock.now;

    new ReplayPlayer(clock, sink).play(messages(0, 10, 10, 10, 100), 1);

    // m2 and m3 are late and go out at once, without sleeping for their gaps
    assertEquals(start + 35 * MS, sink.times.get(2));
    assertEquals(start + 35 * MS, sink.times.get(3));
    // m4 is due at start + 130 ms and is published exactly then
    assertEquals(start + 130 * MS, sink.times.get(4));
  }

  @Test
  void passesRepeatAndThenEnd() throws Exception {
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);

    long passes = new ReplayPlayer(clock, sink).play(messages(0, 10, 10), 3);

    assertEquals(3, passes);
    assertEquals(9, sink.topics.size());
    assertEquals(List.of("m0", "m1", "m2", "m0", "m1", "m2", "m0", "m1", "m2"), sink.topics);
  }

  @Test
  void nextPassStartsImmediatelyAfterTheLastMessage() throws Exception {
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);
    sink.publishCost = 2 * MS;

    new ReplayPlayer(clock, sink).play(messages(0, 10, 10), 2);

    long endOfPassOne = sink.times.get(2) + 2 * MS;
    assertEquals(endOfPassOne, sink.times.get(3));
  }

  @Test
  void emptyRecordingPublishesNothingAndDoesNotLoop() throws Exception {
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);

    long passes = new ReplayPlayer(clock, sink).play(new ArrayList<>(), 1_000_000);

    assertEquals(0, passes);
    assertEquals(0, sink.calls);
  }

  @Test
  void failedMessageIsRetriedOnceAfterReconnectAndOrderIsKept() throws Exception {
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);
    sink.failingCalls.add(3); // the third attempt overall: message m2

    new ReplayPlayer(clock, sink).play(messages(0, 10, 10, 10), 1);

    assertEquals(List.of("m0", "m1", "m2", "m3"), sink.topics);
    assertEquals(5, sink.calls);
    assertEquals(1, sink.reconnectWaits);
  }

  @Test
  void repeatedFailuresKeepRetryingTheSameMessageWithABackoff() throws Exception {
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);
    sink.failingCalls.add(2);
    sink.failingCalls.add(3);
    sink.failingCalls.add(4);

    new ReplayPlayer(clock, sink).play(messages(0, 10), 1);

    assertEquals(List.of("m0", "m1"), sink.topics);
    assertEquals(3, sink.reconnectWaits);
    assertTrue(clock.slept >= 2 * ReplayPlayer.RETRY_BACKOFF_NANOS, "slept " + clock.slept);
  }

  @Test
  void afterALongOutageTheGapsAreAppliedAgainFromTheRetriedMessage() throws Exception {
    FakeClock clock = new FakeClock();
    FakeSink sink = new FakeSink(clock);
    sink.failingCalls.add(3); // m2 fails
    sink.outage = 60_000 * MS; // the broker is away for 60 s
    long start = clock.now;

    new ReplayPlayer(clock, sink).play(messages(0, 10, 10, 10, 10), 1);

    assertEquals(List.of("m0", "m1", "m2", "m3", "m4"), sink.topics);
    long retriedAt = sink.times.get(2);
    assertTrue(retriedAt >= start + 60_000 * MS, "retried at " + (retriedAt - start));
    // no burst: m3 and m4 keep the recorded 10 ms gaps counted from the retried m2
    assertEquals(retriedAt + 10 * MS, sink.times.get(3));
    assertEquals(retriedAt + 20 * MS, sink.times.get(4));
  }
}
