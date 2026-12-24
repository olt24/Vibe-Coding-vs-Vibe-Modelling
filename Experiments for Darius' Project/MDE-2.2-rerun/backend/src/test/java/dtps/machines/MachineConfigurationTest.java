/* (c) https://github.com/MontiCore/monticore */

package dtps.machines;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MachineConfigurationTest {

  private static final String TYPE = "\"type\":\"HighBay\",\"co2PerEvent\":1,\"electricityKwhPerEvent\":1";

  private static MachineConfiguration.Instance instance(String type, String id, String name, String suffix,
                                                        double co2, double electricity) {
    return new MachineConfiguration.Instance(type, id, name, "PLC/Island 1/" + suffix, co2, electricity);
  }

  @Test
  void shippedFileHoldsTable32InOrder() {
    assertEquals(List.of(
        instance("ConveyorBelt", "ConveyorBelt01", "ConveyorBelt #1", "ConveyorBelt/ConveyorBelt01", 0.8, 0.001),
        instance("HighBay", "HighBay01", "HighBay #1", "HighBay/HighBay01", 1.4, 0.006),
        instance("MultiProcessingwithOven", "MultiProcessing01", "MultiProcessingwithOven #1",
            "MultiProcessing/MultiProcessing01", 2.2, 0.015),
        instance("SortingLine", "SortingLine01", "SortingLine #1", "SortingLine/SortingLine01", 1.0, 0.0015),
        instance("VacuumGripper", "VacuumGripper01", "VacuumGripper #1", "VacuumGripper/VacuumGripper01", 1.2, 0.0012),
        instance("VacuumGripper", "VacuumGripper02", "VacuumGripper #2", "VacuumGripper/VacuumGripper02", 1.2, 0.0012)
    ), MachineConfiguration.load("classpath:machines.json").instances());
  }

  @Test
  void displayNameDropsLeadingZeros() {
    assertEquals("VacuumGripper #10", MachineConfiguration.displayName("VacuumGripper", "VacuumGripper010"));
    assertEquals("HighBay #0", MachineConfiguration.displayName("HighBay", "HighBay00"));
  }

  @Test
  void readsAnExternalFileByPathAndByFileLocation(@TempDir Path directory) throws IOException {
    Path file = Files.writeString(directory.resolve("my machines.json"),
        "{\"baseTopic\":\"X/Y/\",\"machineTypes\":[{\"type\":\"HighBay\",\"co2PerEvent\":9,"
            + "\"electricityKwhPerEvent\":0.5,\"instances\":[\"HighBay/HighBay07\"]}]}");
    List<MachineConfiguration.Instance> expected = List.of(new MachineConfiguration.Instance(
        "HighBay", "HighBay07", "HighBay #7", "X/Y/HighBay/HighBay07", 9.0, 0.5));

    assertEquals(expected, MachineConfiguration.load(file.toString()).instances());
    assertEquals(expected, MachineConfiguration.load("file:" + file).instances());
    assertEquals(expected, MachineConfiguration.load(file.toUri().toString()).instances());
    // single slash, as java.io.File.toURI() writes it, but unencoded
    String slashed = file.toAbsolutePath().toString().replace(java.io.File.separatorChar, '/');
    assertEquals(expected,
        MachineConfiguration.load("file:" + (slashed.startsWith("/") ? slashed : "/" + slashed)).instances());
  }

  @Test
  void namesAMissingFile() {
    IllegalArgumentException error = assertThrows(IllegalArgumentException.class,
        () -> MachineConfiguration.load("classpath:nowhere.json"));
    assertTrue(error.getMessage().contains("nowhere.json"), error.getMessage());
  }

  @Test
  void rejectsUnusableContent() {
    for (String json : List.of(
        "not json",
        "{\"machineTypes\":[{" + TYPE + ",\"instances\":[\"H/H1\"]}]}",
        "{\"baseTopic\":\"b/\"}",
        "{\"baseTopic\":\"b/\",\"machineTypes\":[]}",
        "{\"baseTopic\":\"b/\",\"machineTypes\":[{\"type\":\"HighBay\",\"co2PerEvent\":1,\"instances\":[\"H/H1\"]}]}",
        "{\"baseTopic\":\"b/\",\"machineTypes\":[{\"type\":\"HighBay\",\"co2PerEvent\":\"1\","
            + "\"electricityKwhPerEvent\":1,\"instances\":[\"H/H1\"]}]}",
        "{\"baseTopic\":\"b/\",\"machineTypes\":[{" + TYPE + "}]}",
        "{\"baseTopic\":\"b/\",\"machineTypes\":[{" + TYPE + ",\"instances\":[\"H/H1\",\"I/H1\"]}]}",
        "{\"baseTopic\":\"b/\",\"machineTypes\":[{" + TYPE + ",\"instances\":[\"H/HighBay\"]}]}",
        "{\"baseTopic\":\"b/\",\"machineTypes\":[{" + TYPE + ",\"instances\":[\"H/H1\"]}]} x")) {
      assertThrows(Exception.class,
          () -> MachineConfiguration.read(new ByteArrayInputStream(json.getBytes(StandardCharsets.UTF_8))), json);
    }
  }

  @Test
  void drawsTemperatureAndRpmInRange() {
    Random random = new Random(1);
    boolean lowestRpm = false;
    boolean highestRpm = false;
    for (int i = 0; i < 10_000; i++) {
      double temperature = MachineRegistry.drawTemperature(random);
      assertTrue(temperature >= 43.0 && temperature <= 65.0, "temperature " + temperature);
      assertEquals(Math.round(temperature * 100) / 100.0, temperature);
      int rpm = MachineRegistry.drawRpm(random);
      assertTrue(rpm >= 100 && rpm <= 140, "rpm " + rpm);
      lowestRpm |= rpm == 100;
      highestRpm |= rpm == 140;
    }
    assertTrue(lowestRpm && highestRpm);
  }
}
