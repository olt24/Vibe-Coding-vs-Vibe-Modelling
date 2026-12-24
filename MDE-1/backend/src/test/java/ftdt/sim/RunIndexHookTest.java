package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

import ftdt.opt.IndexEntry;
import ftdt.opt.RunIndex;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The run index follows the store: an entry when a run is created, results when it is finished. */
class RunIndexHookTest extends FtdtMockTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2026, 5, 12, 9, 8, 7);

  RunIndexHookTest() {
    super(ClientSetup.of(0));
  }

  @BeforeEach
  void setUp() {
    getBackend().activate();
    RunIndex.shared().clear();
  }

  @Test
  void aCreatedRunGetsAnEntryWithItsVectorAndNoResults() {
    long id = RunStore.createRun(RunStoreTest.parameters(), START);
    IndexEntry entry = RunIndex.shared().get(id);
    assertNotNull(entry);
    assertEquals(1, RunIndex.shared().size());
    assertEquals(0, entry.getGeneratedPackages());
    assertEquals(0.0, entry.getTotalEnergy());
    RunParameters p = RunStoreTest.parameters();
    assertEquals(p.getPackageGenerationInterval(), entry.getVector(0));
    assertEquals(p.getMachinePowerMultipliers().get(0), entry.getVector(1)); // SortingLine01
    assertEquals(p.getMachinePowerMultipliers().get(2), entry.getVector(2)); // ConveyorBelt01
    assertEquals(p.getMachinePowerMultipliers().get(3), entry.getVector(3)); // VacuumGripper01
    assertEquals(p.getMachinePowerMultipliers().get(1), entry.getVector(4)); // VacuumGripper02
    assertEquals(p.getMachinePowerMultipliers().get(4), entry.getVector(5)); // MultiProcessing01
    assertEquals(p.getMachinePowerMultipliers().get(5), entry.getVector(6)); // HighBay01
    assertEquals((p.getSimulationDays() * 1440.0 + p.getSimulationHours() * 60.0
        + p.getSimulationMinutes()) / 60.0, entry.getTotalHours(), 1e-9);
  }

  @Test
  void aFinishedRunUpdatesItsGeneratedPackagesAndEnergy() {
    long id = RunStore.createRun(RunStoreTest.parameters(), START);
    RunOutcome outcome = RunStoreTest.outcome();
    RunStore.finishRun(id, outcome, START.plusMinutes(7), 4321L);
    IndexEntry entry = RunIndex.shared().get(id);
    assertEquals(outcome.getGeneratedPackages(), entry.getGeneratedPackages());
    assertEquals(outcome.getTotalEnergy(), entry.getTotalEnergy());
  }
}
