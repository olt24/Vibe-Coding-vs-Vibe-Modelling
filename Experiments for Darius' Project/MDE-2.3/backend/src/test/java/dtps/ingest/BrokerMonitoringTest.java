package dtps.ingest;

import com.hivemq.client.mqtt.mqtt5.Mqtt5BlockingClient;
import com.hivemq.client.mqtt.mqtt5.Mqtt5Client;
import dtps.DomainWriter;
import dtps.DtpsManager;
import dtps.GlobalStats;
import dtps.GlobalStatsInitializer;
import dtps.MachineState;
import dtps.MonitoringConveyorBelt;
import dtps.MonitoringVacuumGripper;
import dtps.machines.MachineConfig;
import dtps.machines.MachineRegistry;
import dtps.monitoring.MonitoringService;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import umlp.test_rte.ClientSetup;

import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Clock;
import java.util.Map;
import java.util.Random;
import java.util.UUID;
import java.util.concurrent.TimeUnit;
import java.util.function.BooleanSupplier;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assumptions.assumeTrue;

/**
 * Follows messages from a real broker to the monitored machines and global metrics (MAI-2). Needs a broker:
 * {@code docker compose up -d broker}; skipped without one. A base topic and topic filter of its own, set in
 * the configuration, keep it apart from a running replay.
 */
class BrokerMonitoringTest extends DtpsMockTestSetup {

  private static final URI BROKER = URI.create("tcp://127.0.0.1:1883");

  BrokerMonitoringTest() {
    super(ClientSetup.of(1));
  }

  @BeforeAll
  static void brokerIsReachable() {
    boolean reachable;
    try (Socket socket = new Socket()) {
      socket.connect(new InetSocketAddress(BROKER.getHost(), BROKER.getPort()), 1000);
      reachable = true;
    } catch (IOException e) {
      reachable = false;
    }
    assumeTrue(reachable, "no broker at " + BROKER);
  }

  @Test
  void messagesFromTheBrokerChangeAttributesAndTotalsAndAnInvalidOneIsIgnored(@TempDir Path directory)
      throws IOException, InterruptedException {
    String root = "DTPS-TEST-" + UUID.randomUUID();
    String base = root + "/Island 1/";
    Path machines = Files.writeString(directory.resolve("machines.json"), """
        {"baseTopic": "%s", "machineTypes": [
          {"type": "ConveyorBelt", "co2PerEvent": 0.5, "electricityKwhPerEvent": 0.002,
           "instances": ["ConveyorBelt/ConveyorBelt01"]},
          {"type": "VacuumGripper", "co2PerEvent": 1.5, "electricityKwhPerEvent": 0.003,
           "instances": ["VacuumGripper/VacuumGripper01"]}
        ]}
        """.formatted(base));
    Map<String, String> properties = Map.of(
        "dtps.mqtt.url", BROKER.toString(),
        "dtps.mqtt.client-id", root,
        "dtps.mqtt.topic-filter", root + "/#");
    getBackend().activate();
    GlobalStatsInitializer.createIfAbsent();
    MachineRegistry.registerIfAbsent(MachineConfig.load(machines.toString()), new Random(1));
    MonitoringConveyorBelt belt = DtpsManager.getMonitoringConveyorBeltList().get(0);
    MonitoringVacuumGripper gripper = DtpsManager.getMonitoringVacuumGripperList().get(0);
    GlobalStats stats = DtpsManager.getGlobalStatsList().get(0);
    Mqtt5BlockingClient line = Mqtt5Client.builder()
        .serverHost(BROKER.getHost()).serverPort(BROKER.getPort()).buildBlocking();

    // wired as the backend wires it at its start
    try (DomainWriter writer = new DomainWriter()) {
      MonitoringService monitoring = MonitoringService.create(writer, Clock.systemDefaultZone());
      IngestionPipeline pipeline = new IngestionPipeline(monitoring.machineTopics(), monitoring::accept);
      monitoring.start(writer, pipeline::queueLength);
      LineMqttService service = new LineMqttService(MqttSettings.from(properties::get), pipeline);
      service.start();
      try {
        assertTrue(service.awaitSubscription(30, TimeUnit.SECONDS));
        line.connect();
        String beltTopic = base + "ConveyorBelt/ConveyorBelt01/measurements/input/";
        String gripperTopic = base + "VacuumGripper/VacuumGripper01/measurements/input/";

        // 99 accepted messages of the belt, with invalid and foreign ones among them
        send(line, beltTopic + "isExecuting", "{\"value\": true}");
        send(line, beltTopic + "conveyorActForward", "{\"value\": true}");
        send(line, beltTopic + "conveyorActForward", "not json");
        send(line, beltTopic + "conveyorActForward", "{\"value\": 0}");
        send(line, beltTopic + "conveyorActForward",
            "{\"value\": false}" + " ".repeat(PayloadReader.MAX_PAYLOAD_BYTES));
        send(line, base + "events/input/isExecuting", "{\"value\": false}");
        send(line, base + "PunchingMachine/PunchingMachine01/measurements/input/isExecuting", "{\"value\": true}");
        for (int i = 0; i < 97; i++) {
          send(line, beltTopic + "conveyorActBackward", "{\"value\": false}");
        }
        // sent last on the same connection: once it shows, everything before it has been processed
        send(line, gripperTopic + "vacuumSensArmEncoderCounter", "{\"value\": 810}");

        await(() -> gripper.getForward() == 54);
        synchronized (DomainWriter.LOCK) {
          assertEquals(MachineState.RUNNING, belt.getState());
          assertTrue(belt.isForward(), "an invalid message changes nothing");
          assertTrue(belt.isConveyorRunning());
          assertEquals(MachineState.STOPPED, gripper.getState());
          assertEquals(0.0, stats.getTotalCo2Emissions(), "invalid and foreign messages are not counted");
          assertEquals(0.0, stats.getTotalEnergyConsumption());
        }

        // the 100th accepted message of the belt
        send(line, beltTopic + "conveyorActForward", "{\"value\": false}");

        await(() -> stats.getTotalCo2Emissions() > 0 && !belt.isForward());
        synchronized (DomainWriter.LOCK) {
          assertEquals(50.0, stats.getTotalCo2Emissions(), 1e-9);
          assertEquals(0.2, stats.getTotalEnergyConsumption(), 1e-9);
          assertTrue(!belt.isConveyorRunning());
        }
      } finally {
        if (line.getState().isConnected()) {
          line.disconnect();
        }
        service.stop();
        pipeline.stop();
      }
    }
  }

  private static void send(Mqtt5BlockingClient line, String topic, String payload) {
    line.publishWith().topic(topic).payload(payload.getBytes(StandardCharsets.UTF_8)).send();
  }

  private static void await(BooleanSupplier reached) throws InterruptedException {
    long end = System.currentTimeMillis() + 15_000;
    while (System.currentTimeMillis() < end) {
      synchronized (DomainWriter.LOCK) {
        if (reached.getAsBoolean()) {
          return;
        }
      }
      Thread.sleep(20);
    }
    throw new AssertionError("The messages did not arrive within 15 s");
  }
}
