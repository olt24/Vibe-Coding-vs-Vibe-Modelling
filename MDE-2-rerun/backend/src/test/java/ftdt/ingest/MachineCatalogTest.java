package ftdt.ingest;

import ftdt.ingest.MachineCatalog.MachineType;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MachineCatalogTest {

  /** Recording M-1, relative to the backend project directory. */
  private static final Path RECORDING = Path.of("..", "material", "simple_process.csv");

  @Test
  void listsTheMachinesInProcessOrder() {
    assertEquals(
        List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01",
            "MultiProcessing01", "HighBay01"),
        MachineCatalog.machineNames());
  }

  @Test
  void knowsTheTypeOfEveryMachine() {
    assertEquals(MachineType.SortingLine, MachineCatalog.typeOf("SortingLine01").orElseThrow());
    assertEquals(MachineType.VacuumGripper, MachineCatalog.typeOf("VacuumGripper01").orElseThrow());
    assertEquals(MachineType.VacuumGripper, MachineCatalog.typeOf("VacuumGripper02").orElseThrow());
    assertEquals(MachineType.ConveyorBelt, MachineCatalog.typeOf("ConveyorBelt01").orElseThrow());
    assertEquals(MachineType.MultiProcessing, MachineCatalog.typeOf("MultiProcessing01").orElseThrow());
    assertEquals(MachineType.HighBay, MachineCatalog.typeOf("HighBay01").orElseThrow());
    assertTrue(MachineCatalog.typeOf("PunchingMachine01").isEmpty());
  }

  @Test
  void acceptsOnlyTheSignalsOfTheType() {
    assertEquals(6, MachineCatalog.signalsOf(MachineType.SortingLine).size());
    assertEquals(4, MachineCatalog.signalsOf(MachineType.VacuumGripper).size());
    assertEquals(2, MachineCatalog.signalsOf(MachineType.ConveyorBelt).size());
    assertEquals(11, MachineCatalog.signalsOf(MachineType.MultiProcessing).size());
    assertEquals(9, MachineCatalog.signalsOf(MachineType.HighBay).size());
    for (MachineType type : MachineType.values()) {
      assertTrue(MachineCatalog.signalsOf(type).contains("isExecuting"));
    }
    assertTrue(MachineCatalog.signalsOf(MachineType.HighBay).contains("highbayActUp"));
    assertTrue(MachineCatalog.signalsOf(MachineType.HighBay).contains("highbayActDown"));
    assertFalse(MachineCatalog.signalsOf(MachineType.ConveyorBelt).contains("sortingLineActRedEjector"));
  }

  @Test
  void everySignalOccursForItsMachinesInTheRecording() throws IOException {
    Set<String> recorded = new HashSet<>();
    for (String line : Files.readAllLines(RECORDING, StandardCharsets.UTF_8)) {
      String[] segments = line.substring(0, line.indexOf(',')).split("/");
      if (segments.length >= 7) {
        recorded.add(segments[3] + "/" + segments[6]);
      }
    }

    for (String machine : MachineCatalog.machineNames()) {
      for (String signal : MachineCatalog.signalsOf(MachineCatalog.typeOf(machine).orElseThrow())) {
        assertTrue(recorded.contains(machine + "/" + signal), machine + "/" + signal);
      }
    }
  }
}
