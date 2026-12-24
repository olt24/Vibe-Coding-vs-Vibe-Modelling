package dtps.replay;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

/**
 * Parses a recording: one message per line, no header, six comma-separated fields (topic,
 * payload, QoS, retain flag, receive time in Unix seconds, seconds since the previous message).
 * A field may be quoted; a quoted field writes a quote as two quotes.
 */
final class RecordingParser {

  private static final int FIELDS = 6;

  private RecordingParser() {
  }

  /** Reads the file as UTF-8 and fails on undecodable bytes instead of replacing them. */
  static Recording parse(Path file) throws IOException {
    return parse(Files.readString(file, StandardCharsets.UTF_8));
  }

  static Recording parse(String content) {
    List<RecordedMessage> messages = new ArrayList<>();
    long repeatDelayNanos = 0;
    BigDecimal firstTime = null;
    long previousOffset = 0;

    String[] lines = content.split("\n", -1);
    // the final newline leaves one empty element behind
    int count = lines[lines.length - 1].isEmpty() ? lines.length - 1 : lines.length;
    for (int i = 0; i < count; i++) {
      int number = i + 1;
      String line = lines[i];
      // a checkout may have turned the line ends into CRLF
      if (line.endsWith("\r")) {
        line = line.substring(0, line.length() - 1);
      }
      List<String> fields = split(line, number);
      if (fields.size() != FIELDS) {
        throw invalid(number, "expected " + FIELDS + " fields but found " + fields.size());
      }

      String topic = fields.get(0);
      if (topic.isEmpty() || topic.indexOf('+') >= 0 || topic.indexOf('#') >= 0) {
        throw invalid(number, "invalid topic '" + topic + "'");
      }
      int qos = qos(fields.get(2), number);
      boolean retain = retain(fields.get(3), number);
      BigDecimal time = decimal(fields.get(4), "receive time", number);
      BigDecimal sincePrevious = decimal(fields.get(5), "seconds since the previous message", number);

      if (firstTime == null) {
        firstTime = time;
        if (sincePrevious.signum() < 0) {
          throw invalid(number, "negative seconds since the previous message");
        }
        repeatDelayNanos = nanos(sincePrevious);
      }
      long offset = nanos(time.subtract(firstTime));
      if (offset < previousOffset) {
        throw invalid(number, "receive time is before that of the previous line");
      }
      previousOffset = offset;

      messages.add(new RecordedMessage(
          topic, fields.get(1).getBytes(StandardCharsets.UTF_8), qos, retain, offset));
    }
    if (messages.isEmpty()) {
      throw new IllegalArgumentException("the recording holds no message");
    }
    return new Recording(List.copyOf(messages), repeatDelayNanos);
  }

  private static List<String> split(String line, int number) {
    List<String> fields = new ArrayList<>(FIELDS);
    int i = 0;
    while (true) {
      StringBuilder field = new StringBuilder();
      if (i < line.length() && line.charAt(i) == '"') {
        i++;
        while (true) {
          if (i >= line.length()) {
            throw invalid(number, "unterminated quoted field");
          }
          char c = line.charAt(i++);
          if (c != '"') {
            field.append(c);
          } else if (i < line.length() && line.charAt(i) == '"') {
            field.append('"');
            i++;
          } else {
            break;
          }
        }
        if (i < line.length() && line.charAt(i) != ',') {
          throw invalid(number, "text after a closing quote");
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

  private static int qos(String value, int number) {
    return switch (value) {
      case "0" -> 0;
      case "1" -> 1;
      case "2" -> 2;
      default -> throw invalid(number, "QoS must be 0, 1 or 2 but is '" + value + "'");
    };
  }

  private static boolean retain(String value, int number) {
    return switch (value) {
      case "True" -> true;
      case "False" -> false;
      default -> throw invalid(number, "retain flag must be True or False but is '" + value + "'");
    };
  }

  private static BigDecimal decimal(String value, String name, int number) {
    try {
      return new BigDecimal(value);
    } catch (NumberFormatException e) {
      throw invalid(number, name + " is not a number: '" + value + "'");
    }
  }

  private static long nanos(BigDecimal seconds) {
    return seconds.movePointRight(9).longValue();
  }

  private static IllegalArgumentException invalid(int number, String problem) {
    return new IllegalArgumentException("line " + number + ": " + problem);
  }
}
