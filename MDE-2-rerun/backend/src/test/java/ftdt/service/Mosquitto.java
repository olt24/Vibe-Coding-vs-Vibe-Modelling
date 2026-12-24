package ftdt.service;

import org.eclipse.paho.client.mqttv3.MqttClient;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;
import org.testcontainers.containers.GenericContainer;
import org.testcontainers.utility.DockerImageName;

import java.io.IOException;
import java.net.ServerSocket;
import java.time.Duration;
import java.util.List;
import java.util.function.BooleanSupplier;

import static org.junit.jupiter.api.Assertions.fail;

/** An anonymous Mosquitto broker in a container, on a host port that survives restarts. */
final class Mosquitto implements AutoCloseable {

  private final int port;
  private final GenericContainer<?> container;

  Mosquitto() throws IOException {
    try (ServerSocket socket = new ServerSocket(0)) {
      port = socket.getLocalPort();
    }
    container = new GenericContainer<>(DockerImageName.parse("eclipse-mosquitto:2"))
        .withCommand("mosquitto", "-c", "/mosquitto-no-auth.conf")
        .withExposedPorts(1883);
    container.setPortBindings(List.of(port + ":1883"));
  }

  String url() {
    return "tcp://localhost:" + port;
  }

  void start() {
    container.start();
  }

  /** Stops the broker; it keeps no sessions or subscriptions. */
  void interrupt() {
    container.getDockerClient().stopContainerCmd(container.getContainerId()).exec();
  }

  /** Starts an interrupted broker again. */
  void resume() {
    container.getDockerClient().startContainerCmd(container.getContainerId()).exec();
  }

  /** A connected client for publishing or observing, retrying while the broker starts. */
  MqttClient client(String id) throws MqttException, InterruptedException {
    MqttClient client = new MqttClient(url(), id, new MemoryPersistence());
    for (int attempt = 0; ; attempt++) {
      try {
        client.connect();
        return client;
      } catch (MqttException e) {
        if (attempt >= 100) {
          throw e;
        }
        Thread.sleep(100);
      }
    }
  }

  static void await(Duration timeout, String what, BooleanSupplier condition) throws InterruptedException {
    long end = System.nanoTime() + timeout.toNanos();
    while (!condition.getAsBoolean()) {
      if (System.nanoTime() > end) {
        fail("Timed out waiting for " + what);
      }
      Thread.sleep(50);
    }
  }

  @Override
  public void close() {
    container.stop();
  }
}
