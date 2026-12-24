package dtps.replay;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

/**
 * Reads a recording: no header, one message per line with six comma-separated fields
 * (topic, payload, QoS, retain flag, receive time, seconds since the previous message).
 */
public final class Recording {

  private static final int FIELDS = 6;

  private Recording() {
  }

  public static List<Message> read(Path file) throws IOException {
    List<String> lines = Files.readAllLines(file, StandardCharsets.UTF_8);
    if (lines.isEmpty()) {
      throw new IllegalArgumentException(file + " is empty");
    }
    List<Message> messages = new ArrayList<>(lines.size());
    for (int i = 0; i < lines.size(); i++) {
      try {
        messages.add(parseLine(lines.get(i)));
      } catch (IllegalArgumentException e) {
        throw new IllegalArgumentException(file + " line " + (i + 1) + ": " + e.getMessage(), e);
      }
    }
    return messages;
  }

  static Message parseLine(String line) {
    List<String> fields = split(line);
    if (fields.size() != FIELDS) {
      throw new IllegalArgumentException("expected " + FIELDS + " fields but found " + fields.size());
    }
    if (fields.get(0).isEmpty()) {
      throw new IllegalArgumentException("empty topic");
    }
    return new Message(
        fields.get(0),
        fields.get(1).getBytes(StandardCharsets.UTF_8),
        parseQos(fields.get(2)),
        parseRetain(fields.get(3)),
        Double.parseDouble(fields.get(4)),
        Double.parseDouble(fields.get(5)));
  }

  /** Splits a CSV line; a quoted field may contain commas and doubled quotes. */
  static List<String> split(String line) {
    List<String> fields = new ArrayList<>(FIELDS);
    int i = 0;
    while (true) {
      StringBuilder field = new StringBuilder();
      if (i < line.length() && line.charAt(i) == '"') {
        i++;
        boolean closed = false;
        while (i < line.length() && !closed) {
          char c = line.charAt(i++);
          if (c != '"') {
            field.append(c);
          } else if (i < line.length() && line.charAt(i) == '"') {
            field.append('"');
            i++;
          } else {
            closed = true;
          }
        }
        if (!closed || (i < line.length() && line.charAt(i) != ',')) {
          throw new IllegalArgumentException("malformed quoted field");
        }
      } else {
        while (i < line.length() && line.charAt(i) != ',') {
          field.append(line.charAt(i++));
        }
      }
      fields.add(field.toString());
      if (i >= line.length()) {
        return fields;
      }
      i++; // skip the comma
    }
  }

  private static int parseQos(String value) {
    return switch (value) {
      case "0" -> 0;
      case "1" -> 1;
      case "2" -> 2;
      default -> throw new IllegalArgumentException("invalid QoS '" + value + "'");
    };
  }

  private static boolean parseRetain(String value) {
    return switch (value) {
      case "True" -> true;
      case "False" -> false;
      default -> throw new IllegalArgumentException("invalid retain flag '" + value + "'");
    };
  }
}
