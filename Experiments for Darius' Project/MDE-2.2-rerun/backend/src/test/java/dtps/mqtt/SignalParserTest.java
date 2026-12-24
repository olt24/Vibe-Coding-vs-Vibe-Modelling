/* (c) https://github.com/MontiCore/monticore */

package dtps.mqtt;

import dtps.machines.LineMachine;
import dtps.machines.MachineConfiguration;
import dtps.replay.Message;
import dtps.replay.Recording;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.logging.Level;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SignalParserTest {

  private static final String BELT = "PLC/Island 1/ConveyorBelt/ConveyorBelt01";
  private static final String GRIPPER = "PLC/Island 1/VacuumGripper/VacuumGripper01";

  /** The boolean signals of SRS Table 3.1, listed here independently of the parser. */
  private static final List<String> TABLE_31_FLAGS = List.of(
      "isExecuting",
      "sortingLineActMotorConveyor", "sortingLineActCompressorOn", "sortingLineActRedEjector",
      "vacuumActVerticalUp", "vacuumActVerticalDown", "vacuumActRotRight", "vacuumActRotLeft",
      "vacuumActArmOut", "vacuumActArmIn", "vacuumActCompressorOn", "vacuumActValve",
      "conveyorActForward", "conveyorActBackward",
      "multiProcessingActOvenInward", "multiProcessingSensOven", "multiProcessingOvenLight",
      "multiProcessingActGripperToOven", "multiProcessingSensTurntablePosVacuum",
      "multiProcessingActRotClockwise", "multiProcessingSensTurntablePosSaw", "multiProcessingActSaw",
      "multiProcessingActConveyorForward", "multiProcessingCompressor",
      "highbayActDown", "highbayActUp", "highbayActCantileverForward", "highbayActCantileverBackward");

  private static final List<String> TABLE_31_COUNTS = List.of(
      "vacuumSensRotEncoderCounter", "vacuumSensVerticalEncoderCounter", "vacuumSensArmEncoderCounter");

  private final SignalParser parser = new SignalParser(Set.of(BELT, GRIPPER));

  private Optional<SignalEvent> parse(String topic, String payload) {
    return parser.parse(topic, payload.getBytes(StandardCharsets.UTF_8), 42);
  }

  private Optional<SignalEvent> belt(String signal, String payload) {
    return parse(BELT + "/measurements/internal/" + signal, payload);
  }

  private static SignalValue value(Optional<SignalEvent> event) {
    return event.orElseThrow().value();
  }

  private static String feedback(String inner) {
    return "{\"value\": \"" + inner.replace("\"", "\\\"") + "\"}";
  }

  @Test
  void splitsTheTopicIntoMachineAndSignal() {
    assertEquals(new SignalEvent(BELT, "isExecuting", new SignalValue.Flag(true), 42),
        belt("isExecuting", "{\"value\": true, \"timestamp\": \"x\"}").orElseThrow());
    // five segments are enough; the last one names the signal
    assertEquals("events", parse(BELT + "/events", "{\"value\": 1}").orElseThrow().signal());
  }

  @Test
  void ignoresForeignTopicsAtDebugLevel() {
    try (LogCapture log = new LogCapture(SignalParser.class)) {
      for (String topic : List.of(
          "PLC/Island 1/events/x/measurements/isExecuting",
          "PLC/Island 1/events",
          BELT,
          BELT + "/commands/isExecuting",
          "PLC/Island 1/PunchingMachine/PunchingMachine01/measurements/isExecuting")) {
        assertTrue(parse(topic, "{\"value\": true}").isEmpty(), topic);
      }
      assertEquals(5, log.entries().size());
      assertTrue(log.entries().stream().allMatch(entry -> entry.level() == Level.FINE));
    }
  }

  @Test
  void readsTypedValues() {
    assertEquals(new SignalValue.Flag(false), value(belt("conveyorActForward", "{\"value\": false}")));
    assertEquals(new SignalValue.Count(-2690),
        value(parse(GRIPPER + "/measurements/input/vacuumSensRotEncoderCounter", "{\"value\": -2690}")));
    assertEquals(new SignalValue.Feedback("a", "INITIALIZED_IDLE", "b"),
        value(parse(BELT + "/events/internal/machine_feedback",
            feedback("{\"jsonType\":\"a\",\"status\":\"INITIALIZED_IDLE\",\"info\":\"b\"}"))));
  }

  @Test
  void acceptsOtherSignalsWithBooleanIntegerOrString() {
    assertEquals(new SignalValue.Flag(true), value(belt("conveyorSensFeed", "{\"value\": true}")));
    assertEquals(new SignalValue.Count(7), value(belt("something", "{\"value\": 7}")));
    assertEquals(new SignalValue.Text("go"), value(belt("command", "{\"value\": \"go\"}")));
    for (String invalid : List.of("{\"value\": 1.5}", "{\"value\": null}", "{\"value\": []}",
        "{\"value\": {}}", "{}", "[1]", "7", "", "nonsense")) {
      assertTrue(belt("something", invalid).isEmpty(), invalid);
    }
  }

  @Test
  void anyUnreadableExecutionSignalIsAcceptedAsUnreadable() {
    try (LogCapture log = new LogCapture(SignalParser.class)) {
      List<String> payloads = List.of("", "not json", "[true]", "true", "{}", "{\"value\": null}",
          "{\"value\": 1}", "{\"value\": \"true\"}", "{\"value\": true} x");
      for (String payload : payloads) {
        assertEquals(new SignalValue.Unreadable(), value(belt("isExecuting", payload)), payload);
      }
      byte[] notUtf8 = {'{', '"', 'v', 'a', 'l', 'u', 'e', '"', ':', '"', (byte) 0xff, '"', '}'};
      assertEquals(new SignalValue.Unreadable(),
          parser.parse(BELT + "/measurements/internal/isExecuting", notUtf8, 1).orElseThrow().value());
      assertEquals(payloads.size() + 1,
          log.entries().stream().filter(entry -> entry.level() == Level.WARNING).count());
    }
  }

  @Test
  void dropsOtherInvalidPayloadsWithAWarning() {
    try (LogCapture log = new LogCapture(SignalParser.class)) {
      assertTrue(belt("conveyorActForward", "{\"value\": 1}").isEmpty());
      assertTrue(belt("conveyorActForward", "{\"value\": \"true\"}").isEmpty());
      assertTrue(parse(GRIPPER + "/measurements/input/vacuumSensRotEncoderCounter", "{\"value\": true}").isEmpty());
      assertTrue(parse(GRIPPER + "/measurements/input/vacuumSensRotEncoderCounter", "{\"value\": 2.0}").isEmpty());
      assertTrue(parse(GRIPPER + "/measurements/input/vacuumSensRotEncoderCounter",
          "{\"value\": 99999999999999999999}").isEmpty());
      for (String bad : List.of("{\"value\": true}", feedback("not json"), feedback("[1]"),
          feedback("{\"status\":\"RUNNING\",\"info\":\"b\"}"),
          feedback("{\"jsonType\":\"a\",\"status\":1,\"info\":\"b\"}"),
          feedback("{\"jsonType\":\"a\",\"status\":\"RUNNING\"}"))) {
        assertTrue(parse(BELT + "/events/internal/machine_feedback", bad).isEmpty(), bad);
      }
      assertEquals(11, log.entries().size());
      assertTrue(log.entries().stream().allMatch(entry -> entry.level() == Level.WARNING));
    }
  }

  @Test
  void dropsPayloadsOver100KiBForEverySignal() {
    String start = "{\"value\": true";
    String atLimit = start + " ".repeat(SignalParser.MAX_PAYLOAD_BYTES - start.length() - 1) + "}";
    assertEquals(102_400, atLimit.length());

    assertEquals(new SignalValue.Flag(true), value(belt("isExecuting", atLimit)));
    assertTrue(belt("isExecuting", atLimit + " ").isEmpty());
    assertTrue(belt("something", atLimit + " ").isEmpty());
  }

  @Test
  void everyBooleanSignalOfTable31TakesOnlyABoolean() {
    for (String signal : TABLE_31_FLAGS) {
      assertEquals(new SignalValue.Flag(true), value(belt(signal, "{\"value\": true}")), signal);
      for (String wrong : List.of("{\"value\": 1}", "{\"value\": 0}", "{\"value\": \"true\"}")) {
        Optional<SignalEvent> event = belt(signal, wrong);
        if (signal.equals("isExecuting")) {
          assertEquals(new SignalValue.Unreadable(), value(event), wrong);
        } else {
          assertTrue(event.isEmpty(), signal + " " + wrong);
        }
      }
    }
  }

  @Test
  void everyEncoderCounterOfTable31TakesOnlyAnInteger() {
    for (String signal : TABLE_31_COUNTS) {
      assertEquals(new SignalValue.Count(810), value(belt(signal, "{\"value\": 810}")), signal);
      for (String wrong : List.of("{\"value\": true}", "{\"value\": \"810\"}", "{\"value\": 8.5}", "810")) {
        assertTrue(belt(signal, wrong).isEmpty(), signal + " " + wrong);
      }
    }
  }

  @Test
  void ignoresShortTopicsAndEventsInTheThirdSegment() {
    SignalParser listed = new SignalParser(Set.of(BELT, "a/b/events/d", "a/b/c/events"));
    byte[] payload = "{\"value\": true}".getBytes(StandardCharsets.UTF_8);
    for (String topic : List.of("", "PLC", "PLC/Island 1", "PLC/Island 1/ConveyorBelt", BELT,
        // segment 3 is "events": ignored although such a machine is listed
        "a/b/events/d/measurements/isExecuting",
        // segment 5 has to be exactly "events" or "measurements"
        BELT + "/Measurements/isExecuting", BELT + "/event/isExecuting", BELT + "//measurements/isExecuting")) {
      assertTrue(listed.parse(topic, payload, 0).isEmpty(), topic);
    }
    // "events" in another segment does not make a topic foreign
    assertEquals("a/b/c/events",
        listed.parse("a/b/c/events/measurements/isExecuting", payload, 0).orElseThrow().machineTopic());
  }

  @Test
  void theLastSegmentNamesTheSignalAtAnyDepth() {
    assertEquals("conveyorActForward",
        parse(BELT + "/measurements/conveyorActForward", "{\"value\": true}").orElseThrow().signal());
    assertEquals("conveyorActForward",
        parse(BELT + "/measurements/a/b/c/conveyorActForward", "{\"value\": true}").orElseThrow().signal());
    assertEquals(BELT,
        parse(BELT + "/events/internal/isExecuting", "{\"value\": true}").orElseThrow().machineTopic());
  }

  @Test
  void feedbackMustBeAStringHoldingTheThreeFields() {
    assertTrue(belt("machine_feedback",
        "{\"value\": {\"jsonType\":\"a\",\"status\":\"RUNNING\",\"info\":\"b\"}}").isEmpty());
    assertTrue(belt("machine_feedback", feedback("{\"jsonType\":\"a\",\"status\":\"RUNNING\",\"info\":null}"))
        .isEmpty());
    assertTrue(belt("machine_feedback", feedback("{\"jsonType\":\"a\",\"info\":\"b\"}")).isEmpty());
    // further fields and text outside ASCII do not matter
    assertEquals(new SignalValue.Feedback("a", "RUNNING", "Förderband"), value(belt("machine_feedback",
        feedback("{\"jsonType\":\"a\",\"status\":\"RUNNING\",\"info\":\"Förderband\",\"x\":1}"))));
  }

  @Test
  void acceptsM1AsTable71Counts() throws IOException {
    Map<String, String> machineIds = MachineConfiguration.load("classpath:machines.json").instances().stream()
        .collect(Collectors.toMap(MachineConfiguration.Instance::mqttTopic, MachineConfiguration.Instance::machineId));
    SignalParser registered = new SignalParser(machineIds.keySet());
    Map<String, Integer> accepted = new HashMap<>();
    int total = 0;

    for (Message message : Recording.read(Path.of(System.getProperty("dtps.recording")))) {
      Optional<SignalEvent> event = registered.parse(message.topic(), message.payload(), 0);
      if (event.isPresent()) {
        accepted.merge(machineIds.get(event.get().machineTopic()), 1, Integer::sum);
        total++;
      }
    }

    List<Integer> inLineOrder = new ArrayList<>();
    for (LineMachine machine : LineMachine.values()) {
      inLineOrder.add(accepted.get(machine.machineId()));
    }
    assertEquals(31_884, total);
    assertEquals(List.of(374, 11_368, 117, 6_080, 538, 13_407), inLineOrder);
  }
}
