package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.MachineResult;
import ftdt.SimulationParameters;
import ftdt.SimulationRun;
import ftdt.commands.RequestSuggestions;
import ftdt.opt.OptimizationStore;
import ftdt.opt.RunIndex;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * Scale check with 20,000 stored runs (SRS PER-4, PER-5): the optimization request takes at most
 * 10 seconds, the first page of the run list, the data of the run comparison and the load of one
 * run view take at most 3 seconds each. The runs are seeded through the generated builders; only
 * the measured work is timed. Run with {@code gradle test -PincludeSlow=true}.
 */
@Tag("slow")
class ScaleSlowTest extends FtdtMockTestSetup {

  private static final int RUNS = 20_000;
  private static final long OPTIMIZATION_LIMIT_MS = 10_000;
  private static final long VIEW_LIMIT_MS = 3_000;
  private static final String[] MACHINES = {"SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01"};

  ScaleSlowTest() {
    super(ClientSetup.of(1));
  }

  private static List<Long> seed(int count) {
    List<Long> ids = new ArrayList<>(count);
    LocalDateTime start = LocalDateTime.of(2026, 1, 1, 0, 0, 0);
    for (int i = 0; i < count; i++) {
      // vary the parameters so that the nearest-run search has something to choose from
      double g = 1.0 + (i % 41) / 10.0;
      List<Double> multipliers = Arrays.asList(0.5 + (i % 16) / 10.0, 0.5 + (i % 13) / 10.0,
          0.5 + (i % 11) / 10.0, 0.5 + (i % 7) / 10.0, 0.5 + (i % 5) / 10.0,
          0.5 + (i % 3) / 10.0);
      SimulationParameters params = FtdtManager.simulationParametersBuilder()
          .simulationDays(0).simulationHours(2).simulationMinutes(30).speedMultiplier(2)
          .packageGenerationInterval(g).machinePowerMultipliers(multipliers).build().get();
      Set<MachineResult> results = new HashSet<>();
      for (String machine : MACHINES) {
        results.add(FtdtManager.machineResultBuilder().machineName(machine).energy(10.0 + i % 50)
            .overheatingCounter(i % 3).processedSteps(100).build().get());
      }
      SimulationRun run = FtdtManager.simulationRunBuilder()
          .name("Run " + i).timeCreated(start.plusSeconds(i)).timeEnded(Optional.empty())
          .duration(1000L).vectorG(g).vectorMSortingLine01(multipliers.get(0))
          .vectorMVacuumGripper02(multipliers.get(1)).vectorMConveyorBelt01(multipliers.get(2))
          .vectorMVacuumGripper01(multipliers.get(3)).vectorMMultiProcessing01(multipliers.get(4))
          .vectorMHighBay01(multipliers.get(5)).expectedPackages(150).generatedPackages(60 + i % 40)
          .estimatedThroughput(60).realThroughput(34.4).estimatedTimePerPackage(1)
          .realTimePerPackage(1.74).packagesPerHour(new ArrayList<Integer>(Arrays.asList(36, 34, 16)))
          .totalEnergy(500.0 + i % 300)
          .energySeries(new ArrayList<Double>(Arrays.asList(4.1, 4.0, 3.9))).running(false)
          .params(params).results(results).build().get();
      ids.add(run.getGemId());
    }
    return ids;
  }

  private static void assertWithin(String what, long ms, long limit) {
    System.out.println("SCALE " + what + ": " + ms + " ms (limit " + limit + " ms)");
    assertTrue(ms < limit, what + " took " + ms + " ms, the limit is " + limit + " ms");
  }

  @Test
  void everythingStaysFastWith20000StoredRuns() {
    getBackend().activate();
    RunIndex.instance().clear();
    long seedStart = System.nanoTime();
    List<Long> seeded = seed(RUNS);
    System.out.println("SCALE seeding " + RUNS + " runs: "
        + (System.nanoTime() - seedStart) / 1_000_000 + " ms (not measured)");
    assertEquals(RUNS, seeded.size());
    long newest = Collections.max(seeded);
    FtdtManager.getSimulationService();
    FtdtManager.getOptimizationService();

    // PER-4: the optimization request, with the run index loaded from the stored runs
    long start = System.nanoTime();
    int indexed = OptimizationStore.loadIndex(RunIndex.instance());
    boolean created = new RequestSuggestions(newest, false, false, false, false, false, false,
        false).doAction().isSuccessful();
    long optimizationMs = (System.nanoTime() - start) / 1_000_000;
    assertEquals(RUNS, indexed);
    assertTrue(created, "the optimization request was answered");
    assertEquals(3, FtdtManager.getSuggestionList().size());
    assertWithin("optimization request (index of " + RUNS + " runs + suggest)", optimizationMs,
        OPTIMIZATION_LIMIT_MS);

    getClients(0).activate();
    ftdt.MockSingletons.loadSimulationServiceForClient();
    ftdt.MockSingletons.loadOptimizationServiceForClient();

    // PER-5: the first page of the run list
    start = System.nanoTime();
    RunList list = new RunList();
    list.init();
    List<SimulationRun> rows = list.getRows();
    long listMs = (System.nanoTime() - start) / 1_000_000;
    assertEquals(RunWindow.RUN_PAGE_SIZE, rows.size());
    assertEquals(newest, (long) rows.get(0).getGemId(), "the newest run is on top");
    assertWithin("run list, first page", listMs, VIEW_LIMIT_MS);

    // PER-5: the data of the run comparison
    start = System.nanoTime();
    RunCompare compare = new RunCompare();
    compare.init();
    List<SimulationRun> columns = compare.getColumns();
    long compareMs = (System.nanoTime() - start) / 1_000_000;
    assertEquals(3, columns.size());
    assertWithin("run comparison", compareMs, VIEW_LIMIT_MS);

    // PER-5: the load of one run view
    start = System.nanoTime();
    RunView view = new RunView();
    view.gui_RunView_run_RoutingId = (int) newest;
    view.init();
    List<String> lines = view.getMachineLines();
    long viewMs = (System.nanoTime() - start) / 1_000_000;
    assertTrue(view.isRunFound());
    assertEquals(6, lines.size());
    assertWithin("run view", viewMs, VIEW_LIMIT_MS);
  }
}
