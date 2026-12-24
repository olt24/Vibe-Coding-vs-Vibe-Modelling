package dtps.machines;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MachineConfigTest {

  @Test
  void shippedFileHoldsTable32InOrder() {
    MachineConfig config = MachineConfig.load("classpath:machines.json");

    assertEquals("PLC/Island 1/", config.baseTopic());
    assertEquals(List.of(
        type("ConveyorBelt", 0.8, 0.001, "ConveyorBelt/ConveyorBelt01"),
        type("HighBay", 1.4, 0.006, "HighBay/HighBay01"),
        type("MultiProcessingwithOven", 2.2, 0.015, "MultiProcessing/MultiProcessing01"),
        type("SortingLine", 1.0, 0.0015, "SortingLine/SortingLine01"),
        type("VacuumGripper", 1.2, 0.0012, "VacuumGripper/VacuumGripper01", "VacuumGripper/VacuumGripper02")),
        config.types());
  }

  @Test
  void readsAnExternalFileWithAndWithoutPrefix(@TempDir Path directory) throws IOException {
    Path file = directory.resolve("own machines.json");
    Files.writeString(file, json("\"B/\"", "[" + entry("\"HighBay\"", "9.5", "[\"HighBay/HighBay07\"]") + "]"));

    MachineConfig plain = MachineConfig.load(file.toString());

    assertEquals("B/", plain.baseTopic());
    assertEquals(9.5, plain.types().get(0).co2PerEvent());
    assertEquals(plain, MachineConfig.load("file:" + file));
  }

  @Test
  void reportsEveryKindOfInvalidFile(@TempDir Path directory) throws IOException {
    String good = entry("\"HighBay\"", "1", "[\"HighBay/HighBay01\"]");
    List<String> invalid = List.of(
        "not json",
        "[]",
        json("\"\"", "[" + good + "]"),
        json("\"B/\"", "[]"),
        json("\"B/\"", "[" + entry("5", "1", "[\"HighBay/HighBay01\"]") + "]"),
        json("\"B/\"", "[" + entry("\"HighBay\"", "-1", "[\"HighBay/HighBay01\"]") + "]"),
        json("\"B/\"", "[" + entry("\"HighBay\"", "\"1\"", "[\"HighBay/HighBay01\"]") + "]"),
        json("\"B/\"", "[" + entry("\"HighBay\"", "1", "[]") + "]"),
        json("\"B/\"", "[" + entry("\"HighBay\"", "1", "[7]") + "]"),
        json("\"B/\"", "[" + entry("\"HighBay\"", "1", "[\"HighBay/HighBay\"]") + "]"),
        json("\"B/\"", "[" + good + "," + good + "]"));
    for (int i = 0; i < invalid.size(); i++) {
      Path file = Files.writeString(directory.resolve(i + ".json"), invalid.get(i));
      IllegalStateException error = assertThrows(IllegalStateException.class,
          () -> MachineConfig.load(file.toString()), invalid.get(i));
      assertTrue(error.getMessage().contains(file.toString()), error.getMessage());
    }
    assertThrows(IllegalStateException.class, () -> MachineConfig.load("classpath:missing.json"));
    assertThrows(IllegalStateException.class, () -> MachineConfig.load(directory.resolve("missing.json").toString()));
  }

  @Test
  void displayNameEndsInTheNumberWithoutLeadingZeros() {
    assertEquals("MultiProcessingwithOven #1",
        MachineConfig.displayName("MultiProcessingwithOven", "MultiProcessing01"));
    assertEquals("HighBay #10", MachineConfig.displayName("HighBay", "HighBay010"));
    assertEquals("HighBay #0", MachineConfig.displayName("HighBay", "HighBay00"));
  }

  private static MachineConfig.MachineType type(String name, double co2, double kwh, String... instances) {
    return new MachineConfig.MachineType(name, co2, kwh, List.of(instances));
  }

  private static String json(String baseTopic, String types) {
    return "{\"baseTopic\": " + baseTopic + ", \"machineTypes\": " + types + "}";
  }

  private static String entry(String type, String co2, String instances) {
    return "{\"type\": " + type + ", \"co2PerEvent\": " + co2
        + ", \"electricityKwhPerEvent\": 0.5, \"instances\": " + instances + "}";
  }
}
