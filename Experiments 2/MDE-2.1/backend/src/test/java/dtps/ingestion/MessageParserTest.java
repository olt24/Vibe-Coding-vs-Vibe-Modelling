/* (c) https://github.com/MontiCore/monticore */

package dtps.ingestion;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;
import org.junit.jupiter.params.provider.ValueSource;

import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Set;
import java.util.stream.Stream;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertInstanceOf;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MessageParserTest {

  private static final String BELT = "PLC/Island 1/ConveyorBelt/ConveyorBelt01";

  private final MessageParser parser = new MessageParser(Set.of(BELT));

  private static byte[] bytes(String text) {
    return text.getBytes(StandardCharsets.UTF_8);
  }

  private static String measurement(String signal) {
    return BELT + "/measurements/input/" + signal;
  }

  private MessageParser.Result parse(String signal, String payload) {
    return parser.parse(measurement(signal), bytes(payload), 42);
  }

  private SignalValue accepted(String signal, String payload) {
    var result = assertInstanceOf(MessageParser.Accepted.class, parse(signal, payload), signal + " " + payload);
    assertNull(result.problem());
    return result.event().value();
  }

  private String rejected(String signal, byte[] payload) {
    return assertInstanceOf(MessageParser.Rejected.class,
        parser.parse(measurement(signal), payload, 42), signal).reason();
  }

  // ---- topics (ING-4) ----

  @Test
  void identifiesTheMachineByFourSegmentsAndTheSignalByTheLast() {
    var result = assertInstanceOf(MessageParser.Accepted.class,
        parser.parse(BELT + "/measurements/input/conveyorActForward", bytes("{\"value\": true}"), 42));

    assertEquals(new SignalEvent(BELT, "conveyorActForward", new SignalValue.Flag(true), 42), result.event());
  }

  @Test
  void acceptsEventsAsSegmentFiveAndExactlyFiveSegments() {
    for (String topic : new String[] {BELT + "/events/emitted/command", BELT + "/measurements",
        BELT + "/events/a/b/c/d"}) {
      assertInstanceOf(MessageParser.Accepted.class, parser.parse(topic, bytes("{\"value\": 1}"), 0), topic);
    }
  }

  @ParameterizedTest
  @ValueSource(strings = {
      "PLC/Island 1/events/x/measurements/s",
      "PLC/Island 1/events",
      "PLC/Island 1/ConveyorBelt/ConveyorBelt01",
      "PLC/Island 1/ConveyorBelt",
      "x",
      "",
      "PLC/Island 1/ConveyorBelt/ConveyorBelt01/status/s",
      "PLC/Island 1/ConveyorBelt/ConveyorBelt01//s",
      "PLC/Island 1/ConveyorBelt/ConveyorBelt01/Measurements/s",
      "PLC/Island 1/PunchingMachine/PunchingMachine01/measurements/input/isExecuting",
      "PLC/Island 2/ConveyorBelt/ConveyorBelt01/measurements/input/isExecuting",
      "plc/Island 1/ConveyorBelt/ConveyorBelt01/measurements/input/isExecuting",
  })
  void ignoresForeignTrafficWhateverItsPayload(String topic) {
    for (byte[] payload : new byte[][] {bytes("{\"value\": true}"), bytes("not json"),
        new byte[MessageParser.MAX_PAYLOAD_BYTES + 1]}) {
      assertInstanceOf(MessageParser.Ignored.class, parser.parse(topic, payload, 0), topic);
    }
  }

  // ---- values (ING-5) ----

  @Test
  void readsBooleansIntegersAndTexts() {
    assertEquals(new SignalValue.Flag(false), accepted("conveyorActBackward", "{\"value\": false}"));
    assertEquals(new SignalValue.IntegerValue(2690), accepted("vacuumSensRotEncoderCounter",
        "{\"value\": 2690, \"timestamp\": \"2025-05-12T11:59:13.992289+00:00Z\"}"));
    assertEquals(new SignalValue.IntegerValue(-5), accepted("vacuumSensArmEncoderCounter", "{\"value\": -5}"));
  }

  @Test
  void readsTheThreeTextsOfMachineFeedback() {
    SignalValue value = accepted("machine_feedback",
        "{\"value\": \"{\\\"jsonType\\\": \\\"MACHINE_FEEDBACK\\\", \\\"status\\\": \\\"INITIALIZED_IDLE\\\", "
            + "\\\"info\\\": \\\"\\\"}\"}");

    assertEquals(new SignalValue.Feedback("MACHINE_FEEDBACK", "INITIALIZED_IDLE", ""), value);
  }

  @Test
  void aSignalWithoutARuleMayCarryABooleanAnIntegerOrAText() {
    assertEquals(new SignalValue.Flag(true), accepted("conveyorSensFeed", "{\"value\": true}"));
    assertEquals(new SignalValue.IntegerValue(7), accepted("highbaySensVerticalEncoderCounter", "{\"value\": 7}"));
    assertEquals(new SignalValue.Text("{\"commandId\": 8}"),
        accepted("command_feedback", "{\"value\": \"{\\\"commandId\\\": 8}\"}"));
  }

  static Stream<Arguments> wronglyTyped() {
    return Stream.of(
        Arguments.of("conveyorActForward", "{\"value\": 1}"),
        Arguments.of("conveyorActForward", "{\"value\": \"true\"}"),
        Arguments.of("conveyorActForward", "{\"value\": null}"),
        Arguments.of("vacuumSensRotEncoderCounter", "{\"value\": 1.5}"),
        Arguments.of("vacuumSensRotEncoderCounter", "{\"value\": 2.0}"),
        Arguments.of("vacuumSensRotEncoderCounter", "{\"value\": 1e3}"),
        Arguments.of("vacuumSensRotEncoderCounter", "{\"value\": \"12\"}"),
        Arguments.of("vacuumSensRotEncoderCounter", "{\"value\": true}"),
        Arguments.of("vacuumSensRotEncoderCounter", "{\"value\": 99999999999999999999}"),
        Arguments.of("machine_feedback", "{\"value\": true}"),
        Arguments.of("machine_feedback", "{\"value\": {\"jsonType\": \"a\", \"status\": \"b\", \"info\": \"\"}}"),
        Arguments.of("machine_feedback", "{\"value\": \"not json\"}"),
        Arguments.of("machine_feedback", "{\"value\": \"[]\"}"),
        Arguments.of("machine_feedback", "{\"value\": \"{\\\"status\\\": \\\"STOPPED\\\"}\"}"),
        Arguments.of("machine_feedback",
            "{\"value\": \"{\\\"jsonType\\\": \\\"a\\\", \\\"status\\\": 1, \\\"info\\\": \\\"\\\"}\"}"),
        Arguments.of("unlisted", "{\"value\": 1.5}"),
        Arguments.of("unlisted", "{\"value\": null}"),
        Arguments.of("unlisted", "{\"value\": []}"),
        Arguments.of("unlisted", "{\"value\": {}}"));
  }

  @ParameterizedTest
  @MethodSource("wronglyTyped")
  void rejectsAWronglyTypedValue(String signal, String payload) {
    assertNotNull(rejected(signal, bytes(payload)));
  }

  static Stream<byte[]> unreadablePayloads() {
    return Stream.of(
        new byte[0],
        bytes("not json"),
        bytes("{\"value\": true"),
        bytes("{\"value\": true} {}"),
        bytes("[true]"),
        bytes("true"),
        bytes("null"),
        bytes("{}"),
        bytes("{\"Value\": true}"),
        new byte[] {'{', '"', 'v', 'a', 'l', 'u', 'e', '"', ':', '"', (byte) 0xC3, '"', '}'},
        bytes("{\"value\": " + "[".repeat(5000) + "]".repeat(5000) + "}"));
  }

  @ParameterizedTest
  @MethodSource("unreadablePayloads")
  void rejectsAnUnreadablePayload(byte[] payload) {
    for (String signal : new String[] {"conveyorActForward", "vacuumSensRotEncoderCounter", "machine_feedback",
        "unlisted"}) {
      assertNotNull(rejected(signal, payload));
    }
  }

  /** The boolean signals of SRS Table 3.1 besides isExecuting, written out from the SRS, not from the parser. */
  private static final String[] BOOLEAN_SIGNALS = {
      "sortingLineActMotorConveyor", "sortingLineActCompressorOn", "sortingLineActRedEjector",
      "vacuumActVerticalUp", "vacuumActVerticalDown", "vacuumActRotRight", "vacuumActRotLeft", "vacuumActArmOut",
      "vacuumActArmIn", "vacuumActCompressorOn", "vacuumActValve",
      "conveyorActForward", "conveyorActBackward",
      "multiProcessingActOvenInward", "multiProcessingSensOven", "multiProcessingOvenLight",
      "multiProcessingActGripperToOven", "multiProcessingSensTurntablePosVacuum", "multiProcessingActRotClockwise",
      "multiProcessingSensTurntablePosSaw", "multiProcessingActSaw", "multiProcessingActConveyorForward",
      "multiProcessingCompressor",
      "highbayActDown", "highbayActUp", "highbayActCantileverForward", "highbayActCantileverBackward"};

  /** The integer signals of SRS Table 3.1: the three encoder counters of the vacuum gripper. */
  private static final String[] INTEGER_SIGNALS = {
      "vacuumSensRotEncoderCounter", "vacuumSensVerticalEncoderCounter", "vacuumSensArmEncoderCounter"};

  @Test
  void everyBooleanSignalTakesABooleanAndNothingElse() {
    assertEquals(27, BOOLEAN_SIGNALS.length);
    for (String signal : BOOLEAN_SIGNALS) {
      assertEquals(new SignalValue.Flag(true), accepted(signal, "{\"value\": true}"), signal);
      assertEquals(new SignalValue.Flag(false), accepted(signal, "{\"value\": false}"), signal);
      for (String wrong : new String[] {"{\"value\": 1}", "{\"value\": 0}", "{\"value\": \"true\"}",
          "{\"value\": null}", "{\"value\": 1.5}"}) {
        assertNotNull(rejected(signal, bytes(wrong)), signal + " " + wrong);
      }
    }
  }

  @Test
  void everyIntegerSignalTakesAnIntegerAndNothingElse() {
    assertEquals(3, INTEGER_SIGNALS.length);
    for (String signal : INTEGER_SIGNALS) {
      assertEquals(new SignalValue.IntegerValue(0), accepted(signal, "{\"value\": 0}"), signal);
      assertEquals(new SignalValue.IntegerValue(2690), accepted(signal, "{\"value\": 2690}"), signal);
      assertEquals(new SignalValue.IntegerValue(-17), accepted(signal, "{\"value\": -17}"), signal);
      for (String wrong : new String[] {"{\"value\": true}", "{\"value\": false}", "{\"value\": 1.5}",
          "{\"value\": \"7\"}", "{\"value\": null}"}) {
        assertNotNull(rejected(signal, bytes(wrong)), signal + " " + wrong);
      }
    }
  }

  @Test
  void machineFeedbackNeedsAllThreeTexts() {
    String feedback = "{\"value\": \"{\\\"jsonType\\\": \\\"MACHINE_FEEDBACK\\\", \\\"status\\\": \\\"STOPPED\\\", "
        + "\\\"info\\\": \\\"x\\\", \\\"extra\\\": 1}\"}";
    assertEquals(new SignalValue.Feedback("MACHINE_FEEDBACK", "STOPPED", "x"), accepted("machine_feedback", feedback));
    String[] withoutOne = {
        "{\"value\": \"{\\\"status\\\": \\\"b\\\", \\\"info\\\": \\\"c\\\"}\"}",
        "{\"value\": \"{\\\"jsonType\\\": \\\"a\\\", \\\"info\\\": \\\"c\\\"}\"}",
        "{\"value\": \"{\\\"jsonType\\\": \\\"a\\\", \\\"status\\\": \\\"b\\\"}\"}"};
    for (String payload : withoutOne) {
      assertNotNull(rejected("machine_feedback", bytes(payload)), payload);
    }
  }

  @Test
  void twoRegisteredMachinesAreToldApartByTheirFourSegments() {
    String gripper = "PLC/Island 1/VacuumGripper/VacuumGripper01";
    MessageParser both = new MessageParser(Set.of(BELT, gripper));
    var belt = assertInstanceOf(MessageParser.Accepted.class,
        both.parse(BELT + "/measurements/input/isExecuting", bytes("{\"value\": true}"), 1));
    var other = assertInstanceOf(MessageParser.Accepted.class,
        both.parse(gripper + "/measurements/input/isExecuting", bytes("{\"value\": false}"), 2));
    assertEquals(BELT, belt.event().machineTopic());
    assertEquals(gripper, other.event().machineTopic());
    assertInstanceOf(MessageParser.Ignored.class, both.parse(
        "PLC/Island 1/VacuumGripper/VacuumGripper02/measurements/input/isExecuting", bytes("{\"value\": true}"), 3));
  }

  // ---- isExecuting (I-10) ----

  @Test
  void readsIsExecuting() {
    assertEquals(new SignalValue.Flag(true), accepted("isExecuting", "{\"value\": true}"));
    assertEquals(new SignalValue.Flag(false), accepted("isExecuting", "{\"value\": false}"));
  }

  @ParameterizedTest
  @MethodSource("unreadablePayloads")
  void anUnreadableIsExecutingPayloadIsAnEventWithAProblemToWarnAbout(byte[] payload) {
    var result = assertInstanceOf(MessageParser.Accepted.class,
        parser.parse(measurement("isExecuting"), payload, 9));

    assertEquals(new SignalEvent(BELT, "isExecuting", new SignalValue.Unreadable(), 9), result.event());
    assertNotNull(result.problem());
  }

  @ParameterizedTest
  @ValueSource(strings = {"{\"value\": 1}", "{\"value\": \"true\"}", "{\"value\": null}"})
  void aNonBooleanIsExecutingValueIsUnreadableToo(String payload) {
    var result = assertInstanceOf(MessageParser.Accepted.class, parse("isExecuting", payload));

    assertEquals(new SignalValue.Unreadable(), result.event().value());
  }

  // ---- size ----

  /** A valid payload of exactly the given size. */
  private static byte[] payloadOfSize(int size) {
    String head = "{\"value\": true, \"pad\": \"";
    byte[] payload = new byte[size];
    Arrays.fill(payload, (byte) 'x');
    System.arraycopy(bytes(head), 0, payload, 0, head.length());
    payload[size - 2] = '"';
    payload[size - 1] = '}';
    return payload;
  }

  @Test
  void dropsPayloadsOver102400BytesForEverySignal() {
    for (String signal : new String[] {"isExecuting", "conveyorActForward", "unlisted"}) {
      assertInstanceOf(MessageParser.Accepted.class,
          parser.parse(measurement(signal), payloadOfSize(102_400), 0), signal);
      String reason = rejected(signal, payloadOfSize(102_401));
      assertTrue(reason.contains("102401 bytes"), reason);
    }
  }
}
