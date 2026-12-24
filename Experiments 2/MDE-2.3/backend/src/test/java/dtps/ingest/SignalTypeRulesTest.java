package dtps.ingest;

import dtps.ingest.SignalValue.BooleanValue;
import dtps.ingest.SignalValue.FeedbackValue;
import dtps.ingest.SignalValue.IntegerValue;
import dtps.ingest.SignalValue.UnreadableExecution;
import org.junit.jupiter.api.Test;

import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Every signal of SRS Table 3.1 with its type (ING-5), and the topic rules at their edges (ING-4). */
class SignalTypeRulesTest {

  private static final String BELT = "PLC/Island 1/ConveyorBelt/ConveyorBelt01";

  /** The signals of Table 3.1 whose value is a boolean, apart from {@code isExecuting}. */
  private static final List<String> BOOLEAN_SIGNALS = List.of(
      "sortingLineActMotorConveyor", "sortingLineActCompressorOn", "sortingLineActRedEjector",
      "vacuumActVerticalUp", "vacuumActVerticalDown", "vacuumActRotRight", "vacuumActRotLeft",
      "vacuumActArmOut", "vacuumActArmIn", "vacuumActCompressorOn", "vacuumActValve",
      "conveyorActForward", "conveyorActBackward",
      "multiProcessingActOvenInward", "multiProcessingSensOven", "multiProcessingOvenLight",
      "multiProcessingActGripperToOven", "multiProcessingSensTurntablePosVacuum",
      "multiProcessingActRotClockwise", "multiProcessingSensTurntablePosSaw", "multiProcessingActSaw",
      "multiProcessingActConveyorForward", "multiProcessingCompressor",
      "highbayActDown", "highbayActUp", "highbayActCantileverForward", "highbayActCantileverBackward");

  private static final List<String> INTEGER_SIGNALS =
      List.of("vacuumSensRotEncoderCounter", "vacuumSensVerticalEncoderCounter", "vacuumSensArmEncoderCounter");

  private static PayloadReader.Reading read(String signal, String payload) {
    return PayloadReader.read(signal, payload.getBytes(StandardCharsets.UTF_8));
  }

  private static void dropped(String signal, String payload) {
    PayloadReader.Reading reading = read(signal, payload);
    assertNull(reading.value(), signal + " " + payload);
    assertTrue(reading.problem() != null, signal + " " + payload);
  }

  @Test
  void everyBooleanSignalTakesABooleanOnly() {
    for (String signal : BOOLEAN_SIGNALS) {
      assertEquals(new BooleanValue(true), read(signal, "{\"value\": true}").value(), signal);
      assertEquals(new BooleanValue(false), read(signal, "{\"value\": false}").value(), signal);
      dropped(signal, "{\"value\": 0}");
      dropped(signal, "{\"value\": \"false\"}");
    }
    assertEquals(new BooleanValue(false), read("isExecuting", "{\"value\": false}").value());
    assertEquals(new UnreadableExecution(), read("isExecuting", "{\"value\": 0}").value());
  }

  @Test
  void everyEncoderTakesAWholeNumberOnly() {
    for (String signal : INTEGER_SIGNALS) {
      assertEquals(new IntegerValue(-5), read(signal, "{\"value\": -5}").value(), signal);
      assertEquals(new IntegerValue(Long.MAX_VALUE), read(signal, "{\"value\": 9223372036854775807}").value(), signal);
      dropped(signal, "{\"value\": true}");
      dropped(signal, "{\"value\": 7.0}");
    }
  }

  @Test
  void theMachineFeedbackNeedsAllThreeStrings() {
    List<String> fields = List.of("jsonType", "status", "info");
    assertEquals(new FeedbackValue("a", "b", "c"), feedback(List.of("\\\"a\\\"", "\\\"b\\\"", "\\\"c\\\"")).value());
    for (int broken = 0; broken < fields.size(); broken++) {
      for (String replacement : new String[] {null, "1", "null"}) {
        List<String> values = new ArrayList<>(List.of("\\\"a\\\"", "\\\"b\\\"", "\\\"c\\\""));
        values.set(broken, replacement);
        assertNull(feedback(values).value(), fields.get(broken) + " = " + replacement);
      }
    }
    dropped("machine_feedback", "{\"value\": \"[1]\"}");
    dropped("machine_feedback", "{\"value\": {\"jsonType\": \"a\", \"status\": \"b\", \"info\": \"c\"}}");
  }

  /** A feedback message whose inner fields hold the given JSON texts, already escaped; null leaves one out. */
  private static PayloadReader.Reading feedback(List<String> values) {
    List<String> names = List.of("jsonType", "status", "info");
    List<String> members = new ArrayList<>();
    for (int i = 0; i < names.size(); i++) {
      if (values.get(i) != null) {
        members.add("\\\"" + names.get(i) + "\\\": " + values.get(i));
      }
    }
    return read("machine_feedback", "{\"value\": \"{" + String.join(", ", members) + "}\"}");
  }

  @Test
  void theFifthSegmentDecidesAndDeeperOnesDoNot() {
    assertEquals("x", TopicParser.parse(BELT + "/events/x").orElseThrow().signal());
    assertEquals("isExecuting",
        TopicParser.parse(BELT + "/measurements/a/b/events/isExecuting").orElseThrow().signal());
    assertTrue(TopicParser.parse(BELT + "/input/measurements/isExecuting").isEmpty());
    assertTrue(TopicParser.parse("PLC/Island 1/events/ConveyorBelt01/events/isExecuting").isEmpty());
  }

  @Test
  void onlyMessagesOfRegisteredMachinesAreHandedOn() {
    List<SignalEvent> events = new ArrayList<>();
    IngestionPipeline pipeline = new IngestionPipeline(Set.of(BELT), events::add);
    byte[] payload = "{\"value\": true}".getBytes(StandardCharsets.UTF_8);

    pipeline.handle("PLC/Island 1/PunchingMachine/PunchingMachine01/measurements/input/isExecuting", payload, 0);
    pipeline.handle("PLC/Island 2/ConveyorBelt/ConveyorBelt01/measurements/input/isExecuting", payload, 0);
    pipeline.handle(BELT + "/measurements/input/isExecuting", payload, 0);

    assertEquals(1, events.size());
    assertEquals(BELT, events.get(0).machineTopic());
  }
}
