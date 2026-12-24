/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.MachineState;
import java.net.ServerSocket;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.UUID;
import java.util.function.BooleanSupplier;
import org.eclipse.paho.client.mqttv3.MqttClient;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import org.testcontainers.containers.GenericContainer;
import org.testcontainers.utility.DockerImageName;

/** Subscriber against a real broker: subscription, delivery, broker restart, resubscription. */
@Tag("slow")
class MqttSubscriberContainerTest {

  private static final String HIGH_BAY =
      "PLC/Island 1/HighBay/HighBay01/measurements/input/isExecuting";
  private static final String GRIPPER_ROTATION =
      "PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/vacuumSensRotEncoderCounter";

  private static GenericContainer<?> broker;
  private static int port;

  @BeforeAll
  static void startBroker() throws Exception {
    try (ServerSocket free = new ServerSocket(0)) {
      port = free.getLocalPort();
    }
    broker = new GenericContainer<>(DockerImageName.parse("eclipse-mosquitto:2"))
        .withExposedPorts(1883)
        .withCommand("mosquitto", "-c", "/mosquitto-no-auth.conf");
    // a fixed host port, so that the address stays the same when the broker is restarted
    broker.setPortBindings(List.of(port + ":1883"));
    broker.start();
  }

  @AfterAll
  static void stopBroker() {
    if (broker != null) {
      broker.stop();
    }
  }

  private static String url() {
    return "tcp://localhost:" + port;
  }

  private static void awaitTrue(String what, long timeoutMillis, BooleanSupplier condition)
      throws InterruptedException {
    long deadline = System.currentTimeMillis() + timeoutMillis;
    while (!condition.getAsBoolean()) {
      if (System.currentTimeMillis() > deadline) {
        throw new AssertionError("Timed out waiting for " + what);
      }
      Thread.sleep(200);
    }
  }

  /** Publishes one message through a fresh client; returns false if the broker is not there. */
  private static boolean publishOnce(String topic, String json) {
    try (AutoCloseableClient client = new AutoCloseableClient()) {
      client.mqtt.publish(topic, message(json));
      return true;
    } catch (Exception e) {
      return false;
    }
  }

  private static MqttMessage message(String json) {
    MqttMessage message = new MqttMessage(json.getBytes(StandardCharsets.UTF_8));
    message.setQos(1);
    return message;
  }

  /** A connected plain client that is disconnected and closed again. */
  private static final class AutoCloseableClient implements AutoCloseable {
    final MqttClient mqtt;

    AutoCloseableClient() throws Exception {
      mqtt = new MqttClient(url(), "test-" + UUID.randomUUID(), new MemoryPersistence());
      MqttConnectOptions options = new MqttConnectOptions();
      options.setCleanSession(true);
      options.setConnectionTimeout(5);
      mqtt.connect(options);
    }

    @Override
    public void close() throws Exception {
      try {
        mqtt.disconnect();
      } finally {
        mqtt.close();
      }
    }
  }

  @Test
  void receivesMessagesAndSurvivesABrokerRestart() throws Exception {
    MessageIngest ingest = new MessageIngest();
    MqttSubscriber subscriber = new MqttSubscriber(ingest, url());
    try {
      subscriber.start();
      awaitTrue("the subscriber to connect", 30_000, subscriber::isConnected);

      // the subscription is made in the connection callback; publish until a message arrives
      awaitTrue("the first message", 15_000, () -> {
        publishOnce(HIGH_BAY, "{\"value\": true}");
        return ingest.getProcessor().getProcessed() > 0;
      });
      awaitTrue("HighBay01 to be RUNNING", 5_000,
          () -> ingest.getState().get("HighBay01").getState() == MachineState.RUNNING);
      assertTrue(publishOnce(HIGH_BAY, "{\"value\": false}"));
      awaitTrue("HighBay01 to be IDLE", 5_000,
          () -> ingest.getState().get("HighBay01").getState() == MachineState.IDLE);

      // stop the broker: the subscriber notices
      broker.getDockerClient().stopContainerCmd(broker.getContainerId()).exec();
      awaitTrue("the subscriber to notice the outage", 30_000, () -> !subscriber.isConnected());

      // start it again, without any session: the subscriber must reconnect and subscribe again
      broker.getDockerClient().startContainerCmd(broker.getContainerId()).exec();
      awaitTrue("the subscriber to reconnect", 120_000, subscriber::isConnected);

      long before = ingest.getProcessor().getProcessed();
      awaitTrue("a message after the restart", 30_000, () -> {
        publishOnce(GRIPPER_ROTATION, "{\"value\": 1000}");
        return ingest.getProcessor().getProcessed() > before;
      });
      assertEquals(122.4, ingest.getState().get("VacuumGripper01").getRotation(), 0.05);
    } finally {
      subscriber.stop();
    }
  }
}
