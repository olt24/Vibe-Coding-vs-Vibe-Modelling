package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.FtdtManagerImpl;
import ftdt.MachineResult;
import ftdt.SimulationRun;
import ftdt.commands.RequestSuggestions;
import ftdt.opt.OptimizationStore;
import ftdt.opt.RunIndex;
import ftdt.test_infrastructure.FtdtSQLDBTestSetup;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * Scale check on a real SQL database (in-memory H2) with 20,000 stored runs and a restarted
 * manager, so nothing is served from a cache (SRS PER-4, PER-5): the optimization request with the
 * run index read from the stored runs takes at most 10 seconds, the data of the run comparison and
 * the load of one run with its parameters and six results at most 3 seconds each. Run with
 * {@code gradle test -PincludeSlow=true}.
 */
@Tag("slow")
class ScaleDbSlowTest extends FtdtSQLDBTestSetup {

  ScaleDbSlowTest() {
    super(ClientSetup.of(0));
  }

  @Test
  void optimizationComparisonAndRunViewStayFastOnSqlWith20000Runs() {
    getBackend().activate();
    RunIndex.instance().clear();
    long seedStart = System.nanoTime();
    List<Long> seeded = RunListLoadTest.seed(RunListLoadTest.RUNS);
    long seedMs = (System.nanoTime() - seedStart) / 1_000_000;
    long newest = Collections.max(seeded);
    FtdtManagerImpl.init(); // a fresh manager: everything is read from SQL
    FtdtManager.getOptimizationService();

    // PER-4: the run index from the stored runs, then the request
    long start = System.nanoTime();
    int indexed = OptimizationStore.loadIndex(RunIndex.instance());
    long indexMs = (System.nanoTime() - start) / 1_000_000;
    start = System.nanoTime();
    boolean created = new RequestSuggestions(newest, false, false, false, false, false, false,
        false).doAction().isSuccessful();
    long requestMs = (System.nanoTime() - start) / 1_000_000;
    assertEquals(RunListLoadTest.RUNS, indexed);
    assertTrue(created);
    assertEquals(3, FtdtManager.getSuggestionList().size());
    System.out.println("SCALE-DB seeding " + RunListLoadTest.RUNS + " runs: " + seedMs
        + " ms (not measured); index load " + indexMs + " ms; request " + requestMs + " ms");
    assertTrue(indexMs + requestMs < 10_000,
        "index load " + indexMs + " ms plus request " + requestMs + " ms");

    // PER-5: the data of the comparison: all IDs, the three highest, one batch, their figures
    FtdtManagerImpl.init();
    start = System.nanoTime();
    List<Long> ids = new ArrayList<>(FtdtManager.getSimulationRunList().getIDs());
    Collections.sort(ids, Collections.reverseOrder());
    List<SimulationRun> three = FtdtManager.loadAllSimulationRunWithIDs(
        new ArrayList<>(ids.subList(0, 3)));
    for (SimulationRun run : three) {
      run.getTimeCreated();
      run.getRealThroughput();
      run.getTotalEnergy();
    }
    long compareMs = (System.nanoTime() - start) / 1_000_000;
    assertEquals(3, three.size());
    System.out.println("SCALE-DB run comparison data: " + compareMs + " ms");
    assertTrue(compareMs < 3_000, "comparison data took " + compareMs + " ms");

    // PER-5: the load of one run view: the run, its parameters and its six results
    FtdtManagerImpl.init();
    start = System.nanoTime();
    SimulationRun run = FtdtManager.getSimulationRunSure(newest);
    int multipliers = run.getParams().getMachinePowerMultipliersList().size();
    List<MachineResult> results = new ArrayList<>(run.getResultsList());
    long viewMs = (System.nanoTime() - start) / 1_000_000;
    assertEquals(6, multipliers);
    assertEquals(6, results.size());
    System.out.println("SCALE-DB run view load: " + viewMs + " ms");
    assertTrue(viewMs < 3_000, "run view load took " + viewMs + " ms");
  }
}
