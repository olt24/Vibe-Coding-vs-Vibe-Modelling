package dtps.ingest;

import dtps.ingest.SignalValue.BooleanValue;
import dtps.ingest.SignalValue.FeedbackValue;
import dtps.ingest.SignalValue.IntegerValue;
import dtps.ingest.SignalValue.OtherValue;
import dtps.ingest.SignalValue.UnreadableExecution;
import org.junit.jupiter.api.Test;

import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MessageRulesTest {

  private static final String BELT = "PLC/Island 1/ConveyorBelt/ConveyorBelt01";

  @Test
  void firstFourSegmentsNameTheMachineAndTheLastOneTheSignal() {
    assertEquals(new TopicParser.MachineSignal(BELT, "conveyorActForward"),
        TopicParser.parse(BELT + "/measurements/input/conveyorActForward").orElseThrow());
    assertEquals(new TopicParser.MachineSignal(BELT, "machine_feedback"),
        TopicParser.parse(BELT + "/events/output/machine_feedback").orElseThrow());
    assertEquals("measurements", TopicParser.parse(BELT + "/measurements").orElseThrow().signal());
  }

  @Test
  void ignoresForeignTopics() {
    for (String topic : List.of(
        "PLC/Island 1/events/input/isExecuting",        // island-level event
        "PLC/Island 1/events/x/measurements/isExecuting",
        BELT,                                           // fewer than five segments
        "PLC",
        BELT + "/commands/input/isExecuting")) {        // fifth segment
      assertTrue(TopicParser.parse(topic).isEmpty(), topic);
    }
  }

  @Test
  void readsListedSignalsWithTheirType() {
    assertEquals(new BooleanValue(true), read("isExecuting", "{\"value\": true, \"timestamp\": \"x+00:00Z\"}"));
    assertEquals(new BooleanValue(false), read("vacuumActValve", "{\"value\": false}"));
    assertEquals(new IntegerValue(2690), read("vacuumSensRotEncoderCounter", "{\"value\": 2690}"));
    assertEquals(new FeedbackValue("MACHINE_FEEDBACK", "UNINITIALIZED_IDLE", ""), read("machine_feedback",
        "{\"value\": \"{\\\"jsonType\\\": \\\"MACHINE_FEEDBACK\\\", \\\"status\\\": \\\"UNINITIALIZED_IDLE\\\", "
            + "\\\"info\\\": \\\"\\\"}\"}"));
  }

  @Test
  void acceptsAnyValueOfAnUnlistedSignal() {
    assertEquals(new OtherValue(), read("command", "{\"value\": \"\\\"COMMAND VACUUM 8\\\"\"}"));
    assertEquals(new OtherValue(), read("vacuumSensRotEnd", "{\"value\": true}"));
  }

  @Test
  void dropsUnusablePayloadsOfOtherSignals() {
    for (String[] message : new String[][] {
        {"vacuumActValve", ""},
        {"vacuumActValve", "not json"},
        {"vacuumActValve", "[true]"},
        {"vacuumActValve", "{\"value\": true} trailing"},
        {"vacuumActValve", "{\"other\": true}"},
        {"vacuumActValve", "{\"value\": 1}"},
        {"vacuumSensRotEncoderCounter", "{\"value\": 1.5}"},
        {"vacuumSensRotEncoderCounter", "{\"value\": \"7\"}"},
        {"vacuumSensRotEncoderCounter", "{\"value\": 99999999999999999999}"},
        {"machine_feedback", "{\"value\": true}"},
        {"machine_feedback", "{\"value\": \"not json\"}"},
        {"machine_feedback", "{\"value\": \"{\\\"jsonType\\\": \\\"a\\\", \\\"status\\\": \\\"b\\\"}\"}"},
        {"command", "{\"value\": null}"},
        {"command", "{}"}}) {
      PayloadReader.Reading reading = PayloadReader.read(message[0], bytes(message[1]));
      assertNull(reading.value(), message[0] + " " + message[1]);
      assertNotNull(reading.problem());
    }
    assertNull(PayloadReader.read("vacuumActValve", new byte[] {'{', (byte) 0xC3, '}'}).value());
  }

  @Test
  void anUnusableExecutionStateIsReportedAsUnreadable() {
    for (String payload : List.of("", "not json", "7", "{}", "{\"value\": null}", "{\"value\": \"true\"}",
        "{\"value\": 1}")) {
      PayloadReader.Reading reading = PayloadReader.read("isExecuting", bytes(payload));
      assertEquals(new UnreadableExecution(), reading.value(), payload);
      assertNotNull(reading.problem());
    }
  }

  @Test
  void dropsPayloadsOver100KiBOfEverySignal() {
    byte[] atLimit = padded(102_400);
    byte[] overLimit = padded(102_401);

    assertEquals(new BooleanValue(true), PayloadReader.read("isExecuting", atLimit).value());
    assertNull(PayloadReader.read("isExecuting", overLimit).value());
    assertNull(PayloadReader.read("command", overLimit).value());
  }

  /** A valid payload filled with blanks up to the given size. */
  private static byte[] padded(int size) {
    byte[] start = bytes("{\"value\": true}");
    byte[] payload = Arrays.copyOf(start, size);
    Arrays.fill(payload, start.length, size, (byte) ' ');
    return payload;
  }

  private static SignalValue read(String signal, String payload) {
    PayloadReader.Reading reading = PayloadReader.read(signal, bytes(payload));
    assertNull(reading.problem(), reading.problem());
    return reading.value();
  }

  private static byte[] bytes(String text) {
    return text.getBytes(StandardCharsets.UTF_8);
  }
}
