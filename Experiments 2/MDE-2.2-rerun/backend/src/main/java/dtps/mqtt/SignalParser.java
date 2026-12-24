/* (c) https://github.com/MontiCore/monticore */

package dtps.mqtt;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.nio.ByteBuffer;
import java.nio.charset.CharacterCodingException;
import java.nio.charset.StandardCharsets;
import java.util.HashSet;
import java.util.Optional;
import java.util.Set;
import java.util.logging.Logger;

/**
 * Decides whether a message is a signal of a registered machine and reads its value
 * (SRS ING-4, ING-5). Never throws for any topic or payload.
 */
@jsweet.lang.Erased
public final class SignalParser {

  /** Larger payloads are dropped. */
  public static final int MAX_PAYLOAD_BYTES = 100 * 1024;

  private static final Logger LOG = Logger.getLogger(SignalParser.class.getName());

  private static final String EXECUTING = "isExecuting";
  private static final String FEEDBACK = "machine_feedback";

  /** Signals of SRS Table 3.1 that carry a boolean, apart from {@code isExecuting}. */
  private static final Set<String> FLAG_SIGNALS = Set.of(
      "sortingLineActMotorConveyor", "sortingLineActCompressorOn", "sortingLineActRedEjector",
      "vacuumActVerticalUp", "vacuumActVerticalDown", "vacuumActRotRight", "vacuumActRotLeft",
      "vacuumActArmOut", "vacuumActArmIn", "vacuumActCompressorOn", "vacuumActValve",
      "conveyorActForward", "conveyorActBackward",
      "multiProcessingActOvenInward", "multiProcessingSensOven", "multiProcessingOvenLight",
      "multiProcessingActGripperToOven", "multiProcessingSensTurntablePosVacuum",
      "multiProcessingActRotClockwise", "multiProcessingSensTurntablePosSaw", "multiProcessingActSaw",
      "multiProcessingActConveyorForward", "multiProcessingCompressor",
      "highbayActDown", "highbayActUp", "highbayActCantileverForward", "highbayActCantileverBackward");

  /** Signals of SRS Table 3.1 that carry an integer. */
  private static final Set<String> COUNT_SIGNALS = Set.of(
      "vacuumSensRotEncoderCounter", "vacuumSensVerticalEncoderCounter", "vacuumSensArmEncoderCounter");

  private final ObjectMapper json = new ObjectMapper().enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS);
  private final Set<String> machineTopics;

  /** @param machineTopics the {@code mqttTopic} of every registered machine */
  public SignalParser(Set<String> machineTopics) {
    this.machineTopics = new HashSet<>(machineTopics);
  }

  public Optional<SignalEvent> parse(String topic, byte[] payload, long arrivalNanos) {
    String[] segments = topic.split("/", -1);
    if (segments.length < 5 || segments[2].equals("events")
        || !(segments[4].equals("events") || segments[4].equals("measurements"))) {
      LOG.fine(() -> "Ignored topic " + topic);
      return Optional.empty();
    }
    String machine = String.join("/", segments[0], segments[1], segments[2], segments[3]);
    if (!machineTopics.contains(machine)) {
      LOG.fine(() -> "Ignored unregistered machine " + machine);
      return Optional.empty();
    }
    if (payload.length > MAX_PAYLOAD_BYTES) {
      LOG.warning("Dropped payload of " + payload.length + " bytes on " + topic);
      return Optional.empty();
    }
    String signal = segments[segments.length - 1];
    SignalValue value = read(signal, payload);
    if (value == null) {
      LOG.warning("Invalid payload on " + topic);
      if (!signal.equals(EXECUTING)) {
        return Optional.empty();
      }
      value = new SignalValue.Unreadable();
    }
    return Optional.of(new SignalEvent(machine, signal, value, arrivalNanos));
  }

  /** The payload's value in the type the signal needs, or null if the payload is invalid for it. */
  private SignalValue read(String signal, byte[] payload) {
    JsonNode value = object(decode(payload)).map(node -> node.get("value")).orElse(null);
    if (value == null) {
      return null;
    }
    if (signal.equals(FEEDBACK)) {
      return value.isTextual() ? feedback(value.asText()) : null;
    }
    boolean flagExpected = signal.equals(EXECUTING) || FLAG_SIGNALS.contains(signal);
    boolean countExpected = COUNT_SIGNALS.contains(signal);
    if (value.isBoolean() && !countExpected) {
      return new SignalValue.Flag(value.booleanValue());
    }
    if (value.isIntegralNumber() && value.canConvertToLong() && !flagExpected) {
      return new SignalValue.Count(value.longValue());
    }
    if (value.isTextual() && !flagExpected && !countExpected) {
      return new SignalValue.Text(value.asText());
    }
    return null;
  }

  private SignalValue feedback(String content) {
    JsonNode feedback = object(content).orElse(null);
    if (feedback == null || !feedback.hasNonNull("jsonType") || !feedback.hasNonNull("info")
        || !feedback.path("status").isTextual()) {
      return null;
    }
    return new SignalValue.Feedback(feedback.get("jsonType").asText(), feedback.get("status").asText(),
        feedback.get("info").asText());
  }

  private Optional<JsonNode> object(String content) {
    if (content == null) {
      return Optional.empty();
    }
    try {
      JsonNode node = json.readTree(content);
      return node != null && node.isObject() ? Optional.of(node) : Optional.empty();
    } catch (Exception e) {
      return Optional.empty();
    }
  }

  private static String decode(byte[] payload) {
    try {
      // a new decoder reports malformed input instead of replacing it
      return StandardCharsets.UTF_8.newDecoder().decode(ByteBuffer.wrap(payload)).toString();
    } catch (CharacterCodingException e) {
      return null;
    }
  }
}
