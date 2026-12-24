/* (c) https://github.com/MontiCore/monticore */

package dtps.mqtt;

import com.hivemq.client.mqtt.datatypes.MqttQos;
import com.hivemq.client.mqtt.mqtt5.Mqtt5BlockingClient;
import com.hivemq.client.mqtt.mqtt5.Mqtt5Client;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.CopyOnWriteArrayList;

import static dtps.mqtt.LineMqttServiceRetryTest.waitFor;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assumptions.assumeTrue;

/**
 * Needs the broker of {@code docker compose up -d broker}; skipped without it. The test publishes
 * under its own topic root, so that it does not mix with a running replay.
 */
class LineMqttServiceBrokerTest {

  static final String HOST = "127.0.0.1";
  static final int PORT = 1883;

  private final String root = "dtps-test/" + UUID.randomUUID();
  private final String gripper = root + "/VacuumGripper/VacuumGripper01";
  private final List<SignalEvent> accepted = new CopyOnWriteArrayList<>();
  private Mqtt5BlockingClient publisher;

  /** Skips the test if no broker answers. */
  @BeforeAll
  static void requireBroker() {
    boolean reachable;
    try (Socket socket = new Socket()) {
      socket.connect(new InetSocketAddress(HOST, PORT), 500);
      reachable = true;
    } catch (IOException e) {
      reachable = false;
    }
    assumeTrue(reachable, "no broker at " + HOST + ":" + PORT);
  }

  @BeforeEach
  void connectPublisher() {
    publisher = Mqtt5Client.builder()
        .identifier("dtps-test-publisher-" + UUID.randomUUID()).serverHost(HOST).serverPort(PORT).buildBlocking();
    publisher.connect();
  }

  @AfterEach
  void disconnectPublisher() {
    publisher.disconnect();
  }

  private void send(String topic, String payload) {
    publisher.publishWith().topic(topic).qos(MqttQos.AT_LEAST_ONCE)
        .payload(payload.getBytes(StandardCharsets.UTF_8)).send();
  }

  private LineMqttService service(int port) {
    MqttSettings settings = new MqttSettings(HOST, port, "dtps-test-" + UUID.randomUUID(), root + "/#",
        Duration.ofMillis(200), 20);
    return new LineMqttService(settings, new SignalParser(Set.of(gripper)), accepted::add);
  }

  private List<String> received() {
    List<String> signals = new ArrayList<>();
    for (SignalEvent event : accepted) {
      signals.add(event.signal() + "=" + event.value());
    }
    return signals;
  }

  @Test
  void acceptsValidMessagesInOrderAmongInvalidAndOversizedOnes() throws Exception {
    LineMqttService service = service(PORT);
    try (LogCapture log = new LogCapture(LineMqttService.class)) {
      service.start();
      waitFor(() -> !log.containing("Subscribed to").isEmpty());

      send(gripper + "/measurements/internal/isExecuting", "{\"value\": true}");
      send(root + "/events/x/measurements/isExecuting", "{\"value\": true}");
      send(gripper, "{\"value\": true}");
      send(root + "/PunchingMachine/PunchingMachine01/measurements/isExecuting", "{\"value\": true}");
      send(gripper + "/measurements/internal/isExecuting", "not json");
      send(gripper + "/measurements/output/vacuumActValve", "not json");
      send(gripper + "/measurements/internal/isExecuting",
          "{\"value\": true, \"pad\": \"" + "x".repeat(SignalParser.MAX_PAYLOAD_BYTES) + "\"}");
      send(gripper + "/measurements/input/vacuumSensRotEncoderCounter", "{\"value\": 2690}");
      send(gripper + "/events/internal/machine_feedback",
          "{\"value\": \"{\\\"jsonType\\\":\\\"a\\\",\\\"status\\\":\\\"INITIALIZED_IDLE\\\",\\\"info\\\":\\\"b\\\"}\"}");
      send(gripper + "/measurements/internal/isExecuting", "{\"value\": false}");

      waitFor(() -> accepted.size() >= 5);
      Thread.sleep(300);
      assertEquals(List.of(
          "isExecuting=Flag[value=true]",
          "isExecuting=Unreadable[]",
          "vacuumSensRotEncoderCounter=Count[value=2690]",
          "machine_feedback=Feedback[jsonType=a, status=INITIALIZED_IDLE, info=b]",
          "isExecuting=Flag[value=false]"), received());
    } finally {
      service.stop();
    }
  }

  @Test
  void reconnectsAndSubscribesAgainAfterTheConnectionIsLostAndGetsEachMessageOnce() throws Exception {
    try (Relay relay = new Relay(); LogCapture log = new LogCapture(LineMqttService.class)) {
      LineMqttService service = service(relay.port());
      try {
        service.start();
        for (int loss = 1; loss <= 2; loss++) {
          int expected = loss;
          waitFor(() -> log.containing("Subscribed to").size() == expected);
          send(gripper + "/measurements/internal/isExecuting", "{\"value\": true}");
          waitFor(() -> accepted.size() == expected);

          relay.cut();
          waitFor(() -> log.containing("reconnect attempt 1 of 20").size() == expected);
          relay.restore();
        }
        waitFor(() -> log.containing("Subscribed to").size() == 3);
        send(gripper + "/measurements/internal/isExecuting", "{\"value\": false}");
        waitFor(() -> accepted.size() >= 3);
        Thread.sleep(300);

        assertEquals(3, accepted.size(), received().toString());
      } finally {
        service.stop();
      }
    }
  }

  /** A TCP relay to the broker whose connections can be cut, standing in for a broker restart. */
  private static final class Relay implements AutoCloseable {

    private final ServerSocket server = new ServerSocket(0, 50, InetAddress.getByName(HOST));
    private final List<Socket> open = new CopyOnWriteArrayList<>();
    private volatile boolean up = true;

    Relay() throws IOException {
      daemon(() -> {
        while (!server.isClosed()) {
          try {
            Socket client = server.accept();
            if (!up) {
              client.close();
              continue;
            }
            Socket broker = new Socket(HOST, PORT);
            open.add(client);
            open.add(broker);
            daemon(() -> pump(client, broker));
            daemon(() -> pump(broker, client));
          } catch (IOException e) {
            // closed
          }
        }
      });
    }

    int port() {
      return server.getLocalPort();
    }

    void cut() throws IOException {
      up = false;
      for (Socket socket : open) {
        socket.close();
      }
      open.clear();
    }

    void restore() {
      up = true;
    }

    private static void pump(Socket from, Socket to) {
      try (InputStream in = from.getInputStream(); OutputStream out = to.getOutputStream()) {
        in.transferTo(out);
      } catch (IOException e) {
        // cut or closed
      }
    }

    private static void daemon(Runnable task) {
      Thread thread = new Thread(task);
      thread.setDaemon(true);
      thread.start();
    }

    @Override
    public void close() throws IOException {
      server.close();
      cut();
    }
  }
}
