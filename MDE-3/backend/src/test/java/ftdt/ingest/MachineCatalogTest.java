package ftdt.ingest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.ingest.MachineCatalog.MachineType;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Arrays;
import java.util.EnumMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.junit.jupiter.api.Test;

class MachineCatalogTest {

  @Test
  void machinesInProcessOrder() {
    assertEquals(
        Arrays.asList("SortingLine01", "VacuumGripper02", "ConveyorBelt01",
            "VacuumGripper01", "MultiProcessing01", "HighBay01"),
        MachineCatalog.machines());
  }

  @Test
  void typesOfMachines() {
    assertEquals(MachineType.SORTING_LINE, MachineCatalog.typeOf("SortingLine01").get());
    assertEquals(MachineType.VACUUM_GRIPPER, MachineCatalog.typeOf("VacuumGripper01").get());
    assertEquals(MachineType.VACUUM_GRIPPER, MachineCatalog.typeOf("VacuumGripper02").get());
    assertEquals(MachineType.CONVEYOR_BELT, MachineCatalog.typeOf("ConveyorBelt01").get());
    assertEquals(MachineType.MULTI_PROCESSING, MachineCatalog.typeOf("MultiProcessing01").get());
    assertEquals(MachineType.HIGH_BAY, MachineCatalog.typeOf("HighBay01").get());
  }

  @Test
  void unknownMachineIsReported() {
    assertFalse(MachineCatalog.typeOf("PunchingMachine01").isPresent());
    assertFalse(MachineCatalog.typeOf("").isPresent());
    assertFalse(MachineCatalog.isAllowedSignal("PunchingMachine01", "isExecuting"));
  }

  @Test
  void signalsOfVacuumGripper() {
    Set<String> s = MachineCatalog.signalsOf(MachineType.VACUUM_GRIPPER);
    assertTrue(s.contains("vacuumSensRotEncoderCounter"));
    assertTrue(s.contains("vacuumSensVerticalEncoderCounter"));
    assertTrue(s.contains("vacuumSensArmEncoderCounter"));
    assertTrue(s.contains("isExecuting"));
  }

  @Test
  void signalIsOnlyAllowedForItsType() {
    assertTrue(MachineCatalog.isAllowedSignal("SortingLine01", "command"));
    assertFalse(MachineCatalog.isAllowedSignal("HighBay01", "command"));
    assertTrue(MachineCatalog.isAllowedSignal("HighBay01", "highbayActUp"));
    assertFalse(MachineCatalog.isAllowedSignal("HighBay01", "highbayActCantileverUp"));
    assertFalse(MachineCatalog.isAllowedSignal("ConveyorBelt01", "conveyorSensFeed"));
  }

  /** Every catalog signal must occur in the M-1 recording for a machine of that type. */
  @Test
  void everyCatalogSignalOccursInRecording() throws IOException {
    Path csv = Paths.get("..", "material", "simple_process.csv");
    if (!Files.exists(csv)) {
      csv = Paths.get("material", "simple_process.csv");
    }
    Map<MachineType, Set<String>> seen = new EnumMap<>(MachineType.class);
    for (MachineType t : MachineType.values()) {
      seen.put(t, new HashSet<>());
    }
    List<String> lines = Files.readAllLines(csv, StandardCharsets.UTF_8);
    for (String line : lines) {
      int comma = line.indexOf(',');
      if (comma < 0) {
        continue;
      }
      String[] seg = line.substring(0, comma).split("/");
      if (seg.length < 7 || !MachineCatalog.typeOf(seg[3]).isPresent()) {
        continue;
      }
      seen.get(MachineCatalog.typeOf(seg[3]).get()).add(seg[6]);
    }
    for (MachineType t : MachineType.values()) {
      for (String signal : MachineCatalog.signalsOf(t)) {
        assertTrue(seen.get(t).contains(signal), t + " signal not in M-1: " + signal);
      }
    }
  }
}
