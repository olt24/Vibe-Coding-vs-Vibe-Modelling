/* (c) https://github.com/MontiCore/monticore */

package dtps.ingestion;

import com.hivemq.client.mqtt.datatypes.MqttQos;
import com.hivemq.client.mqtt.mqtt5.Mqtt5BlockingClient;
import com.hivemq.client.mqtt.mqtt5.Mqtt5Client;
import dtps.MachineConfig;
import dtps.MachineState;
import dtps.monitoring.MachineKind;
import dtps.monitoring.MachineSnapshot;
import dtps.monitoring.MonitoringProcessor;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.function.BooleanSupplier;
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Messages travel through the real broker of {@code docker compose up -d broker} into the ingestion
 * service, the parser and the monitoring logic (SRS MAI-2). The test sets its own base topic and topic
 * filter, a prefix that is new for every run, so that a running replay and other runs neither disturb it
 * nor receive its messages. Skipped when no broker answers. The expected values are worked out here from
 * the signal rules of SRS Table 3.1 and the factors of the machine configuration, not read from the code.
 */
class IngestionEndToEndBrokerTest {

  private static final Map<String, MachineKind> KINDS = Map.of(
      "SortingLine", MachineKind.SORTING_LINE, "VacuumGripper", MachineKind.VACUUM_GRIPPER,
      "ConveyorBelt", MachineKind.CONVEYOR_BELT, "MultiProcessingwithOven", MachineKind.MULTI_PROCESSING,
      "HighBay", MachineKind.HIGH_BAY);

  /** The accepted messages of the belt: isExecuting once, then 99 forward actuator values. */
  private static final int BELT_MESSAGES = 100;

  /** The test's own base topic, new for every run; the application's is {@code PLC}. */
  private final String baseTopic = "dtps-e2e-" + UUID.randomUUID();

  private final Logger log = Logger.getLogger(LineMqttService.class.getName());
  private Level level;
  private LineMqttService service;
  private Mqtt5BlockingClient line;
  private MonitoringProcessor processor;
  private String belt;
  private String sortingLine;
  private double beltCo2;
  private double beltKwh;

  @BeforeAll
  static void brokerMustBeReachable() {
    BrokerAvailability.assumeReachable();
  }

  @BeforeEach
  void connect() throws Exception {
    level = log.getLevel();
    log.setLevel(Level.OFF); // dropped messages are intended

    // the six machines of the delivered configuration, with the test's base topic instead of PLC
    List<MachineSnapshot> machines = new ArrayList<>();
    for (MachineConfig.Instance i : MachineConfig.load("classpath:machines.json").instances()) {
      String topic = baseTopic + i.mqttTopic().substring("PLC".length());
      machines.add(new MachineSnapshot(KINDS.get(i.type()), topic, i.displayName(),
          i.co2PerEvent(), i.electricityKwhPerEvent()));
      if (i.machineId().equals("ConveyorBelt01")) {
        belt = topic;
        beltCo2 = i.co2PerEvent();
        beltKwh = i.electricityKwhPerEvent();
      }
      if (i.machineId().equals("SortingLine01")) {
        sortingLine = topic;
      }
    }
    processor = new MonitoringProcessor(machines, System::nanoTime);

    service = new LineMqttService(
        new MqttSettings(BrokerAvailability.HOST, BrokerAvailability.PORT, baseTopic + "-dtps", baseTopic + "/#",
            300, 3),
        machines.stream().map(MachineSnapshot::mqttTopic).collect(Collectors.toSet()), processor::process);
    service.start();
    waitFor("the subscription", () -> service.subscriptionCount() == 1);

    // stands in for the line
    line = Mqtt5Client.builder().identifier(baseTopic + "-line")
        .serverHost(BrokerAvailability.HOST).serverPort(BrokerAvailability.PORT).buildBlocking();
    line.connect();
  }

  @AfterEach
  void disconnect() {
    if (line != null) {
      line.disconnect();
    }
    if (service != null) {
      service.stop();
    }
    log.setLevel(level);
  }

  private void publish(String topic, String payload) {
    publish(topic, payload.getBytes(StandardCharsets.UTF_8));
  }

  private void publish(String topic, byte[] payload) {
    line.publishWith().topic(topic).payload(payload).qos(MqttQos.AT_LEAST_ONCE).send();
  }

  private void signal(String machine, String signal, String payload) {
    publish(machine + "/measurements/input/" + signal, payload);
  }

  private static void waitFor(String what, BooleanSupplier condition) throws InterruptedException {
    long end = System.currentTimeMillis() + 15_000;
    while (!condition.getAsBoolean()) {
      assertTrue(System.currentTimeMillis() < end, "timed out waiting for " + what);
      Thread.sleep(20);
    }
  }

  @Test
  void messagesThroughTheBrokerSetTheAttributesAndTotalsAndInvalidOnesChangeNothing() throws InterruptedException {
    // a sorting line that runs and ejects a red workpiece, then the belt: 1 + 99 accepted messages
    signal(sortingLine, "isExecuting", "{\"value\": true}");
    signal(sortingLine, "sortingLineActRedEjector", "{\"value\": true}");
    signal(belt, "isExecuting", "{\"value\": true}");
    for (int k = 2; k <= BELT_MESSAGES; k++) {
      signal(belt, "conveyorActForward", "{\"value\": " + (k % 2 == 0) + "}");
      if (k == 40) {
        publishInvalidAndForeignMessages();
      }
    }
    // the last valid message of the test: when it is processed, everything before it has been
    signal(sortingLine, "sortingLineActMotorConveyor", "{\"value\": true}");
    waitFor("all accepted messages", () -> processor.machine(sortingLine).acceptedMessages() == 3
        && processor.machine(belt).acceptedMessages() == BELT_MESSAGES);

    // attributes: the signal rules of Table 3.1
    MachineSnapshot sorting = processor.machine(sortingLine);
    assertEquals(MachineState.RUNNING, sorting.state());
    assertEquals(true, sorting.value("actRedEjector"));
    assertEquals(true, sorting.value("conveyorRunning"));
    assertEquals(false, sorting.value("compressorRunning"));

    MachineSnapshot beltMachine = processor.machine(belt);
    assertEquals(MachineState.RUNNING, beltMachine.state());
    assertEquals(true, beltMachine.value("forward"), "the 100th message carries true");
    assertEquals(true, beltMachine.value("conveyorRunning"));

    // counts: only the accepted messages; the invalid, foreign and unregistered ones count for nothing
    assertEquals(3, sorting.acceptedMessages());
    assertEquals(BELT_MESSAGES, beltMachine.acceptedMessages());
    for (MachineSnapshot other : List.of(processor.machine(baseTopic + "/Island 1/HighBay/HighBay01"),
        processor.machine(baseTopic + "/Island 1/VacuumGripper/VacuumGripper01"))) {
      assertEquals(0, other.acceptedMessages(), other.displayName());
      assertEquals(MachineState.STOPPED, other.state(), other.displayName());
    }

    // totals: every 100th accepted message of a machine adds 100 times its factors; only the belt got 100
    MonitoringProcessor.Values values = processor.values();
    assertEquals(100 * beltCo2, values.co2Grams(), 1e-9);
    assertEquals(100 * beltKwh, values.electricityKwh(), 1e-9);
  }

  /** Messages that must change no attribute, no count and no total. */
  private void publishInvalidAndForeignMessages() {
    // an unreadable payload for a registered signal
    signal(belt, "conveyorActBackward", "not json");
    // a value of the wrong type
    signal(belt, "conveyorActForward", "{\"value\": 1}");
    // a payload over 100 KiB
    // (valid JSON, so that only its size makes it invalid)
    String head = "{\"value\": true, \"pad\": \"";
    byte[] big = new byte[102_401]; // 100 KiB (SRS ING-5) plus one byte
    java.util.Arrays.fill(big, (byte) 'x');
    System.arraycopy(head.getBytes(StandardCharsets.UTF_8), 0, big, 0, head.length());
    big[big.length - 2] = '"';
    big[big.length - 1] = '}';
    publish(belt + "/measurements/input/conveyorActBackward", big);
    // a machine that is not registered
    publish(baseTopic + "/Island 1/PunchingMachine/PunchingMachine01/measurements/input/isExecuting",
        "{\"value\": true}");
    // an island-level event
    publish(baseTopic + "/Island 1/events/emitted/command", "{\"value\": true}");
    // a topic with too few segments and one whose fifth segment is neither events nor measurements
    publish(belt, "{\"value\": true}");
    publish(belt + "/status/isExecuting", "{\"value\": false}");
    // another run's base topic: not matched by this test's filter, so it never reaches the service
    publish("dtps-e2e-other-" + UUID.randomUUID() + belt.substring(baseTopic.length()) + "/measurements/x",
        "{\"value\": false}");
  }
}
