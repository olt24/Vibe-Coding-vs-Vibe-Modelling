package dtps.ingest;

import java.util.Arrays;
import java.util.Optional;

/** The topic rules of ING-4 (SRS). */
public final class TopicParser {

  /**
   * @param machineTopic segments 1 to 4, which identify the machine
   * @param signal       the last segment
   */
  public record MachineSignal(String machineTopic, String signal) {
  }

  private static final String EVENTS = "events";
  private static final String MEASUREMENTS = "measurements";
  private static final int MIN_SEGMENTS = 5;

  private TopicParser() {
  }

  /** Empty for topics that DTPS ignores. */
  public static Optional<MachineSignal> parse(String topic) {
    String[] segments = topic.split("/", -1);
    if (segments.length < MIN_SEGMENTS
        || segments[2].equals(EVENTS)  // island-level events
        || !(segments[4].equals(EVENTS) || segments[4].equals(MEASUREMENTS))) {
      return Optional.empty();
    }
    return Optional.of(new MachineSignal(
        String.join("/", Arrays.copyOf(segments, 4)), segments[segments.length - 1]));
  }
}
