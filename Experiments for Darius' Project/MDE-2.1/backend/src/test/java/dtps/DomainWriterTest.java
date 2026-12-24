/* (c) https://github.com/MontiCore/monticore */

package dtps;

import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.stream.IntStream;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class DomainWriterTest {

  @Test
  void runsTasksInOrderOnItsOwnSingleThreadWhileHoldingTheLock() throws InterruptedException {
    List<Integer> seen = new ArrayList<>(); // written by the writer only
    Set<String> threads = ConcurrentHashMap.newKeySet();
    var done = new CountDownLatch(1);
    var withoutLock = new AtomicInteger();
    try (var writer = new DomainWriter()) {
      for (int i = 0; i < 1000; i++) {
        int number = i;
        writer.submit(() -> {
          if (!Thread.holdsLock(DomainWriter.LOCK)) {
            withoutLock.incrementAndGet();
          }
          threads.add(Thread.currentThread().getName());
          seen.add(number);
        });
      }
      writer.submit(done::countDown);
      assertTrue(done.await(10, TimeUnit.SECONDS));
    }

    assertEquals(IntStream.range(0, 1000).boxed().toList(), seen);
    assertEquals(Set.of("domain-writer"), threads);
    assertEquals(0, withoutLock.get());
  }

  @Test
  void waitsWhileSomeoneElseHoldsTheLock() throws InterruptedException {
    var ran = new AtomicBoolean();
    var done = new CountDownLatch(1);
    try (var writer = new DomainWriter()) {
      synchronized (DomainWriter.LOCK) { // as a command's doAction does
        writer.submit(() -> {
          ran.set(true);
          done.countDown();
        });
        Thread.sleep(200);
        assertFalse(ran.get());
      }
      assertTrue(done.await(5, TimeUnit.SECONDS));
    }
  }

  @Test
  void aFailingTaskStopsNeitherLaterTasksNorItsOwnRepetition() throws InterruptedException {
    Logger log = Logger.getLogger(DomainWriter.class.getName());
    Level level = log.getLevel();
    log.setLevel(Level.OFF); // the failures are intended
    var repeated = new CountDownLatch(3);
    var later = new CountDownLatch(1);
    try (var writer = new DomainWriter()) {
      writer.submit(() -> {
        throw new AssertionError("intended");
      });
      writer.submit(later::countDown);
      writer.schedule(() -> {
        repeated.countDown();
        throw new IllegalStateException("intended");
      }, 20);

      assertTrue(later.await(5, TimeUnit.SECONDS));
      assertTrue(repeated.await(5, TimeUnit.SECONDS));
    } finally {
      log.setLevel(level);
    }
  }

  @Test
  void runsOnAGivenExecutorAndDropsTasksAfterClosing() {
    List<String> seen = new CopyOnWriteArrayList<>();
    try (var inline = new DomainWriter(Runnable::run)) {
      inline.submit(() -> seen.add(Thread.currentThread().getName()));
    }
    assertEquals(List.of(Thread.currentThread().getName()), seen);

    var writer = new DomainWriter();
    writer.close();
    writer.submit(() -> seen.add("late")); // dropped, no exception
    assertEquals(1, seen.size());
  }
}
