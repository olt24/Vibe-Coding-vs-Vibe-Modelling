package ftdt.replay;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

/**
 * Reader of the recording M-1: one message per line, six comma-separated fields without a
 * header (topic, payload, QoS, retain flag, receive time, seconds since the previous message).
 * The payload is a quoted JSON text whose quotes are doubled.
 */
@jsweet.lang.Erased
public final class ReplayFile {

  /** Number of fields per line. */
  public static final int FIELDS = 6;

  private ReplayFile() {
  }

  /** Reads and parses a recording file. */
  public static List<ReplayMessage> read(Path file) throws IOException {
    return parse(Files.readAllLines(file, StandardCharsets.UTF_8));
  }

  /**
   * Parses recording lines; blank lines are skipped.
   *
   * @throws IllegalArgumentException with the line number if a line is malformed
   */
  public static List<ReplayMessage> parse(List<String> lines) {
    List<ReplayMessage> out = new ArrayList<>();
    int number = 0;
    for (String line : lines) {
      number++;
      if (line.trim().isEmpty()) {
        continue;
      }
      List<String> f = splitLine(line);
      if (f.size() != FIELDS) {
        throw new IllegalArgumentException(
            "Line " + number + ": expected " + FIELDS + " fields but found " + f.size());
      }
      try {
        boolean retain = Boolean.parseBoolean(f.get(3).trim());
        double delay = Double.parseDouble(f.get(5).trim());
        if (delay < 0 || Double.isNaN(delay)) {
          throw new IllegalArgumentException("negative delay");
        }
        out.add(new ReplayMessage(f.get(0), f.get(1), retain, delay));
      } catch (NumberFormatException e) {
        throw new IllegalArgumentException("Line " + number + ": delay is not a number", e);
      }
    }
    return out;
  }

  /** Splits one CSV line; a quoted field may contain commas and doubled quotes. */
  static List<String> splitLine(String line) {
    List<String> out = new ArrayList<>();
    StringBuilder cur = new StringBuilder();
    boolean quoted = false;
    for (int i = 0; i < line.length(); i++) {
      char c = line.charAt(i);
      if (quoted) {
        if (c == '"') {
          if (i + 1 < line.length() && line.charAt(i + 1) == '"') {
            cur.append('"');
            i++;
          } else {
            quoted = false;
          }
        } else {
          cur.append(c);
        }
      } else if (c == '"') {
        quoted = true;
      } else if (c == ',') {
        out.add(cur.toString());
        cur.setLength(0);
      } else {
        cur.append(c);
      }
    }
    out.add(cur.toString());
    return out;
  }
}
