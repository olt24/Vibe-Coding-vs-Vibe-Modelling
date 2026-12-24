/* (c) https://github.com/MontiCore/monticore */

package dtps.mqtt;

import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class EventDispatcherTest {

  private static SignalEvent event(int number) {
    return new SignalEvent("m", "s", new SignalValue.Count(number), number);
  }

  @Test
  void processesInOrderOnOneThreadAndSurvivesFailures() throws InterruptedException {
    List<Long> processed = new ArrayList<>();
    List<String> threads = new ArrayList<>();
    CountDownLatch release = new CountDownLatch(1);
    CountDownLatch done = new CountDownLatch(1);

    try (EventDispatcher dispatcher = new EventDispatcher(event -> {
      try {
        release.await();
      } catch (InterruptedException e) {
        throw new IllegalStateException(e);
      }
      long number = ((SignalValue.Count) event.value()).value();
      if (number == 10) {
        throw new IllegalStateException("boom");
      }
      if (number == 20) {
        throw new AssertionError("even an error");
      }
      if (number == 30) {
        Thread.currentThread().interrupt();
      }
      processed.add(number);
      threads.add(Thread.currentThread().getName());
      if (number == 9_999) {
        done.countDown();
      }
    })) {
      for (int i = 0; i < 10_000; i++) {
        dispatcher.submit(event(i)); // never blocks, however slow the consumer
      }
      assertTrue(dispatcher.queueLength() >= 9_999);
      release.countDown();

      assertTrue(done.await(10, TimeUnit.SECONDS));
      assertEquals(0, dispatcher.queueLength());
    }

    List<Long> expected = new ArrayList<>();
    for (long i = 0; i < 10_000; i++) {
      if (i != 10 && i != 20) {
        expected.add(i);
      }
    }
    assertEquals(expected, processed);
    assertEquals(List.of("dtps-ingestion"), threads.stream().distinct().toList());
  }
}
