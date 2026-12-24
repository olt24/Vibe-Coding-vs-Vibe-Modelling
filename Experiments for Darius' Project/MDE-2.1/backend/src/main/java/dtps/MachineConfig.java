/* (c) https://github.com/MontiCore/monticore */

package dtps;

import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.io.InputStream;
import java.math.BigInteger;
import java.net.URL;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.TreeSet;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * The machine configuration (SRS ING-2, MAI-1): a base topic and, per machine type, its
 * invented factors and its instances as topic suffixes. It knows nothing about the domain
 * model. Every problem is an {@link IllegalArgumentException} that names it.
 *
 * @param instances all configured instances in file order
 */
@jsweet.lang.Erased
public record MachineConfig(String baseTopic, List<Instance> instances) {

  private static final String CLASSPATH_PREFIX = "classpath:";
  private static final String FILE_PREFIX = "file:";
  /** Segments 1 to 4 of a message topic identify the machine (ING-4). */
  private static final int TOPIC_SEGMENTS = 4;
  private static final Pattern TRAILING_NUMBER = Pattern.compile("\\d+$");

  /** One configured machine with the factors of its type. */
  @jsweet.lang.Erased
  public record Instance(String type, String mqttTopic, String displayName,
                         double co2PerEvent, double electricityKwhPerEvent) {

    /** The last segment of the topic. */
    public String machineId() {
      return machineIdOf(mqttTopic);
    }
  }

  public static String machineIdOf(String mqttTopic) {
    return mqttTopic.substring(mqttTopic.lastIndexOf('/') + 1);
  }

  /**
   * Reads the configuration from {@code classpath:<resource>}, {@code file:<url path>} or,
   * without a prefix, a file system path.
   */
  public static MachineConfig load(String location) {
    try (InputStream in = open(location)) {
      return parse(in);
    } catch (IOException e) {
      throw new IllegalArgumentException("Cannot read the machine configuration '" + location + "': " + e, e);
    } catch (IllegalArgumentException e) {
      throw new IllegalArgumentException(
          "Invalid machine configuration '" + location + "': " + e.getMessage(), e);
    }
  }

  private static InputStream open(String location) throws IOException {
    if (location.startsWith(CLASSPATH_PREFIX)) {
      String resource = location.substring(CLASSPATH_PREFIX.length());
      InputStream in = MachineConfig.class.getResourceAsStream(
          resource.startsWith("/") ? resource : "/" + resource);
      if (in == null) {
        throw new IOException("no such resource on the classpath");
      }
      return in;
    }
    if (location.startsWith(FILE_PREFIX)) {
      return new URL(location).openStream();
    }
    return Files.newInputStream(Path.of(location));
  }

  static MachineConfig parse(InputStream in) throws IOException {
    JsonNode root = new ObjectMapper()
        .enable(JsonParser.Feature.STRICT_DUPLICATE_DETECTION)
        .enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS)
        .readTree(in);
    requireObject(root, "the configuration", "baseTopic", "machineTypes");
    String baseTopic = text(root, "baseTopic", "the configuration");
    if (!baseTopic.endsWith("/")) {
      throw new IllegalArgumentException("baseTopic must end with '/'");
    }

    List<Instance> instances = new ArrayList<>();
    Set<String> machineIds = new HashSet<>();
    int number = 0;
    for (JsonNode entry : array(root, "machineTypes", "the configuration")) {
      String where = "machineTypes[" + number++ + "]";
      requireObject(entry, where, "type", "co2PerEvent", "electricityKwhPerEvent", "instances");
      String type = text(entry, "type", where);
      double co2 = factor(entry, "co2PerEvent", where);
      double electricity = factor(entry, "electricityKwhPerEvent", where);
      for (JsonNode suffix : array(entry, "instances", where)) {
        if (!suffix.isTextual()) {
          throw new IllegalArgumentException(where + ": every instance must be a text");
        }
        Instance instance = instance(type, baseTopic + suffix.asText(), co2, electricity);
        if (!machineIds.add(instance.machineId())) {
          throw new IllegalArgumentException("machine ID '" + instance.machineId() + "' is listed twice");
        }
        instances.add(instance);
      }
    }
    return new MachineConfig(baseTopic, List.copyOf(instances));
  }

  private static Instance instance(String type, String mqttTopic, double co2, double electricity) {
    String[] segments = mqttTopic.split("/", -1);
    boolean wildcard = mqttTopic.indexOf('+') >= 0 || mqttTopic.indexOf('#') >= 0;
    if (segments.length != TOPIC_SEGMENTS || wildcard || List.of(segments).contains("")) {
      throw new IllegalArgumentException("'" + mqttTopic + "' is not a topic of " + TOPIC_SEGMENTS
          + " non-empty segments without wildcards");
    }
    String machineId = machineIdOf(mqttTopic);
    Matcher trailing = TRAILING_NUMBER.matcher(machineId);
    if (!trailing.find()) {
      throw new IllegalArgumentException("machine ID '" + machineId + "' does not end in a number");
    }
    // BigInteger drops the leading zeros
    String displayName = type + " #" + new BigInteger(trailing.group());
    return new Instance(type, mqttTopic, displayName, co2, electricity);
  }

  private static void requireObject(JsonNode node, String where, String... keys) {
    if (node == null || !node.isObject()) {
      throw new IllegalArgumentException(where + " must be a JSON object");
    }
    Set<String> unknown = new TreeSet<>();
    node.fieldNames().forEachRemaining(unknown::add);
    unknown.removeAll(List.of(keys));
    if (!unknown.isEmpty()) {
      throw new IllegalArgumentException(where + " has unknown keys " + unknown);
    }
  }

  private static String text(JsonNode node, String key, String where) {
    JsonNode value = node.get(key);
    if (value == null || !value.isTextual() || value.asText().isBlank()) {
      throw new IllegalArgumentException(where + " needs a non-blank text '" + key + "'");
    }
    return value.asText();
  }

  private static double factor(JsonNode node, String key, String where) {
    JsonNode value = node.get(key);
    if (value == null || !value.isNumber() || !Double.isFinite(value.asDouble()) || value.asDouble() < 0) {
      throw new IllegalArgumentException(where + " needs a number of 0 or more as '" + key + "'");
    }
    return value.asDouble();
  }

  private static JsonNode array(JsonNode node, String key, String where) {
    JsonNode value = node.get(key);
    if (value == null || !value.isArray() || value.isEmpty()) {
      throw new IllegalArgumentException(where + " needs a non-empty list '" + key + "'");
    }
    return value;
  }
}
