/* (c) https://github.com/MontiCore/monticore */

package dtps.mqtt;

import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.net.ServerSocket;
import java.time.Duration;
import java.util.List;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Needs no broker: nothing listens on the port that is connected to. */
class LineMqttServiceRetryTest {

  @Test
  void retriesTheConfiguredNumberOfTimesWithTheConfiguredPauseAndThenGivesUp() throws Exception {
    int port;
    try (ServerSocket free = new ServerSocket(0)) {
      port = free.getLocalPort();
    }
    MqttSettings settings = new MqttSettings("127.0.0.1", port, "dtps-test", "PLC/#", Duration.ofMillis(300), 3);

    try (LogCapture log = new LogCapture(LineMqttService.class)) {
      LineMqttService service = new LineMqttService(settings, new SignalParser(Set.of()), event -> { });
      long before = System.nanoTime();
      service.start();
      assertTrue(System.nanoTime() - before < Duration.ofSeconds(5).toNanos(), "start must not wait");
      try {
        waitFor(() -> !log.containing("giving up").isEmpty());
        Thread.sleep(800); // no further attempt may follow

        List<LogCapture.Entry> retries = log.containing("reconnect attempt ");
        assertEquals(3, retries.size());
        for (int i = 0; i < 3; i++) {
          assertTrue(retries.get(i).message().contains("attempt " + (i + 1) + " of 3 in 300 ms"));
        }
        assertTrue(retries.get(2).nanos() - retries.get(0).nanos() >= Duration.ofMillis(550).toNanos());
        assertEquals(1, log.containing("giving up").size());
      } finally {
        service.stop();
      }
    }
  }

  static void waitFor(java.util.function.BooleanSupplier condition) throws InterruptedException, IOException {
    long end = System.nanoTime() + Duration.ofSeconds(20).toNanos();
    while (!condition.getAsBoolean()) {
      assertTrue(System.nanoTime() < end, "condition not reached in time");
      Thread.sleep(20);
    }
  }
}
