/* (c) https://github.com/MontiCore/monticore */

package dtps;

import org.junit.jupiter.api.Test;

import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class DomainWriterTest {

  @Test
  void runsTasksInOrderOnOneThreadEvenAfterAFailure() throws InterruptedException {
    List<String> runs = new ArrayList<>();
    CountDownLatch done = new CountDownLatch(1);
    try (DomainWriter writer = DomainWriter.threaded()) {
      writer.execute(() -> runs.add("1 " + Thread.currentThread().getName()));
      writer.execute(() -> {
        throw new IllegalStateException("boom");
      });
      writer.execute(() -> {
        runs.add("2 " + Thread.currentThread().getName());
        done.countDown();
      });
      assertTrue(done.await(5, TimeUnit.SECONDS));
    }
    assertEquals(List.of("1 dtps-domain-writer", "2 dtps-domain-writer"), runs);
  }

  @Test
  void keepsRunningPeriodicTasksThatFail() throws InterruptedException {
    CountDownLatch runs = new CountDownLatch(3);
    try (DomainWriter writer = DomainWriter.threaded()) {
      writer.every(Duration.ofMillis(10), () -> {
        runs.countDown();
        throw new IllegalStateException("boom");
      });
      assertTrue(runs.await(5, TimeUnit.SECONDS));
    }
  }

  @Test
  void lockedActionsExcludeWriterTasks() throws InterruptedException {
    AtomicBoolean ran = new AtomicBoolean();
    CountDownLatch done = new CountDownLatch(1);
    try (DomainWriter writer = DomainWriter.threaded()) {
      DomainWriter.locked(() -> {
        writer.execute(() -> {
          ran.set(true);
          done.countDown();
        });
        try {
          Thread.sleep(200);
        } catch (InterruptedException e) {
          throw new IllegalStateException(e);
        }
        assertFalse(ran.get(), "a writer task ran while the lock was held");
        return null;
      });
      assertTrue(done.await(5, TimeUnit.SECONDS));
    }
  }

  @Test
  void theImmediateVariantRunsOnTheCallerAndStartsNothingPeriodic() throws InterruptedException {
    List<Thread> threads = new ArrayList<>();
    try (DomainWriter writer = DomainWriter.immediate()) {
      writer.execute(() -> threads.add(Thread.currentThread()));
      writer.every(Duration.ofMillis(1), () -> threads.add(null));
      Thread.sleep(30);
    }
    assertEquals(List.of(Thread.currentThread()), threads);
  }
}
