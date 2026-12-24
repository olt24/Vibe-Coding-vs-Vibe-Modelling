package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.Goal;
import ftdt.OptimizationRequest;
import ftdt.Suggestion;
import ftdt.commands.DiscardRequest;
import ftdt.commands.RequestSuggestions;
import ftdt.opt.RunIndex;
import ftdt.sim.RunParameters;
import ftdt.sim.RunStore;
import ftdt.sim.SharedRandom;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.EnumSet;
import java.util.List;
import java.util.Set;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The commands of the optimization service (SRS OPT-1 to OPT-3) on the mock manager. */
class OptimizationCommandsTest extends FtdtMockTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2026, 5, 12, 9, 8, 7);

  private long runId;

  OptimizationCommandsTest() {
    super(ClientSetup.of(0));
  }

  @BeforeEach
  void setUp() {
    getBackend().activate();
    RunIndex.shared().clear();
    runId = RunStore.createRun(new RunParameters(0, 3, 45, 7, 2.6,
        new ArrayList<>(Arrays.asList(1.1, 1.2, 1.3, 1.4, 1.5, 1.6))), START);
    RunStore.createRun(new RunParameters(0, 2, 30, 2, 1.0,
        new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0))), START.plusMinutes(5));
  }

  private static List<Long> requests() {
    return new ArrayList<>(FtdtManager.getOptimizationRequestList().getIDs());
  }

  private static int suggestionCount() {
    return FtdtManager.getSuggestionList().getIDs().size();
  }

  @Test
  void theCommandCreatesOneRequestWithThreeSuggestionsOnePerGoal() {
    new RequestSuggestions(runId, true, false, false, false, false, false, false).doAction();
    assertEquals(1, requests().size());
    OptimizationRequest request = FtdtManager.getOptimizationRequestSure(requests().get(0));
    assertEquals(runId, request.getRunId());
    assertTrue(request.isFixG());
    assertFalse(request.isFixMSortingLine01());
    assertEquals(3, request.getSuggestionsList().size());
    assertEquals(3, suggestionCount());
    Set<Goal> goals = EnumSet.noneOf(Goal.class);
    for (Suggestion s : request.getSuggestionsList()) {
      goals.add(s.getGoal());
    }
    assertEquals(EnumSet.allOf(Goal.class), goals);
  }

  @Test
  void aFixedGKeepsTheRunsGTAndSAndTheMultipliersAreInRange() {
    new RequestSuggestions(runId, true, false, false, false, false, false, false).doAction();
    OptimizationRequest request = FtdtManager.getOptimizationRequestSure(requests().get(0));
    for (Suggestion s : request.getSuggestionsList()) {
      assertEquals(2.6, s.getPackageGenerationInterval());
      assertEquals(0, s.getSimulationDays());
      assertEquals(3, s.getSimulationHours());
      assertEquals(45, s.getSimulationMinutes());
      assertEquals(7, s.getSpeedMultiplier());
      assertEquals(6, s.getMachinePowerMultipliersList().size());
      for (double m : s.getMachinePowerMultipliersList()) {
        assertTrue(m >= 0.5 && m <= 2.0 && Math.abs(m * 10 - Math.round(m * 10)) < 1e-9, "m " + m);
      }
    }
  }

  @Test
  void fixedMultipliersKeepTheRunsValuesInProcessOrder() {
    new RequestSuggestions(runId, false, true, false, true, false, false, true).doAction();
    OptimizationRequest request = FtdtManager.getOptimizationRequestSure(requests().get(0));
    assertTrue(request.isFixMSortingLine01() && request.isFixMConveyorBelt01()
        && request.isFixMHighBay01());
    for (Suggestion s : request.getSuggestionsList()) {
      List<Double> m = s.getMachinePowerMultipliersList();
      assertEquals(1.1, m.get(0)); // SortingLine01
      assertEquals(1.3, m.get(2)); // ConveyorBelt01
      assertEquals(1.6, m.get(5)); // HighBay01
    }
  }

  @Test
  void anUnknownRunCreatesNothing() {
    new RequestSuggestions(999_999L, false, false, false, false, false, false, false).doAction();
    assertEquals(0, requests().size());
    assertEquals(0, suggestionCount());
  }

  @Test
  void discardingDeletesTheSuggestionsAndTheRequest() {
    new RequestSuggestions(runId, false, false, false, false, false, false, false).doAction();
    new RequestSuggestions(runId, true, false, false, false, false, false, false).doAction();
    assertEquals(2, requests().size());
    assertEquals(6, suggestionCount());
    long first = requests().get(0);
    new DiscardRequest(first).doAction();
    assertEquals(1, requests().size());
    assertEquals(3, suggestionCount());
    new DiscardRequest(first).doAction(); // unknown now, ignored
    new DiscardRequest(123_456L).doAction();
    assertEquals(1, requests().size());
  }

  @Test
  void deletingAllRemovesEveryRequestAndSuggestion() {
    OptimizationStore.request(runId, false, new boolean[6]);
    OptimizationStore.request(runId, true, new boolean[6]);
    assertEquals(2, requests().size());
    OptimizationStore.deleteAll();
    assertEquals(0, requests().size());
    assertEquals(0, suggestionCount());
  }

  @Test
  void aFixedSeedGivesTheSameSuggestionsForTwoRequests() {
    long a = OptimizationStore.request(runId, false, new boolean[6], new SharedRandom(11),
        RunIndex.shared());
    long b = OptimizationStore.request(runId, false, new boolean[6], new SharedRandom(11),
        RunIndex.shared());
    List<Suggestion> first = FtdtManager.getOptimizationRequestSure(a).getSuggestionsList();
    List<Suggestion> second = FtdtManager.getOptimizationRequestSure(b).getSuggestionsList();
    for (int i = 0; i < 3; i++) {
      assertEquals(first.get(i).getGoal(), second.get(i).getGoal());
      assertEquals(first.get(i).getPackageGenerationInterval(),
          second.get(i).getPackageGenerationInterval());
      assertEquals(first.get(i).getMachinePowerMultipliersList(),
          second.get(i).getMachinePowerMultipliersList());
    }
  }

  @Test
  void theIndexLoaderReadsTheStoredRuns() {
    RunIndex fresh = new RunIndex();
    assertEquals(2, RunIndexLoader.load(fresh));
    assertEquals(2, fresh.size());
    assertEquals(0, fresh.get(runId).getGeneratedPackages());
    assertEquals(3.75, fresh.get(runId).getTotalHours(), 1e-9);
    assertEquals(2.6, fresh.get(runId).getVector(0));
    assertEquals(1.1, fresh.get(runId).getVector(1)); // SortingLine01
    assertEquals(1.3, fresh.get(runId).getVector(2)); // ConveyorBelt01
    assertEquals(1.4, fresh.get(runId).getVector(3)); // VacuumGripper01
    assertEquals(1.2, fresh.get(runId).getVector(4)); // VacuumGripper02
  }
}
