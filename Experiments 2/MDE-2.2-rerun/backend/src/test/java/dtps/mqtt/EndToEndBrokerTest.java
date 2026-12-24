/* (c) https://github.com/MontiCore/monticore */

package dtps.mqtt;

import com.hivemq.client.mqtt.datatypes.MqttQos;
import com.hivemq.client.mqtt.mqtt5.Mqtt5BlockingClient;
import com.hivemq.client.mqtt.mqtt5.Mqtt5Client;
import dtps.DomainWriter;
import dtps.DtpsManager;
import dtps.DtpsServerApplication;
import dtps.GlobalStats;
import dtps.MachineState;
import dtps.MonitoringConveyorBelt;
import dtps.MonitoringMachine;
import dtps.MonitoringVacuumGripper;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.boot.SpringApplication;
import org.springframework.context.ConfigurableApplicationContext;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;
import java.util.function.BooleanSupplier;
import java.util.function.Supplier;

import static dtps.mqtt.LineMqttServiceRetryTest.waitFor;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Message processing from the broker to the domain, in the started backend. Needs the broker of
 * {@code docker compose up -d broker}; skipped without it. A test configuration gives the backend
 * its own topic filter and base topic, so that neither a replay nor the line reaches it.
 */
class EndToEndBrokerTest {

  private final String root = "dtps-test/" + UUID.randomUUID();
  private final String belt = root + "/ConveyorBelt/ConveyorBelt01";
  private final String gripper = root + "/VacuumGripper/VacuumGripper01";
  private Mqtt5BlockingClient publisher;

  /**
   * Sets properties for the time of the test. As system properties they take precedence over
   * {@code application.properties}; command line arguments would be read by the backend's shell.
   */
  private static final class TestConfiguration implements AutoCloseable {

    private final Map<String, String> previous = new HashMap<>();

    TestConfiguration(Map<String, String> properties) {
      properties.forEach((name, value) -> previous.put(name, System.setProperty(name, value)));
    }

    @Override
    public void close() {
      previous.forEach((name, value) -> {
        if (value == null) {
          System.clearProperty(name);
        } else {
          System.setProperty(name, value);
        }
      });
    }
  }

  /** The shipped machine configuration below the base topic of this test. */
  private Path testMachines(Path directory) throws IOException {
    try (InputStream shipped = getClass().getResourceAsStream("/machines.json")) {
      assertNotNull(shipped);
      String json = new String(shipped.readAllBytes(), StandardCharsets.UTF_8);
      assertTrue(json.contains("\"PLC/Island 1/\""), "base topic of the shipped configuration");
      return Files.writeString(directory.resolve("machines.json"),
          json.replace("\"PLC/Island 1/\"", "\"" + root + "/\""));
    }
  }

  private void send(String topic, String payload) {
    publisher.publishWith().topic(topic).qos(MqttQos.AT_LEAST_ONCE)
        .payload(payload.getBytes(StandardCharsets.UTF_8)).send();
  }

  private void value(String machine, String signal, Object value) {
    send(machine + "/measurements/internal/" + signal, "{\"value\": " + value + "}");
  }

  @Test
  void publishedMessagesChangeTheMonitoredMachinesAndTotals(@TempDir Path directory) throws Exception {
    LineMqttServiceBrokerTest.requireBroker();
    Map<String, String> configuration = Map.of(
        "server.port", "0",
        "dtps.mqtt.client-id", "dtps-test-" + UUID.randomUUID(),
        "dtps.mqtt.topic-filter", root + "/#",
        "dtps.machines.config", "file:" + testMachines(directory),
        // the backend's shell has nothing to do in a test
        "spring.shell.interactive.enabled", "false",
        "spring.shell.script.enabled", "false",
        "spring.shell.noninteractive.enabled", "false",
        "spring.devtools.restart.enabled", "false");
    try (TestConfiguration applied = new TestConfiguration(configuration);
         ConfigurableApplicationContext backend = SpringApplication.run(DtpsServerApplication.class)) {
      publisher = Mqtt5Client.builder().identifier("dtps-test-publisher-" + UUID.randomUUID())
          .serverHost(LineMqttServiceBrokerTest.HOST).serverPort(LineMqttServiceBrokerTest.PORT)
          .buildBlocking();
      publisher.connect();
      try {
        awaitSubscription();
        publishAndCheck();
      } finally {
        publisher.disconnect();
      }
    }
  }

  /**
   * The backend subscribes on its own time: the high bay is told to execute until it shows it. Four
   * probes a second stay below the 100 messages that would change the totals.
   */
  private void awaitSubscription() throws InterruptedException {
    String highBay = root + "/HighBay/HighBay01";
    for (int probe = 0; probe < 80; probe++) {
      value(highBay, "isExecuting", true);
      Thread.sleep(250);
      if (read(() -> machine(highBay).getState() == MachineState.RUNNING)) {
        return;
      }
    }
    throw new AssertionError("the backend did not receive a message of " + root);
  }

  private void publishAndCheck() throws InterruptedException, IOException {
    assertEquals(6, read(() -> DtpsManager.getMonitoringMachineList().size()));
    assertEquals(MachineState.STOPPED, read(() -> belt().getState()));

    value(gripper, "vacuumSensRotEncoderCounter", 2690);
    value(gripper, "vacuumSensVerticalEncoderCounter", 810);
    value(gripper, "vacuumSensRotEncoderCounter", true); // invalid: a counter needs an integer
    value(belt, "isExecuting", true); // accepted message 1 of the belt
    value(belt, "conveyorActForward", true); // 2
    value(belt, "conveyorActForward", 5); // invalid
    send(belt + "/measurements/internal/isExecuting",
        "{\"value\": false, \"pad\": \"" + "x".repeat(SignalParser.MAX_PAYLOAD_BYTES) + "\"}"); // too large
    value(root + "/PunchingMachine/PunchingMachine01", "isExecuting", false); // not registered
    for (int accepted = 3; accepted <= 98; accepted++) {
      value(belt, "conveyorSensFeed", true);
    }
    value(gripper, "vacuumActArmOut", true); // processed after all of the above
    eventually(() -> gripper().isActArmOut() && belt().isForward());

    assertEquals(MachineState.RUNNING, read(() -> belt().getState()));
    assertTrue(read(() -> belt().isConveyorRunning()));
    assertEquals(343.53, read(() -> gripper().getRotation()), 0.005);
    assertEquals(54, read(() -> gripper().getHeight()));

    value(belt, "conveyorActForward", false); // 99
    eventually(() -> !belt().isForward());
    // a counted invalid message would already have made this the 100th
    assertEquals(0.0, read(() -> stats().getTotalCo2Emissions()));
    assertEquals(0.0, read(() -> stats().getTotalEnergyConsumption()));

    value(belt, "isExecuting", false); // 100
    // the state and the totals are written by separate tasks
    eventually(() -> stats().getTotalCo2Emissions() > 0 && belt().getState() == MachineState.STOPPED);

    assertEquals(80.0, read(() -> stats().getTotalCo2Emissions()), 1e-9);
    assertEquals(0.1, read(() -> stats().getTotalEnergyConsumption()), 1e-9);
    assertEquals(MachineState.STOPPED, read(() -> belt().getState()));
    assertTrue(read(() -> !belt().isConveyorRunning()));
  }

  private static <T> T read(Supplier<T> value) {
    return DomainWriter.locked(value);
  }

  private static void eventually(BooleanSupplier condition) throws InterruptedException, IOException {
    waitFor(() -> read(condition::getAsBoolean));
  }

  private MonitoringMachine machine(String topic) {
    for (MonitoringMachine machine : DtpsManager.getMonitoringMachineList()) {
      if (machine.getMqttTopic().equals(topic)) {
        return machine;
      }
    }
    throw new AssertionError("no machine on " + topic);
  }

  private MonitoringConveyorBelt belt() {
    return (MonitoringConveyorBelt) machine(belt);
  }

  private MonitoringVacuumGripper gripper() {
    return (MonitoringVacuumGripper) machine(gripper);
  }

  private static GlobalStats stats() {
    return DtpsManager.getGlobalStatsList().get(0);
  }
}
