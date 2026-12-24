package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.FtdtManagerImpl;
import ftdt.SimulationRun;
import ftdt.test_infrastructure.FtdtSQLDBTestSetup;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * PER-5 on a real SQL database (in-memory H2): 20,000 stored runs with their parameters and
 * results, a restarted manager (nothing cached), and the first page of the run list within 3
 * seconds. Seeding the 160,000 rows takes about 5 seconds, which is acceptable in the normal suite.
 */
class RunListLoadDbTest extends FtdtSQLDBTestSetup {

  RunListLoadDbTest() {
    super(ClientSetup.of(0));
  }

  @Test
  void theFirstPageOf20000RunsOnSqlLoadsWithinThreeSeconds() {
    getBackend().activate();
    long seedStart = System.nanoTime();
    List<Long> seeded = RunListLoadTest.seed(RunListLoadTest.RUNS);
    long seedMs = (System.nanoTime() - seedStart) / 1_000_000;
    FtdtManagerImpl.init(); // a fresh manager: everything is read from SQL

    long start = System.nanoTime();
    List<Long> ids = new ArrayList<>(FtdtManager.getSimulationRunList().getIDs());
    assertEquals(RunListLoadTest.RUNS, ids.size());
    Collections.sort(ids, Collections.reverseOrder());
    List<Long> window = new ArrayList<>(ids.subList(0, RunListLoadTest.PAGE));
    List<SimulationRun> page = FtdtManager.loadAllSimulationRunWithIDs(window);
    long ms = (System.nanoTime() - start) / 1_000_000;

    assertEquals(RunListLoadTest.PAGE, page.size());
    assertEquals(Collections.max(seeded), window.get(0), "the newest run is first");
    // the parameters of the shown runs, as the list needs them for its summary
    long paramsStart = System.nanoTime();
    for (SimulationRun run : page) {
      assertEquals(2, run.getParams().getSpeedMultiplier());
    }
    long paramsMs = (System.nanoTime() - paramsStart) / 1_000_000;
    System.out.println("PER-5 (H2): seeding " + RunListLoadTest.RUNS + " runs took " + seedMs
        + " ms, ids and batch of " + RunListLoadTest.PAGE + " took " + ms + " ms, parameters of "
        + RunListLoadTest.PAGE + " runs took " + paramsMs + " ms");
    assertTrue(ms + paramsMs < 3_000,
        "the first page took " + ms + " ms plus " + paramsMs + " ms for the parameters");
  }
}
