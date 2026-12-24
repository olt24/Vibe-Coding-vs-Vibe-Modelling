/* (c) https://github.com/MontiCore/monticore */

package dtps.ingestion;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.ObjectReader;

import java.nio.ByteBuffer;
import java.nio.charset.CharacterCodingException;
import java.nio.charset.CodingErrorAction;
import java.nio.charset.StandardCharsets;
import java.util.Set;

/**
 * Turns a message into a signal event (SRS ING-4, ING-5, REL-1; Interpretations I-10 and
 * I-11 of PLAN.md). It has no state besides the registered machines and never throws for a
 * message, whatever it holds.
 */
@jsweet.lang.Erased
public final class MessageParser {

  /** Larger payloads are dropped (ING-5). */
  public static final int MAX_PAYLOAD_BYTES = 100 * 1024;

  static final String IS_EXECUTING = "isExecuting";
  static final String MACHINE_FEEDBACK = "machine_feedback";

  /** The boolean signals of SRS Table 3.1. The names are unique across the machine types. */
  private static final Set<String> BOOLEAN_SIGNALS = Set.of(
      IS_EXECUTING,
      "sortingLineActMotorConveyor", "sortingLineActCompressorOn", "sortingLineActRedEjector",
      "vacuumActVerticalUp", "vacuumActVerticalDown", "vacuumActRotRight", "vacuumActRotLeft",
      "vacuumActArmOut", "vacuumActArmIn", "vacuumActCompressorOn", "vacuumActValve",
      "conveyorActForward", "conveyorActBackward",
      "multiProcessingActOvenInward", "multiProcessingSensOven", "multiProcessingOvenLight",
      "multiProcessingActGripperToOven", "multiProcessingSensTurntablePosVacuum",
      "multiProcessingActRotClockwise", "multiProcessingSensTurntablePosSaw",
      "multiProcessingActSaw", "multiProcessingActConveyorForward", "multiProcessingCompressor",
      "highbayActDown", "highbayActUp", "highbayActCantileverForward", "highbayActCantileverBackward");

  /** The integer signals of SRS Table 3.1: the encoder counters. */
  private static final Set<String> INTEGER_SIGNALS = Set.of(
      "vacuumSensRotEncoderCounter", "vacuumSensVerticalEncoderCounter", "vacuumSensArmEncoderCounter");

  private static final int MACHINE_SEGMENTS = 4;

  private static final ObjectReader JSON =
      new ObjectMapper().reader().with(DeserializationFeature.FAIL_ON_TRAILING_TOKENS);

  /** What became of a message. */
  @jsweet.lang.Erased
  public sealed interface Result {
  }

  /**
   * @param problem null, or why the event of an unreadable {@code isExecuting} payload
   *                deserves a warning
   */
  @jsweet.lang.Erased
  public record Accepted(SignalEvent event, String problem) implements Result {
  }

  /** Expected foreign traffic; logged at debug level. */
  @jsweet.lang.Erased
  public record Ignored(String reason) implements Result {
  }

  /** An invalid payload of a registered machine; logged as a warning. */
  @jsweet.lang.Erased
  public record Rejected(String reason) implements Result {
  }

  private final Set<String> machineTopics;

  /** @param machineTopics the {@code mqttTopic} of every registered machine */
  public MessageParser(Set<String> machineTopics) {
    this.machineTopics = Set.copyOf(machineTopics);
  }

  public Result parse(String topic, byte[] payload, long arrivalNanos) {
    // the topic is checked first, so that foreign traffic stays quiet whatever it carries
    String[] segments = topic.split("/", -1);
    if (segments.length > 2 && segments[2].equals("events")) {
      return new Ignored("island-level event");
    }
    if (segments.length < MACHINE_SEGMENTS + 1) {
      return new Ignored("fewer than 5 topic segments");
    }
    if (!segments[4].equals("events") && !segments[4].equals("measurements")) {
      return new Ignored("topic segment 5 is neither events nor measurements");
    }
    String machineTopic = String.join("/", segments[0], segments[1], segments[2], segments[3]);
    if (!machineTopics.contains(machineTopic)) {
      return new Ignored("unregistered machine");
    }
    String signal = segments[segments.length - 1];

    if (payload.length > MAX_PAYLOAD_BYTES) {
      return new Rejected("payload of " + payload.length + " bytes is over " + MAX_PAYLOAD_BYTES);
    }
    try {
      return new Accepted(new SignalEvent(machineTopic, signal, value(signal, payload), arrivalNanos), null);
    } catch (InvalidPayload e) {
      if (signal.equals(IS_EXECUTING)) {
        return new Accepted(
            new SignalEvent(machineTopic, signal, new SignalValue.Unreadable(), arrivalNanos), e.getMessage());
      }
      return new Rejected(e.getMessage());
    }
  }

  private static SignalValue value(String signal, byte[] payload) throws InvalidPayload {
    JsonNode object = object(utf8(payload), "payload");
    JsonNode value = object.get("value");
    if (value == null) {
      throw new InvalidPayload("payload has no field 'value'");
    }
    if (BOOLEAN_SIGNALS.contains(signal)) {
      require(value.isBoolean(), "a boolean");
      return new SignalValue.Flag(value.booleanValue());
    }
    if (INTEGER_SIGNALS.contains(signal)) {
      require(isInteger(value), "an integer");
      return new SignalValue.IntegerValue(value.longValue());
    }
    if (signal.equals(MACHINE_FEEDBACK)) {
      require(value.isTextual(), "a JSON text");
      JsonNode feedback = object(value.textValue(), "'value'");
      return new SignalValue.Feedback(
          text(feedback, "jsonType"), text(feedback, "status"), text(feedback, "info"));
    }
    // a signal without a rule: any of the value types the line publishes
    if (value.isBoolean()) {
      return new SignalValue.Flag(value.booleanValue());
    }
    if (isInteger(value)) {
      return new SignalValue.IntegerValue(value.longValue());
    }
    require(value.isTextual(), "a boolean, an integer or a text");
    return new SignalValue.Text(value.textValue());
  }

  /** Decodes strictly: undecodable bytes make the payload invalid instead of being replaced. */
  private static String utf8(byte[] payload) throws InvalidPayload {
    try {
      return StandardCharsets.UTF_8.newDecoder()
          .onMalformedInput(CodingErrorAction.REPORT)
          .onUnmappableCharacter(CodingErrorAction.REPORT)
          .decode(ByteBuffer.wrap(payload))
          .toString();
    } catch (CharacterCodingException e) {
      throw new InvalidPayload("payload is not UTF-8");
    }
  }

  private static JsonNode object(String json, String what) throws InvalidPayload {
    JsonNode node;
    try {
      node = JSON.readTree(json);
    } catch (JsonProcessingException e) {
      // also covers Jackson's limits on nesting depth and number length
      throw new InvalidPayload(what + " is not JSON");
    }
    if (node == null || !node.isObject()) {
      throw new InvalidPayload(what + " is not a JSON object");
    }
    return node;
  }

  private static boolean isInteger(JsonNode value) {
    return value.isIntegralNumber() && value.canConvertToLong();
  }

  private static String text(JsonNode feedback, String field) throws InvalidPayload {
    JsonNode node = feedback.get(field);
    if (node == null || !node.isTextual()) {
      throw new InvalidPayload("'value' has no text '" + field + "'");
    }
    return node.textValue();
  }

  private static void require(boolean condition, String expected) throws InvalidPayload {
    if (!condition) {
      throw new InvalidPayload("'value' is not " + expected);
    }
  }

  @jsweet.lang.Erased
  private static final class InvalidPayload extends Exception {
    InvalidPayload(String message) {
      super(message, null, false, false);
    }
  }
}
