package ftdt.opt;

import ftdt.FtdtManager;
import ftdt.FtdtServerApplication;
import ftdt.Goal;
import ftdt.OptimizationRequest;
import ftdt.Suggestion;
import ftdt.sim.MachineTotals;
import ftdt.sim.RunParameters;
import ftdt.sim.RunStore;
import ftdt.sim.RunTotals;
import ftdt.sim.SharedRandom;
import ftdt.ingest.MachineCatalog;
import ftdt.test_infrastructure.FtdtSQLDBTestSetup;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.EnumSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The index of the stored runs and the stored requests, against real persistence. */
class OptimizationStoreTest extends FtdtSQLDBTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2025, 6, 1, 12, 0);
  private static final List<Double> MULTIPLIERS = List.of(1.0, 0.5, 1.0, 2.0, 1.0, 1.5);
  private static final boolean[] ALL_FIXED = {true, true, true, true, true, true};

  OptimizationStoreTest() {
    super(ClientSetup.of(0));
  }

  @BeforeEach
  void emptyIndex() {
    // the index belongs to the application, which the tests share
    RunIndex.shared().clear();
  }

  private static void startBackend() {
    new FtdtServerApplication() {
      {
        initEntities();
      }
    };
  }

  private static long createRun(int minutes) {
    return RunStore.createRun(new RunParameters(0, 2, 30, 7, 2.7, MULTIPLIERS), START.plusMinutes(minutes))
        .getGemId();
  }

  private static void finish(long runId, int packages, double energy) {
    List<MachineTotals> machines = MachineCatalog.machineNames().stream()
        .map(name -> new MachineTotals(name, energy / 6, 0, packages)).collect(Collectors.toList());
    RunStore.finishRun(runId, new RunTotals(100, packages, 22, 1.0, 2, 3.0, List.of(packages), energy,
        List.of(energy), List.of(energy), machines), START.plusHours(1), 1000);
  }

  /** What is predicted for exactly the parameters of the stored runs. */
  private static Optimizer.Prediction predicted() {
    return Optimizer.suggest(new RunVector(0, 2, 30, 7, 2.7, MULTIPLIERS), RunIndex.shared(), true, ALL_FIXED,
        new SharedRandom(1)).get(Goal.MAX_PACKAGES_PER_HOUR).prediction();
  }

  private static List<Suggestion> suggestions(long requestId) {
    OptimizationRequest request = FtdtManager.getOptimizationRequestSure(requestId);
    return new ArrayList<>(request.getSuggestionsList());
  }

  @Test
  void theIndexHoldsARunFromItsStartAndItsResultsOnceFinished() {
    getBackend().activate();
    long run = createRun(0);
    assertEquals(1, RunIndex.shared().size());
    assertEquals(new Optimizer.Prediction(0, 0, 0), predicted());

    finish(run, 50, 600);

    assertEquals(1, RunIndex.shared().size());
    assertEquals(20.0, predicted().packagesPerHour(), 1e-9);
    assertEquals(240.0, predicted().energyPerHour(), 1e-9);
  }

  @Test
  void aStartOfTheBackendIndexesEveryStoredRun() {
    getBackend().activate();
    finish(createRun(0), 50, 600);
    createRun(1);
    RunIndex.shared().clear();

    startBackend();

    assertEquals(2, RunIndex.shared().size());
    assertEquals(10.0, predicted().packagesPerHour(), 1e-9);
  }

  @Test
  void aRunWithoutADurationIsStoredButDoesNotCount() {
    getBackend().activate();
    RunStore.createRun(new RunParameters(0, 0, 0, 7, 2.7, MULTIPLIERS), START);

    startBackend();

    assertEquals(1, FtdtManager.getSimulationRunList().size());
    assertEquals(0, RunIndex.shared().size());
  }

  @Test
  void aRequestHoldsOneSuggestionPerGoal() {
    getBackend().activate();
    long run = createRun(0);
    finish(run, 50, 600);
    boolean[] fixedBelt = {false, false, true, false, false, false};

    long id = OptimizationStore.request(run, true, fixedBelt, new SharedRandom(3));

    assertEquals(1, FtdtManager.getOptimizationRequestList().size());
    OptimizationRequest request = FtdtManager.getOptimizationRequestSure(id);
    assertEquals(run, request.getRunId());
    assertTrue(request.isFixG() && request.isFixMConveyorBelt01());
    assertTrue(!request.isFixMSortingLine01() && !request.isFixMVacuumGripper02() && !request.isFixMVacuumGripper01()
        && !request.isFixMMultiProcessing01() && !request.isFixMHighBay01());
    List<Suggestion> suggestions = suggestions(id);
    assertEquals(3, suggestions.size());
    Set<Goal> goals = suggestions.stream().map(Suggestion::getGoal)
        .collect(Collectors.toCollection(() -> EnumSet.noneOf(Goal.class)));
    assertEquals(EnumSet.allOf(Goal.class), goals);
    for (Suggestion suggestion : suggestions) {
      assertEquals(2.7, suggestion.getPackageGenerationInterval());
      assertEquals(0, suggestion.getSimulationDays());
      assertEquals(2, suggestion.getSimulationHours());
      assertEquals(30, suggestion.getSimulationMinutes());
      assertEquals(7, suggestion.getSpeedMultiplier());
      List<Double> multipliers = new ArrayList<>(suggestion.getMachinePowerMultipliersList());
      assertEquals(6, multipliers.size());
      assertEquals(1.0, multipliers.get(2));
      multipliers.forEach(m -> assertTrue(m >= 0.5 && m <= 2.0 && Math.round(m * 10) / 10.0 == m, "" + m));
    }
  }

  @Test
  void anUnknownRunGetsNothing() {
    getBackend().activate();
    createRun(0);

    assertEquals(0, OptimizationStore.request(999_999, false, new boolean[6], new SharedRandom(3)));

    assertTrue(FtdtManager.getOptimizationRequestList().isEmpty());
    assertTrue(FtdtManager.getSuggestionList().isEmpty());
  }

  @Test
  void discardingRemovesOnlyThatRequestWithItsSuggestions() {
    getBackend().activate();
    long run = createRun(0);
    long first = OptimizationStore.request(run, false, new boolean[6], new SharedRandom(3));
    long second = OptimizationStore.request(run, false, new boolean[6], new SharedRandom(4));

    OptimizationStore.discard(first);
    OptimizationStore.discard(first);

    assertEquals(1, FtdtManager.getOptimizationRequestList().size());
    assertEquals(3, FtdtManager.getSuggestionList().size());
    assertEquals(3, suggestions(second).size());
  }

  @Test
  void aStartOfTheBackendRemovesLeftoverRequests() {
    getBackend().activate();
    long run = createRun(0);
    OptimizationStore.request(run, false, new boolean[6], new SharedRandom(3));
    OptimizationStore.request(run, true, new boolean[6], new SharedRandom(4));

    startBackend();

    assertTrue(FtdtManager.getOptimizationRequestList().isEmpty());
    assertTrue(FtdtManager.getSuggestionList().isEmpty());
  }
}
