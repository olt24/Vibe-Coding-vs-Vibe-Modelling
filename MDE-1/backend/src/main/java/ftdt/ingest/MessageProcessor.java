/* (c) https://github.com/MontiCore/monticore */

package ftdt.ingest;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.time.LocalDateTime;
import java.util.Optional;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Applies one MQTT message at a time to a {@link TwinState} (SRS ING-2 to ING-5, REL-1). Plain
 * Java without broker, database or framework types. {@link #process} never throws.
 */
@jsweet.lang.Erased
public final class MessageProcessor {

  private static final Logger LOG = Logger.getLogger(MessageProcessor.class.getName());
  private static final ObjectMapper MAPPER = new ObjectMapper();

  /** Topic segments, counted from 1: machine name is segment 4, signal name segment 7. */
  private static final int MACHINE_SEGMENT = 3;
  private static final int SIGNAL_SEGMENT = 6;
  private static final int MIN_SEGMENTS = 7;

  private enum Outcome {
    APPLIED,
    IGNORED,
    ERROR
  }

  private final TwinState state;
  /** Counters: written by the message thread, read by others, guarded by {@code lock}. */
  private final Object lock = new Object();
  private long processed;
  private long ignored;
  private long errors;

  public MessageProcessor(TwinState state) {
    this.state = state;
  }

  public TwinState getState() {
    return state;
  }

  /** Accepted messages. */
  public long getProcessed() {
    synchronized (lock) {
      return processed;
    }
  }

  /** Messages that were ignored: short topic, bad payload, unknown machine or signal. */
  public long getIgnored() {
    synchronized (lock) {
      return ignored;
    }
  }

  /** Messages with a wrong value type for their signal, and unexpected failures. */
  public long getErrors() {
    synchronized (lock) {
      return errors;
    }
  }

  public long getTotal() {
    synchronized (lock) {
      return processed + ignored + errors;
    }
  }

  /**
   * Applies one message in arrival order. Whatever the content, this method returns normally and
   * the next message is processed as usual.
   */
  public void process(String topic, String payload, LocalDateTime arrival) {
    Outcome outcome;
    try {
      outcome = handle(topic, payload, arrival);
    } catch (RuntimeException e) {
      LOG.log(Level.WARNING, "Unexpected failure while processing a message", e);
      outcome = Outcome.ERROR;
    }
    synchronized (lock) {
      switch (outcome) {
        case APPLIED:
          processed++;
          break;
        case IGNORED:
          ignored++;
          break;
        default:
          errors++;
          break;
      }
    }
  }

  private Outcome handle(String topic, String payload, LocalDateTime arrival) {
    if (topic == null || payload == null) {
      return Outcome.IGNORED;
    }
    String[] segments = topic.split("/", -1);
    if (segments.length < MIN_SEGMENTS) {
      return Outcome.IGNORED;
    }
    String machine = segments[MACHINE_SEGMENT];
    String signal = segments[SIGNAL_SEGMENT];

    Optional<MachineType> type = MachineCatalog.typeOf(machine);
    if (!type.isPresent() || !MachineCatalog.signalsOf(type.get()).contains(signal)) {
      return Outcome.IGNORED;
    }

    JsonNode value = valueOf(payload);
    if (value == null) {
      return Outcome.IGNORED;
    }

    Table31Rules.Kind kind = Table31Rules.kindOf(signal);
    if (!Table31Rules.matches(kind, value)) {
      LOG.log(Level.WARNING, "Wrong value type for {0}/{1}: expected {2}, got {3}",
          new Object[] {machine, signal, kind, value.getNodeType()});
      return Outcome.ERROR;
    }

    state.update(machine, arrival, record -> Table31Rules.apply(record, signal, value));
    return Outcome.APPLIED;
  }

  /** The scalar field value of a JSON object payload, or null if the payload is not usable. */
  private static JsonNode valueOf(String payload) {
    JsonNode root;
    try {
      root = MAPPER.readTree(payload);
    } catch (JsonProcessingException e) {
      LOG.log(Level.FINE, "Ignoring payload that is not valid JSON", e);
      return null;
    }
    if (root == null || !root.isObject()) {
      return null;
    }
    JsonNode value = root.get("value");
    if (value == null || !(value.isBoolean() || value.isNumber() || value.isTextual())) {
      return null;
    }
    return value;
  }
}
