package dtps.machines;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * The machine configuration file: a base topic and, per machine type, its invented factors and its
 * instances as topic suffixes below the base topic. Lists keep the order of the file.
 */
public record MachineConfig(String baseTopic, List<MachineType> types) {

  public record MachineType(String type, double co2PerEvent, double electricityKwhPerEvent, List<String> instances) {
  }

  private static final String CLASSPATH_PREFIX = "classpath:";
  private static final String FILE_PREFIX = "file:";
  private static final Pattern TRAILING_NUMBER = Pattern.compile("(\\d+)$");

  /**
   * @param location {@code classpath:name}, {@code file:path} or a plain file system path
   * @throws IllegalStateException if the file cannot be read or is invalid
   */
  public static MachineConfig load(String location) {
    try (InputStream stream = open(location)) {
      return read(stream);
    } catch (IOException | IllegalArgumentException e) {
      throw new IllegalStateException("Invalid machine configuration '" + location + "': " + e.getMessage(), e);
    }
  }

  static MachineConfig read(InputStream stream) throws IOException {
    JsonNode root = new ObjectMapper().readTree(stream);
    require(root != null && root.isObject(), "the file must hold a JSON object");
    String baseTopic = text(root, "baseTopic");
    Set<String> seen = new HashSet<>();
    List<MachineType> types = new ArrayList<>();
    for (JsonNode entry : array(root, "machineTypes")) {
      String type = text(entry, "type");
      List<String> instances = new ArrayList<>();
      for (JsonNode instance : array(entry, "instances")) {
        require(instance.isTextual(), "an instance of " + type + " is not a string");
        String suffix = instance.asText();
        require(TRAILING_NUMBER.matcher(suffix).find(), "instance '" + suffix + "' does not end in a number");
        require(seen.add(suffix), "instance '" + suffix + "' is listed twice");
        instances.add(suffix);
      }
      types.add(new MachineType(type, factor(entry, "co2PerEvent"), factor(entry, "electricityKwhPerEvent"),
          List.copyOf(instances)));
    }
    return new MachineConfig(baseTopic, List.copyOf(types));
  }

  /** Type, then # and the number that ends the machine ID, without leading zeros. */
  public static String displayName(String type, String machineId) {
    Matcher number = TRAILING_NUMBER.matcher(machineId);
    require(number.find(), "machine ID '" + machineId + "' does not end in a number");
    return type + " #" + new java.math.BigInteger(number.group(1));
  }

  private static InputStream open(String location) throws IOException {
    if (location.startsWith(CLASSPATH_PREFIX)) {
      String name = location.substring(CLASSPATH_PREFIX.length());
      String absolute = name.startsWith("/") ? name : "/" + name;
      InputStream stream = MachineConfig.class.getResourceAsStream(absolute);
      if (stream == null) {
        throw new IOException("no such classpath resource");
      }
      return stream;
    }
    String path = location.startsWith(FILE_PREFIX) ? location.substring(FILE_PREFIX.length()) : location;
    return Files.newInputStream(Path.of(path));
  }

  private static String text(JsonNode node, String field) {
    JsonNode value = node.get(field);
    require(value != null && value.isTextual() && !value.asText().isBlank(), "'" + field + "' must be a non-empty string");
    return value.asText();
  }

  private static JsonNode array(JsonNode node, String field) {
    JsonNode value = node.get(field);
    require(value != null && value.isArray() && !value.isEmpty(), "'" + field + "' must be a non-empty array");
    return value;
  }

  private static double factor(JsonNode node, String field) {
    JsonNode value = node.get(field);
    require(value != null && value.isNumber() && value.asDouble() >= 0, "'" + field + "' must be a number of at least 0");
    return value.asDouble();
  }

  private static void require(boolean condition, String message) {
    if (!condition) {
      throw new IllegalArgumentException(message);
    }
  }
}
