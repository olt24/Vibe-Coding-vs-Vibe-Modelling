/* (c) https://github.com/MontiCore/monticore */

package dtps.ingestion;

import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.Socket;

import static org.junit.jupiter.api.Assumptions.assumeTrue;

/**
 * The broker of {@code docker compose up -d broker}. Tests that need it call {@link #assumeReachable()}
 * and are reported as skipped when nothing answers (PLAN, "Broker tests").
 */
final class BrokerAvailability {

  static final String HOST = "127.0.0.1";
  static final int PORT = 1883;

  private BrokerAvailability() {
  }

  /** Skips the test (a failed JUnit assumption) when no broker answers within one second. */
  static void assumeReachable() {
    boolean reachable;
    try (var socket = new Socket()) {
      socket.connect(new InetSocketAddress(HOST, PORT), 1000);
      reachable = true;
    } catch (IOException e) {
      reachable = false;
    }
    assumeTrue(reachable, "no broker at " + HOST + ":" + PORT);
  }
}
