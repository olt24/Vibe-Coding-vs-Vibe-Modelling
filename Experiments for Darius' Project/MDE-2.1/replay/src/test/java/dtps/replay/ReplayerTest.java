package dtps.replay;

import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.TimeUnit;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ReplayerTest {

  private static final long SECOND = TimeUnit.SECONDS.toNanos(1);
  /** The fake clock does not start at zero: only differences may matter. */
  private static final long START = 1_000 * SECOND;

  /** Messages a, b and c at 0 s, 2 s and 3 s; 5 s before a further pass. */
  private static final Recording RECORDING = RecordingParser.parse(
      "a,{},0,False,100,5\nb,{},1,True,102,2\nc,{},0,False,103,1\n");

  private static class FakeClock implements Clock {
    long now = START;

    @Override
    public long nanoTime() {
      return now;
    }

    @Override
    public void sleepUntil(long deadlineNanos) {
      now = Math.max(now, deadlineNanos);
    }
  }

  /** Records what is published and when; publishing can be made slow or to fail. */
  private static class FakePublisher implements Publisher {
    final FakeClock clock;
    final List<RecordedMessage> messages = new ArrayList<>();
    /** Seconds since the start of the test at which each message was published. */
    final List<Long> times = new ArrayList<>();
    int connects;
    int disconnects;
    int failingConnects;
    int failingPublishAttempt = -1;
    int publishAttempts;
    long outage;
    String slowTopic;
    long slowness;
    int stopAfter = Integer.MAX_VALUE;

    FakePublisher(FakeClock clock) {
      this.clock = clock;
    }

    @Override
    public void connect() throws PublisherException {
      connects++;
      if (failingConnects > 0) {
        failingConnects--;
        throw new PublisherException("connection refused");
      }
    }

    @Override
    public void publish(RecordedMessage message) throws PublisherException {
      if (messages.size() == stopAfter) {
        throw new Stop();
      }
      if (++publishAttempts == failingPublishAttempt) {
        clock.now += outage;
        throw new PublisherException("not connected");
      }
      messages.add(message);
      times.add((clock.now - START) / SECOND);
      if (message.topic().equals(slowTopic)) {
        clock.now += slowness;
      }
    }

    @Override
    public void disconnect() {
      disconnects++;
    }

    List<String> topics() {
      return messages.stream().map(RecordedMessage::topic).toList();
    }
  }

  /** Ends an endless replay from inside the fake. */
  private static class Stop extends RuntimeException {
  }

  private final FakeClock clock = new FakeClock();
  private final FakePublisher publisher = new FakePublisher(clock);
  private final List<String> log = new ArrayList<>();

  private Replayer replayer(Recording recording) {
    return new Replayer(recording, publisher, clock, log::add);
  }

  @Test
  void singlePassPublishesEveryMessageOnceAtItsOffsetAndDisconnects() throws InterruptedException {
    long published = replayer(RECORDING).run(false);

    assertEquals(3, published);
    assertEquals(RECORDING.messages(), publisher.messages);
    assertSame(RECORDING.messages().get(1), publisher.messages.get(1));
    assertEquals(List.of(0L, 2L, 3L), publisher.times);
    assertEquals(1, publisher.disconnects);
  }

  @Test
  void aLateMessageDoesNotMoveLaterDeadlines() throws InterruptedException {
    publisher.slowTopic = "a";
    publisher.slowness = 5 * SECOND / 2; // a takes 2.5 s, so b is overdue and c is not

    replayer(RECORDING).run(false);

    assertEquals(List.of(0L, 2L, 3L), publisher.times);
    assertEquals(START + 3 * SECOND, clock.now);
  }

  @Test
  void loopWaitsTheRepeatDelayBetweenPassesWithoutDrift() {
    publisher.stopAfter = 7;
    publisher.slowTopic = "c";
    publisher.slowness = SECOND;

    assertThrows(Stop.class, () -> replayer(RECORDING).run(true));

    assertEquals(List.of("a", "b", "c", "a", "b", "c", "a"), publisher.topics());
    assertEquals(List.of(0L, 2L, 3L, 8L, 10L, 11L, 16L), publisher.times);
    assertEquals(0, publisher.disconnects);
  }

  @Test
  void waitsForABrokerThatIsNotYetReachable() throws InterruptedException {
    publisher.failingConnects = 4;

    replayer(RECORDING).run(false);

    assertEquals(5, publisher.connects);
    assertEquals(List.of(4L, 6L, 7L), publisher.times); // one second per failed attempt
    assertEquals(1, log.stream().filter(line -> line.startsWith("Broker not reachable")).count());
  }

  @Test
  void aFailedPublishIsRetriedAndTheSpacingIsKept() throws InterruptedException {
    publisher.failingPublishAttempt = 2; // b, due at 2 s
    publisher.outage = 10 * SECOND;
    publisher.failingConnects = 0;

    long published = replayer(RECORDING).run(false);

    assertEquals(3, published);
    assertEquals(List.of("a", "b", "c"), publisher.topics());
    assertEquals(List.of(0L, 12L, 13L), publisher.times); // c still 1 s after b, no burst
    assertEquals(2, publisher.connects);
  }

  @Test
  void aSinglePassOfM1PublishesAllMessagesWithinItsRecordedSpan() throws IOException, InterruptedException {
    Recording recording = RecordingParser.parse(Path.of(System.getProperty("dtps.recording")));

    long published = replayer(recording).run(false);

    assertEquals(31_911, published);
    assertEquals(recording.messages(), publisher.messages);
    assertEquals(recording.spanNanos(), clock.now - START);
    assertTrue(log.stream().anyMatch(line -> line.contains("31911 messages published")));
  }
}
