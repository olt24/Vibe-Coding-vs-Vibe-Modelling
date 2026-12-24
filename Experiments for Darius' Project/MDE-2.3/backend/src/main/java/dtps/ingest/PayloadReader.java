package dtps.ingest;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import dtps.ingest.SignalValue.BooleanValue;
import dtps.ingest.SignalValue.FeedbackValue;
import dtps.ingest.SignalValue.IntegerValue;
import dtps.ingest.SignalValue.OtherValue;
import dtps.ingest.SignalValue.UnreadableExecution;

import java.nio.ByteBuffer;
import java.nio.charset.CharacterCodingException;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/** The payload rules of ING-5 (SRS) and interpretation I-10. */
public final class PayloadReader {

  public static final int MAX_PAYLOAD_BYTES = 100 * 1024;

  /**
   * @param value   the accepted value, or null if the message is dropped
   * @param problem what is wrong with the payload, or null if nothing is
   */
  public record Reading(SignalValue value, String problem) {
  }

  private enum Type { BOOLEAN, INTEGER, FEEDBACK }

  private static final String IS_EXECUTING = "isExecuting";

  /** The signals of SRS Table 3.1 and their types. */
  private static final Map<String, Type> LISTED_SIGNALS = listedSignals();

  private static final ObjectMapper MAPPER =
      new ObjectMapper().enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS);

  private PayloadReader() {
  }

  public static Reading read(String signal, byte[] payload) {
    if (payload.length > MAX_PAYLOAD_BYTES) {
      return new Reading(null, "payload of " + payload.length + " bytes exceeds " + MAX_PAYLOAD_BYTES);
    }
    try {
      return new Reading(value(LISTED_SIGNALS.get(signal), payload), null);
    } catch (IllegalArgumentException e) {
      // only the execution state is changed by an unusable payload
      return new Reading(IS_EXECUTING.equals(signal) ? new UnreadableExecution() : null, e.getMessage());
    }
  }

  private static SignalValue value(Type type, byte[] payload) {
    JsonNode value = object(utf8(payload)).get("value");
    require(value != null && !value.isNull(), "no field 'value'");
    if (type == null) {
      return new OtherValue();
    }
    return switch (type) {
      case BOOLEAN -> {
        require(value.isBoolean(), "'value' is not a boolean");
        yield new BooleanValue(value.booleanValue());
      }
      case INTEGER -> {
        require(value.isIntegralNumber() && value.canConvertToLong(), "'value' is not an integer");
        yield new IntegerValue(value.longValue());
      }
      case FEEDBACK -> {
        require(value.isTextual(), "'value' is not a JSON string");
        JsonNode feedback = object(value.textValue());
        yield new FeedbackValue(text(feedback, "jsonType"), text(feedback, "status"), text(feedback, "info"));
      }
    };
  }

  private static String utf8(byte[] payload) {
    try {
      return StandardCharsets.UTF_8.newDecoder().decode(ByteBuffer.wrap(payload)).toString();
    } catch (CharacterCodingException e) {
      throw new IllegalArgumentException("payload is not UTF-8");
    }
  }

  private static JsonNode object(String json) {
    try {
      JsonNode node = MAPPER.readTree(json);
      require(node != null && node.isObject(), "not a JSON object");
      return node;
    } catch (JsonProcessingException e) {
      throw new IllegalArgumentException("not a JSON object");
    }
  }

  private static String text(JsonNode node, String field) {
    JsonNode value = node.get(field);
    require(value != null && value.isTextual(), "feedback without the string '" + field + "'");
    return value.textValue();
  }

  private static void require(boolean condition, String problem) {
    if (!condition) {
      throw new IllegalArgumentException(problem);
    }
  }

  private static Map<String, Type> listedSignals() {
    Map<String, Type> signals = new HashMap<>();
    List.of(
        IS_EXECUTING,
        "sortingLineActMotorConveyor", "sortingLineActCompressorOn", "sortingLineActRedEjector",
        "vacuumActVerticalUp", "vacuumActVerticalDown", "vacuumActRotRight", "vacuumActRotLeft",
        "vacuumActArmOut", "vacuumActArmIn", "vacuumActCompressorOn", "vacuumActValve",
        "conveyorActForward", "conveyorActBackward",
        "multiProcessingActOvenInward", "multiProcessingSensOven", "multiProcessingOvenLight",
        "multiProcessingActGripperToOven", "multiProcessingSensTurntablePosVacuum",
        "multiProcessingActRotClockwise", "multiProcessingSensTurntablePosSaw", "multiProcessingActSaw",
        "multiProcessingActConveyorForward", "multiProcessingCompressor",
        "highbayActDown", "highbayActUp", "highbayActCantileverForward", "highbayActCantileverBackward"
    ).forEach(signal -> signals.put(signal, Type.BOOLEAN));
    List.of("vacuumSensRotEncoderCounter", "vacuumSensVerticalEncoderCounter", "vacuumSensArmEncoderCounter")
        .forEach(signal -> signals.put(signal, Type.INTEGER));
    signals.put("machine_feedback", Type.FEEDBACK);
    return Map.copyOf(signals);
  }
}
