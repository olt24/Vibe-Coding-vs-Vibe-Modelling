/* (c) https://github.com/MontiCore/monticore */

package dtps.machines;

import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.io.InputStream;
import java.math.BigInteger;
import java.net.URI;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * The machine configuration file: a base topic and an ordered list of machine types, each with its
 * invented factors and its instances as topic suffixes below the base topic.
 *
 * @param instances all configured instances in file order
 */
@jsweet.lang.Erased
public record MachineConfiguration(List<Instance> instances) {

  /** One configured machine. */
  public record Instance(String type, String machineId, String displayName, String mqttTopic,
                         double co2PerEvent, double electricityKwhPerEvent) {
  }

  private static final String CLASSPATH_PREFIX = "classpath:";
  private static final Pattern TRAILING_NUMBER = Pattern.compile("(\\d+)$");

  /**
   * Reads the configuration at {@code location}: {@code classpath:name}, {@code file:...} or a path.
   *
   * @throws IllegalArgumentException if the file is missing or unusable
   */
  public static MachineConfiguration load(String location) {
    try (InputStream in = open(location)) {
      return read(in);
    } catch (IOException | IllegalArgumentException e) {
      throw new IllegalArgumentException("Machine configuration " + location + ": " + e, e);
    }
  }

  @jsweet.lang.Erased
  private static InputStream open(String location) throws IOException {
    if (location.startsWith(CLASSPATH_PREFIX)) {
      String name = location.substring(CLASSPATH_PREFIX.length());
      if (name.startsWith("/")) {
        name = name.substring(1);
      }
      InputStream in = MachineConfiguration.class.getClassLoader().getResourceAsStream(name);
      if (in == null) {
        throw new IOException("no such resource");
      }
      return in;
    }
    if (location.startsWith("file:///")) {
      return Files.newInputStream(Path.of(URI.create(location)));
    }
    String path = location.startsWith("file:") ? location.substring("file:".length()) : location;
    if (path.matches("/[A-Za-z]:.*")) {
      path = path.substring(1); // file:/C:/... names a Windows drive
    }
    return Files.newInputStream(Path.of(path));
  }

  static MachineConfiguration read(InputStream in) throws IOException {
    JsonNode root = new ObjectMapper()
        .enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS)
        .enable(JsonParser.Feature.STRICT_DUPLICATE_DETECTION)
        .readTree(in);
    String baseTopic = text(root.path("baseTopic"), "baseTopic");
    List<Instance> instances = new ArrayList<>();
    Set<String> machineIds = new HashSet<>();
    for (JsonNode machineType : nonEmptyArray(root.path("machineTypes"), "machineTypes")) {
      String type = text(machineType.path("type"), "type");
      double co2 = number(machineType.path("co2PerEvent"), "co2PerEvent of " + type);
      double electricity = number(machineType.path("electricityKwhPerEvent"), "electricityKwhPerEvent of " + type);
      for (JsonNode instance : nonEmptyArray(machineType.path("instances"), "instances of " + type)) {
        String suffix = text(instance, "instance of " + type);
        String machineId = suffix.substring(suffix.lastIndexOf('/') + 1);
        if (!machineIds.add(machineId)) {
          throw new IllegalArgumentException("machine ID " + machineId + " is repeated");
        }
        instances.add(new Instance(type, machineId, displayName(type, machineId), baseTopic + suffix,
            co2, electricity));
      }
    }
    return new MachineConfiguration(List.copyOf(instances));
  }

  /** Type, " #" and the number ending the machine ID without leading zeros. */
  static String displayName(String type, String machineId) {
    Matcher number = TRAILING_NUMBER.matcher(machineId);
    if (!number.find()) {
      throw new IllegalArgumentException("machine ID '" + machineId + "' does not end in a number");
    }
    return type + " #" + new BigInteger(number.group(1));
  }

  private static String text(JsonNode node, String name) {
    if (!node.isTextual() || node.asText().isBlank()) {
      throw new IllegalArgumentException(name + " must be a non-empty string");
    }
    return node.asText();
  }

  private static double number(JsonNode node, String name) {
    if (!node.isNumber()) {
      throw new IllegalArgumentException(name + " must be a number");
    }
    return node.asDouble();
  }

  private static JsonNode nonEmptyArray(JsonNode node, String name) {
    if (!node.isArray() || node.isEmpty()) {
      throw new IllegalArgumentException(name + " must be a non-empty list");
    }
    return node;
  }
}
