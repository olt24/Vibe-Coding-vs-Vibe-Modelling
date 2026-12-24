package dtps.replay;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.Reader;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

/**
 * Reads the recording: no header, one message per line, six comma-separated fields (topic, payload,
 * QoS, retain flag, receive time in Unix seconds, seconds since the previous message). A field may be
 * quoted; a quote inside a quoted field is doubled. Payloads are passed on without being interpreted.
 */
public final class RecordingReader {

  private static final int FIELD_COUNT = 6;

  private RecordingReader() {
  }

  public static Recording read(Path file) throws IOException {
    try (BufferedReader reader = Files.newBufferedReader(file, StandardCharsets.UTF_8)) {
      return read(reader);
    }
  }

  public static Recording read(Reader source) throws IOException {
    BufferedReader reader = new BufferedReader(source);
    List<RecordedMessage> messages = new ArrayList<>();
    BigDecimal firstReceiveTime = null;
    long loopGapNanos = 0;
    int lineNumber = 0;
    for (String line = reader.readLine(); line != null; line = reader.readLine()) {
      lineNumber++;
      try {
        List<String> fields = split(line);
        if (fields.size() != FIELD_COUNT) {
          throw new IllegalArgumentException("expected " + FIELD_COUNT + " fields, found " + fields.size());
        }
        BigDecimal receiveTime = new BigDecimal(fields.get(4));
        if (firstReceiveTime == null) {
          firstReceiveTime = receiveTime;
          loopGapNanos = toNanos(new BigDecimal(fields.get(5)));
        }
        messages.add(new RecordedMessage(
            fields.get(0),
            fields.get(1).getBytes(StandardCharsets.UTF_8),
            parseQos(fields.get(2)),
            parseRetain(fields.get(3)),
            toNanos(receiveTime.subtract(firstReceiveTime))));
      } catch (IllegalArgumentException e) {
        throw new IOException("Recording line " + lineNumber + ": " + e.getMessage(), e);
      }
    }
    if (messages.isEmpty()) {
      throw new IOException("The recording holds no messages");
    }
    return new Recording(List.copyOf(messages), loopGapNanos);
  }

  private static List<String> split(String line) {
    List<String> fields = new ArrayList<>(FIELD_COUNT);
    StringBuilder field = new StringBuilder();
    boolean quoted = false;
    for (int i = 0; i < line.length(); i++) {
      char c = line.charAt(i);
      if (quoted) {
        if (c != '"') {
          field.append(c);
        } else if (i + 1 < line.length() && line.charAt(i + 1) == '"') {
          field.append('"');
          i++;
        } else {
          quoted = false;
        }
      } else if (c == '"' && field.length() == 0) {
        quoted = true;
      } else if (c == ',') {
        fields.add(field.toString());
        field.setLength(0);
      } else {
        field.append(c);
      }
    }
    if (quoted) {
      throw new IllegalArgumentException("unterminated quoted field");
    }
    fields.add(field.toString());
    return fields;
  }

  private static int parseQos(String text) {
    return switch (text) {
      case "0" -> 0;
      case "1" -> 1;
      case "2" -> 2;
      default -> throw new IllegalArgumentException("invalid QoS '" + text + "'");
    };
  }

  private static boolean parseRetain(String text) {
    return switch (text) {
      case "True" -> true;
      case "False" -> false;
      default -> throw new IllegalArgumentException("invalid retain flag '" + text + "'");
    };
  }

  private static long toNanos(BigDecimal seconds) {
    return seconds.movePointRight(9).longValue();
  }
}
