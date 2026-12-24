/* (c) https://github.com/MontiCore/monticore */

package ftdt.replay;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

/**
 * Reads the recording M-1: lines of six comma-separated fields without a header (topic, payload,
 * QoS, retain flag, receive time, seconds since the previous message). The payload is a quoted
 * field in which a double quote is written as two double quotes. Blank lines are skipped.
 */
@jsweet.lang.Erased
public final class RecordingReader {

  private static final int FIELDS = 6;
  private static final double NANOS_PER_SECOND = 1_000_000_000d;

  private RecordingReader() {
  }

  /** Reads all messages of a file; any problem is reported with the file name (and line). */
  public static List<RecordedMessage> read(Path file) throws RecordingException {
    List<String> lines;
    try {
      lines = Files.readAllLines(file, StandardCharsets.UTF_8);
    } catch (IOException e) {
      throw new RecordingException("Cannot read recording " + file + ": " + e.getMessage(), e);
    }
    return parse(lines, file.toString());
  }

  /** Parses the lines of a recording; {@code source} names it in error messages. */
  public static List<RecordedMessage> parse(List<String> lines, String source)
      throws RecordingException {
    List<RecordedMessage> messages = new ArrayList<>(lines.size());
    for (int i = 0; i < lines.size(); i++) {
      String line = lines.get(i);
      if (line.trim().isEmpty()) {
        continue;
      }
      messages.add(parseLine(line, source, i + 1));
    }
    return messages;
  }

  private static RecordedMessage parseLine(String line, String source, int number)
      throws RecordingException {
    List<String> fields = splitFields(line);
    if (fields.size() != FIELDS) {
      throw error(source, number, "expected " + FIELDS + " fields but found " + fields.size());
    }
    String topic = fields.get(0);
    if (topic.isEmpty()) {
      throw error(source, number, "empty topic");
    }
    String retain = fields.get(3).trim();
    boolean retained;
    if ("True".equalsIgnoreCase(retain)) {
      retained = true;
    } else if ("False".equalsIgnoreCase(retain)) {
      retained = false;
    } else {
      throw error(source, number, "unreadable retain flag '" + retain + "'");
    }
    double seconds;
    try {
      seconds = Double.parseDouble(fields.get(5).trim());
    } catch (NumberFormatException e) {
      throw error(source, number, "unreadable gap '" + fields.get(5) + "'");
    }
    if (Double.isNaN(seconds) || Double.isInfinite(seconds) || seconds < 0) {
      throw error(source, number, "invalid gap '" + fields.get(5) + "'");
    }
    return new RecordedMessage(topic, fields.get(1), retained,
        Math.round(seconds * NANOS_PER_SECOND));
  }

  /** Splits a line at commas outside of quotes and resolves doubled quotes. */
  static List<String> splitFields(String line) {
    List<String> fields = new ArrayList<>();
    StringBuilder current = new StringBuilder();
    boolean quoted = false;
    for (int i = 0; i < line.length(); i++) {
      char c = line.charAt(i);
      if (quoted) {
        if (c == '"' && i + 1 < line.length() && line.charAt(i + 1) == '"') {
          current.append('"');
          i++;
        } else if (c == '"') {
          quoted = false;
        } else {
          current.append(c);
        }
      } else if (c == '"') {
        quoted = true;
      } else if (c == ',') {
        fields.add(current.toString());
        current.setLength(0);
      } else {
        current.append(c);
      }
    }
    fields.add(current.toString());
    return fields;
  }

  private static RecordingException error(String source, int line, String problem) {
    return new RecordingException(source + ", line " + line + ": " + problem);
  }
}
