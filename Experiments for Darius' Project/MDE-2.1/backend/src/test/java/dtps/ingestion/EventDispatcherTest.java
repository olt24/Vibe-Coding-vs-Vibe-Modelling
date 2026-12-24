/* (c) https://github.com/MontiCore/monticore */

package dtps.ingestion;

import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.logging.Level;
import java.util.logging.Logger;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

class EventDispatcherTest {

  private static SignalEvent event(int number) {
    return new SignalEvent("machine", "signal", new SignalValue.IntegerValue(number), number);
  }

  @Test
  void aBlockedConsumerNeitherLosesEventsNorBlocksTheSenderAndSeesThemInOrderOneAtATime()
      throws InterruptedException {
    int count = 50_000;
    var release = new CountDownLatch(1);
    var done = new CountDownLatch(count);
    List<SignalEvent> seen = new ArrayList<>(); // written by the consumer thread only
    Set<Thread> threads = ConcurrentHashMap.newKeySet();
    var running = new AtomicInteger();
    var overlaps = new AtomicInteger();

    try (var dispatcher = new EventDispatcher(e -> {
      if (running.incrementAndGet() > 1) {
        overlaps.incrementAndGet();
      }
      await(release);
      threads.add(Thread.currentThread());
      seen.add(e);
      running.decrementAndGet();
      done.countDown();
    })) {
      for (int i = 0; i < count; i++) {
        dispatcher.offer(event(i)); // returns although nothing is consumed yet
      }
      assertTrue(dispatcher.queueLength() >= count - 1);
      release.countDown();
      assertTrue(done.await(20, TimeUnit.SECONDS));
      assertEquals(0, dispatcher.queueLength());
    }

    for (int i = 0; i < count; i++) {
      assertEquals(event(i), seen.get(i));
    }
    assertEquals(1, threads.size());
    assertNotSame(Thread.currentThread(), threads.iterator().next());
    assertEquals(0, overlaps.get());
  }

  @Test
  void anEventThatCannotBeProcessedDoesNotStopLaterOnes() throws InterruptedException {
    var done = new CountDownLatch(1);
    List<SignalEvent> seen = new CopyOnWriteArrayList<>();
    Logger log = Logger.getLogger(EventDispatcher.class.getName());
    Level level = log.getLevel();
    log.setLevel(Level.OFF); // the failures are intended
    try (var dispatcher = new EventDispatcher(e -> {
      if (e.arrivalNanos() == 0) {
        throw new IllegalStateException("intended");
      }
      if (e.arrivalNanos() == 1) {
        throw new AssertionError("intended");
      }
      if (e.arrivalNanos() == 2) {
        Thread.currentThread().interrupt(); // must not end the dispatcher either
      }
      seen.add(e);
      if (e.arrivalNanos() == 4) {
        done.countDown();
      }
    })) {
      for (int i = 0; i < 5; i++) {
        dispatcher.offer(event(i));
      }
      assertTrue(done.await(5, TimeUnit.SECONDS));
    } finally {
      log.setLevel(level);
    }

    assertEquals(List.of(event(2), event(3), event(4)), seen);
  }

  private static void await(CountDownLatch latch) {
    try {
      latch.await();
    } catch (InterruptedException e) {
      throw new IllegalStateException(e);
    }
  }

  @Test
  void loggedTextIsShortenedAndCannotForgeLines() {
    // 0x2028 is the Unicode line separator
    assertEquals("a??b?c d", LogText.of("a\r\nb" + (char) 0x2028 + "c d"));
    assertEquals(203, LogText.of("x".repeat(5000)).length());
  }
}
