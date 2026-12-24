package dtps;

import dtps.test_infrastructure.DtpsSQLDBTestSetup;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Runs against the H2 schema, which the mock setup replaces. */
class SimulationRunDatabaseTest extends DtpsSQLDBTestSetup {

  private RunHarness harness;

  SimulationRunDatabaseTest() {
    super(ClientSetup.of(1));
  }

  @AfterEach
  void stopWhatStillRuns() {
    if (harness != null) {
      harness.runs.close();
    }
  }

  @Test
  void aRunWithLongLogsIsStoredCompletely() {
    harness = new RunHarness(this);

    assertTrue(harness.start(new RunHarness.Start().partial("vacuumGripper-1,highBay").workpieces(30, 30).verbose()));
    harness.finish();

    List<Simulation> runs = RunHarness.simulations();
    assertEquals(1, runs.size());
    Simulation run = runs.get(0);
    assertEquals(SimulationState.FINISHED, run.getState());
    assertEquals(2, run.getSlotsList().size());
    assertEquals("takeItemOffSortingLine", run.getSlots(0).getConfig().getProcessName());
    assertEquals(60, ((SimHighBay) run.getSlots(1)).getStoredItems());
    for (SimMachine slot : run.getSlotsList()) {
      String[] lines = slot.getActionLog().split("\n");
      assertEquals(400, lines.length);
      assertTrue(lines[0].endsWith("lines skipped"), lines[0]);
      assertTrue(lines[399].endsWith("Slot finished: 60 of 60 workpieces processed"), lines[399]);
      assertEquals(60, slot.getResult().getProcessedPackagesCount());
    }
    getBackend().activate();
    assertTrue(RunHarness.simulations().get(0).getSlots(0).getActionLog().length() > 8_000);
  }
}
