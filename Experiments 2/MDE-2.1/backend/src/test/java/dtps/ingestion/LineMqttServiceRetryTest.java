/* (c) https://github.com/MontiCore/monticore */

package dtps.ingestion;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.logging.Level;
import java.util.logging.Logger;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Retries without a broker. A server that closes every connection at once stands in for an
 * unreachable broker, so that the attempts can be counted. It can also accept one chosen
 * connection and drop it afterwards, which stands in for a connection that is lost.
 */
class LineMqttServiceRetryTest {

  private static final long INTERVAL_MS = 300;

  private final List<Long> attempts = new CopyOnWriteArrayList<>();
  private final Logger log = Logger.getLogger(LineMqttService.class.getName());
  private ServerSocket server;
  private LineMqttService service;
  private Level level;
  /** The number, counted from 1, of the connection that the server accepts; 0 for none. */
  private volatile int acceptedAttempt;

  @BeforeEach
  void startRefusingServer() throws IOException {
    level = log.getLevel();
    log.setLevel(Level.OFF); // the failures are intended
    server = new ServerSocket(0, 50, InetAddress.getLoopbackAddress());
    Thread acceptor = new Thread(() -> {
      while (!server.isClosed()) {
        try (Socket socket = server.accept()) {
          attempts.add(System.nanoTime());
          if (attempts.size() == acceptedAttempt) {
            acceptThenDrop(socket);
          }
        } catch (IOException e) {
          return;
        }
      }
    });
    acceptor.setDaemon(true);
    acceptor.start();
  }

  /** Answers the MQTT 5 connect with a successful CONNACK, then drops the connection. */
  private static void acceptThenDrop(Socket socket) throws IOException {
    socket.getInputStream().read(new byte[1024]); // CONNECT
    socket.getOutputStream().write(new byte[] {0x20, 0x03, 0x00, 0x00, 0x00});
    socket.getOutputStream().flush();
    socket.getInputStream().read(new byte[1024]); // SUBSCRIBE, which shows the client is connected
  }

  @AfterEach
  void stop() throws IOException {
    if (service != null) {
      service.stop();
    }
    server.close();
    log.setLevel(level);
  }

  private void start(int maxAttempts, long intervalMs) {
    service = new LineMqttService(
        new MqttSettings(server.getInetAddress().getHostAddress(), server.getLocalPort(), "retry-test",
            "PLC/#", intervalMs, maxAttempts),
        Set.of(), event -> { });
    service.start();
  }

  private void waitForAttempts(int count) throws InterruptedException {
    long end = System.currentTimeMillis() + 10_000;
    while (attempts.size() < count && System.currentTimeMillis() < end) {
      Thread.sleep(20);
    }
  }

  @Test
  void makesTheFirstAttemptAndThenExactlyTheConfiguredRetriesAnIntervalApart() throws InterruptedException {
    long before = System.nanoTime();
    start(5, INTERVAL_MS);
    assertTrue((System.nanoTime() - before) / 1_000_000 < 2000, "start must not wait for the broker");

    waitForAttempts(6);
    Thread.sleep(4 * INTERVAL_MS); // no further attempt may follow

    assertEquals(6, attempts.size());
    List<Long> gapsMs = new ArrayList<>();
    for (int i = 1; i < attempts.size(); i++) {
      gapsMs.add((attempts.get(i) - attempts.get(i - 1)) / 1_000_000);
    }
    assertTrue(gapsMs.stream().allMatch(gap -> gap >= INTERVAL_MS - 20 && gap < INTERVAL_MS + 1500),
        "gaps " + gapsMs);
  }

  @Test
  void aLostConnectionGetsTheFullNumberOfRetriesAgain() throws InterruptedException {
    acceptedAttempt = 3; // the first attempt and one retry fail, the second retry succeeds
    start(3, INTERVAL_MS);

    waitForAttempts(6);
    Thread.sleep(4 * INTERVAL_MS);

    assertEquals(3 + 3, attempts.size());
  }

  @Test
  void doesNotRetryWithALimitOfZero() throws InterruptedException {
    start(0, INTERVAL_MS);

    waitForAttempts(1);
    Thread.sleep(4 * INTERVAL_MS);

    assertEquals(1, attempts.size());
  }

  @Test
  void stoppingEndsTheRetries() throws InterruptedException {
    start(100, INTERVAL_MS);
    waitForAttempts(2);

    service.stop();
    Thread.sleep(2 * INTERVAL_MS);
    int afterStop = attempts.size();
    Thread.sleep(4 * INTERVAL_MS);

    assertEquals(afterStop, attempts.size());
  }
}
