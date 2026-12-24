package ftdt.replay;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

/**
 * Reads a recording: one message per line with six comma-separated fields and no header. A field in
 * double quotes may contain commas, and two double quotes inside it stand for one.
 */
public final class RecordingReader {

  private static final int FIELDS = 6;

  private RecordingReader() {
  }

  /**
   * Reads the whole recording.
   *
   * @throws IOException if the file cannot be read
   * @throws IllegalArgumentException if it is empty or a line is malformed
   */
  public static List<RecordedMessage> read(Path file) throws IOException {
    List<String> lines = Files.readAllLines(file, StandardCharsets.UTF_8);
    if (lines.isEmpty()) {
      throw new IllegalArgumentException("The recording " + file + " is empty");
    }
    List<RecordedMessage> messages = new ArrayList<>(lines.size());
    for (int i = 0; i < lines.size(); i++) {
      try {
        messages.add(parse(lines.get(i)));
      } catch (IllegalArgumentException e) {
        throw new IllegalArgumentException("Line " + (i + 1) + " of " + file + ": " + e.getMessage(), e);
      }
    }
    return messages;
  }

  /** Parses one line of a recording. */
  static RecordedMessage parse(String line) {
    List<String> fields = split(line);
    if (fields.size() != FIELDS) {
      throw new IllegalArgumentException("expected " + FIELDS + " fields but found " + fields.size());
    }
    if (fields.get(0).isEmpty()) {
      throw new IllegalArgumentException("empty topic");
    }
    int qos = Integer.parseInt(fields.get(2));
    if (qos < 0 || qos > 2) {
      throw new IllegalArgumentException("invalid QoS " + qos);
    }
    double gap = Double.parseDouble(fields.get(5));
    if (!Double.isFinite(gap) || gap < 0) {
      throw new IllegalArgumentException("invalid gap " + fields.get(5));
    }
    return new RecordedMessage(fields.get(0), fields.get(1), qos, parseFlag(fields.get(3)),
        Double.parseDouble(fields.get(4)), gap);
  }

  private static boolean parseFlag(String text) {
    if (text.equalsIgnoreCase("true")) {
      return true;
    }
    if (text.equalsIgnoreCase("false")) {
      return false;
    }
    throw new IllegalArgumentException("invalid retain flag " + text);
  }

  private static List<String> split(String line) {
    List<String> fields = new ArrayList<>(FIELDS);
    StringBuilder field = new StringBuilder();
    int i = 0;
    while (true) {
      field.setLength(0);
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
      i++; // the comma
    }
  }
}
