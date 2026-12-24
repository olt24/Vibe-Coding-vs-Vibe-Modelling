/* (c) https://github.com/MontiCore/monticore */

package dtps;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.stream.Stream;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MachineConfigTest {

  private static final String SMALL = """
      {"baseTopic": "PLC/Island 1/", "machineTypes": [
        {"type": "HighBay", "co2PerEvent": 3.5, "electricityKwhPerEvent": 0, "instances": ["HighBay/HighBay07"]}
      ]}
      """;

  private static MachineConfig parse(String json) throws IOException {
    return MachineConfig.parse(new ByteArrayInputStream(json.getBytes(StandardCharsets.UTF_8)));
  }

  private static MachineConfig.Instance instance(String type, String suffix, String displayName,
                                                 double co2, double electricity) {
    return new MachineConfig.Instance(type, "PLC/Island 1/" + suffix, displayName, co2, electricity);
  }

  @Test
  void theDeliveredFileHoldsTable32InItsOrder() {
    MachineConfig config = MachineConfig.load("classpath:machines.json");

    assertEquals("PLC/Island 1/", config.baseTopic());
    assertEquals(List.of(
        instance("ConveyorBelt", "ConveyorBelt/ConveyorBelt01", "ConveyorBelt #1", 0.8, 0.001),
        instance("HighBay", "HighBay/HighBay01", "HighBay #1", 1.4, 0.006),
        instance("MultiProcessingwithOven", "MultiProcessing/MultiProcessing01",
            "MultiProcessingwithOven #1", 2.2, 0.015),
        instance("SortingLine", "SortingLine/SortingLine01", "SortingLine #1", 1.0, 0.0015),
        instance("VacuumGripper", "VacuumGripper/VacuumGripper01", "VacuumGripper #1", 1.2, 0.0012),
        instance("VacuumGripper", "VacuumGripper/VacuumGripper02", "VacuumGripper #2", 1.2, 0.0012)),
        config.instances());
    assertEquals("MultiProcessing01", config.instances().get(2).machineId());
  }

  @Test
  void theDisplayNumberHasNoLeadingZerosButKeepsOtherZeros() throws IOException {
    assertEquals("HighBay #7", parse(SMALL).instances().get(0).displayName());
    assertEquals("HighBay #100",
        parse(SMALL.replace("HighBay07", "HighBay0100")).instances().get(0).displayName());
    assertEquals("HighBay #0", parse(SMALL.replace("HighBay07", "HighBay00")).instances().get(0).displayName());
  }

  static Stream<Arguments> invalidConfigurations() {
    return Stream.of(
        Arguments.of("[]", "must be a JSON object"),
        Arguments.of("", "must be a JSON object"),
        Arguments.of(SMALL.replace("\"baseTopic\": \"PLC/Island 1/\",", ""), "'baseTopic'"),
        Arguments.of(SMALL.replace("PLC/Island 1/", "PLC/Island 1"), "end with '/'"),
        Arguments.of("{\"baseTopic\": \"a/\", \"machineTypes\": []}", "'machineTypes'"),
        Arguments.of(SMALL.replace("\"type\": \"HighBay\",", ""), "'type'"),
        Arguments.of(SMALL.replace("\"co2PerEvent\": 3.5,", ""), "'co2PerEvent'"),
        Arguments.of(SMALL.replace("3.5", "\"3.5\""), "'co2PerEvent'"),
        Arguments.of(SMALL.replace("3.5", "-1"), "'co2PerEvent'"),
        Arguments.of(SMALL.replace("3.5", "1e999"), "'co2PerEvent'"),
        Arguments.of(SMALL.replace("Kwh\": 0,", "Kwh\": 0,").replace("\"electricityKwhPerEvent\": 0,", ""),
            "'electricityKwhPerEvent'"),
        Arguments.of(SMALL.replace("co2PerEvent", "co2PerEvnt"), "unknown keys [co2PerEvnt]"),
        Arguments.of(SMALL.replace("[\"HighBay/HighBay07\"]", "[]"), "'instances'"),
        Arguments.of(SMALL.replace("\"HighBay/HighBay07\"", "7"), "must be a text"),
        Arguments.of(SMALL.replace("HighBay/HighBay07", "HighBay07"), "4 non-empty segments"),
        Arguments.of(SMALL.replace("HighBay/HighBay07", "HighBay/extra/HighBay07"), "4 non-empty segments"),
        Arguments.of(SMALL.replace("HighBay/HighBay07", "/HighBay07"), "4 non-empty segments"),
        Arguments.of(SMALL.replace("HighBay/HighBay07", "+/HighBay07"), "without wildcards"),
        Arguments.of(SMALL.replace("HighBay/HighBay07", "HighBay/HighBay"), "does not end in a number"),
        Arguments.of(SMALL.replace("\"HighBay/HighBay07\"", "\"HighBay/HighBay07\", \"Other/HighBay07\""),
            "listed twice"));
  }

  @ParameterizedTest
  @MethodSource("invalidConfigurations")
  void rejectsAnInvalidConfigurationAndNamesTheProblem(String json, String problem) {
    var error = assertThrows(IllegalArgumentException.class, () -> parse(json));

    assertTrue(error.getMessage().contains(problem), error.getMessage());
  }

  @Test
  void rejectsDuplicateKeysAndTrailingText() {
    assertThrows(IOException.class,
        () -> parse(SMALL.replace("\"co2PerEvent\": 3.5,", "\"co2PerEvent\": 3.5, \"co2PerEvent\": 1,")));
    assertThrows(IOException.class, () -> parse(SMALL + "{}"));
    assertThrows(IOException.class, () -> parse("not json"));
  }

  @Test
  void readsAnExternalFileByPathAndByFileUrl(@TempDir Path directory) throws IOException {
    Path file = Files.writeString(directory.resolve("my machines.json"), SMALL);

    for (String location : List.of(file.toString(), file.toUri().toURL().toString().replace("%20", " "))) {
      MachineConfig config = MachineConfig.load(location);
      assertEquals(3.5, config.instances().get(0).co2PerEvent(), location);
    }
  }

  @ParameterizedTest
  @MethodSource("missingLocations")
  void namesALocationThatCannotBeRead(String location) {
    var error = assertThrows(IllegalArgumentException.class, () -> MachineConfig.load(location));

    assertTrue(error.getMessage().startsWith("Cannot read the machine configuration '" + location + "'"),
        error.getMessage());
  }

  static Stream<String> missingLocations() {
    return Stream.of("classpath:no-such.json", "no-such.json", "file:no-such.json");
  }

  @Test
  void namesTheLocationOfAnInvalidFile(@TempDir Path directory) throws IOException {
    Path file = Files.writeString(directory.resolve("bad.json"), "{}");

    var error = assertThrows(IllegalArgumentException.class, () -> MachineConfig.load(file.toString()));

    assertTrue(error.getMessage().startsWith("Invalid machine configuration '" + file + "': "),
        error.getMessage());
  }
}
