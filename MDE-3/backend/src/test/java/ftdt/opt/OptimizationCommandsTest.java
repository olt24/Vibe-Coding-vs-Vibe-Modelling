package ftdt.opt;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.Goal;
import ftdt.OptimizationRequest;
import ftdt.Suggestion;
import ftdt.commands.DiscardRequest;
import ftdt.commands.RequestSuggestions;
import ftdt.service.OptimizationStartup;
import ftdt.sim.RunParameters;
import ftdt.sim.RunResultValues;
import ftdt.sim.RunStore;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The request and discard commands, the start-up clean-up and the run index (SRS OPT-3, AC-9). */
class OptimizationCommandsTest extends FtdtMockTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2026, 3, 1, 12, 0, 0);
  private static final List<Double> MULTIPLIERS = Arrays.asList(0.7, 1.2, 1.4, 1.6, 1.8, 2.0);

  OptimizationCommandsTest() {
    super(ClientSetup.of(0));
  }

  @BeforeEach
  void freshIndex() {
    getBackend().activate();
    RunIndex.instance().clear();
  }

  private static long storeRun(int minute) {
    return RunStore.createRun(new RunParameters(0, 2, 30, 20, 2.3, MULTIPLIERS),
        START.plusMinutes(minute));
  }

  private static RunResultValues results(int generated, double total) {
    List<RunResultValues.MachineValues> machines = new ArrayList<>();
    for (int i = 0; i < 6; i++) {
      machines.add(new RunResultValues.MachineValues(total / 6.0, 0, 10));
    }
    return new RunResultValues(150, generated, 60, 34.4, 1, 1.74, Arrays.asList(36, 34, 16),
        total, new ArrayList<Double>(), machines);
  }

  private static RequestSuggestions request(long runId, boolean fixG) {
    return new RequestSuggestions(runId, fixG, false, false, false, false, false, false);
  }

  private static List<Suggestion> suggestions() {
    List<Suggestion> all = new ArrayList<>();
    for (Suggestion s : FtdtManager.getSuggestionList()) {
      all.add(s);
    }
    return all;
  }

  // ----------------------------------------------------------------- request

  @Test
  void aRequestCreatesOneRequestWithThreeSuggestionsOnePerGoal() {
    long run = storeRun(0);
    assertTrue(request(run, true).doAction().isSuccessful());
    assertEquals(1, FtdtManager.getOptimizationRequestList().size());
    OptimizationRequest r = FtdtManager.getOptimizationRequestList().get(0);
    assertEquals(run, r.getRunId());
    assertTrue(r.isFixG());
    assertFalse(r.isFixMHighBay01());
    assertEquals(3, r.getSuggestionsList().size());
    Set<Goal> goals = new HashSet<>();
    for (Suggestion s : r.getSuggestionsList()) {
      goals.add(s.getGoal());
      assertEquals(r.getGemId(), s.getRequestId(), "a suggestion knows its request");
    }
    assertEquals(new HashSet<>(Arrays.asList(Goal.values())), goals);
    assertEquals(r.getGemId(), FtdtManager.getOptimizationService().getLastRequestId());
  }

  @Test
  void theSingletonNamesTheNewestRequest() {
    long run = storeRun(0);
    assertEquals(0L, FtdtManager.getOptimizationService().getLastRequestId());
    assertTrue(request(run, false).doAction().isSuccessful());
    long first = FtdtManager.getOptimizationService().getLastRequestId();
    assertTrue(request(run, false).doAction().isSuccessful());
    long second = FtdtManager.getOptimizationService().getLastRequestId();
    assertTrue(second > first);
    assertTrue(FtdtManager.optimizationRequestOpt(second).isPresent());
  }

  @Test
  void anUnknownRunLeavesTheSingletonUnchanged() {
    storeRun(0);
    assertFalse(request(999_999L, false).doAction().isSuccessful());
    assertEquals(0L, FtdtManager.getOptimizationService().getLastRequestId());
  }

  @Test
  void withGFixedTheSuggestionsKeepGTAndSpeedAndKeepMInRange() {
    long run = storeRun(0);
    assertTrue(request(run, true).doAction().isSuccessful());
    for (Suggestion s : suggestions()) {
      assertEquals(2.3, s.getPackageGenerationInterval(), 0.0);
      assertEquals(0, s.getSimulationDays());
      assertEquals(2, s.getSimulationHours());
      assertEquals(30, s.getSimulationMinutes());
      assertEquals(20, s.getSpeedMultiplier());
      assertEquals(6, s.getMachinePowerMultipliersList().size());
      for (double m : s.getMachinePowerMultipliersList()) {
        assertTrue(m >= 0.5 && m <= 2.0, "m = " + m);
        assertTrue(Math.abs(m * 10.0 - Math.round(m * 10.0)) < 1e-9, "m = " + m);
      }
    }
  }

  @Test
  void aFixedMachineKeepsTheRunsMultiplierInProcessOrder() {
    long run = storeRun(0);
    // VacuumGripper02 (second in process order) fixed
    assertTrue(new RequestSuggestions(run, true, false, true, false, false, false, false)
        .doAction().isSuccessful());
    for (Suggestion s : suggestions()) {
      assertEquals(1.2, s.getMachinePowerMultipliersList().get(1), 0.0);
    }
  }

  @Test
  void anUnknownRunCreatesNothingAndFails() {
    storeRun(0);
    assertFalse(request(999_999L, false).doAction().isSuccessful());
    assertEquals(0, FtdtManager.getOptimizationRequestList().size());
    assertEquals(0, FtdtManager.getSuggestionList().size());
  }

  @Test
  void everyRequestGetsItsOwnThreeSuggestions() {
    long run = storeRun(0);
    assertTrue(request(run, false).doAction().isSuccessful());
    assertTrue(request(run, true).doAction().isSuccessful());
    assertEquals(2, FtdtManager.getOptimizationRequestList().size());
    assertEquals(6, FtdtManager.getSuggestionList().size());
  }

  // ----------------------------------------------------------------- discard

  @Test
  void discardingDeletesTheSuggestionsAndTheRequest() {
    long run = storeRun(0);
    assertTrue(request(run, false).doAction().isSuccessful());
    assertTrue(request(run, false).doAction().isSuccessful());
    long first = FtdtManager.getOptimizationRequestList().get(0).getGemId();
    assertTrue(new DiscardRequest(first).doAction().isSuccessful());
    assertEquals(1, FtdtManager.getOptimizationRequestList().size());
    assertEquals(3, FtdtManager.getSuggestionList().size(), "only the other request's three");
    assertFalse(FtdtManager.optimizationRequestOpt(first).isPresent());
  }

  @Test
  void discardingAnUnknownRequestIsHarmless() {
    long run = storeRun(0);
    assertTrue(request(run, false).doAction().isSuccessful());
    assertTrue(new DiscardRequest(424_242L).doAction().isSuccessful());
    assertEquals(1, FtdtManager.getOptimizationRequestList().size());
    assertEquals(3, FtdtManager.getSuggestionList().size());
  }

  // ----------------------------------------------------------------- start-up

  @Test
  void theStartUpCleansUpLeftoverRequests() {
    long run = storeRun(0);
    assertTrue(request(run, false).doAction().isSuccessful());
    assertTrue(request(run, true).doAction().isSuccessful());
    new OptimizationStartup().onApplicationReady();
    assertEquals(0, FtdtManager.getOptimizationRequestList().size());
    assertEquals(0, FtdtManager.getSuggestionList().size());
  }

  @Test
  void deleteAllAlsoRemovesStraySuggestionsAndCountsTheRequests() {
    long run = storeRun(0);
    assertTrue(request(run, false).doAction().isSuccessful());
    assertEquals(1, OptimizationStore.deleteAll());
    assertEquals(0, OptimizationStore.deleteAll());
    assertEquals(0, FtdtManager.getSuggestionList().size());
  }

  // ----------------------------------------------------------------- index

  @Test
  void creatingAndFinishingARunUpdatesTheIndex() {
    long id = storeRun(0);
    assertEquals(1, RunIndex.instance().size());
    RunIndex.Entry created = RunIndex.instance().snapshot().get(0);
    assertEquals(id, created.runId);
    assertEquals(0, created.generatedPackages);
    assertEquals(0.0, created.totalEnergy, 0.0);
    assertEquals(2.3, created.vector[0], 0.0);
    assertEquals(2.5, created.tHours, 1e-12);

    RunStore.finishRun(id, results(86, 731.1), START.plusMinutes(5), 4_500_000L);
    assertEquals(1, RunIndex.instance().size());
    RunIndex.Entry finished = RunIndex.instance().snapshot().get(0);
    assertEquals(86, finished.generatedPackages);
    assertEquals(731.1, finished.totalEnergy, 1e-9);
  }

  @Test
  void anUnfinishedRunIsInTheIndexToo() {
    storeRun(0);
    storeRun(1);
    assertEquals(2, RunIndex.instance().size());
  }

  @Test
  void loadingFromTheStoreIndexesEveryStoredRun() {
    long a = storeRun(0);
    long b = storeRun(1);
    long c = storeRun(2);
    RunStore.finishRun(b, results(40, 100.0), START.plusMinutes(5), 1000L);
    RunIndex.instance().clear();
    assertEquals(3, OptimizationStore.loadIndex(RunIndex.instance()));
    assertEquals(3, RunIndex.instance().size());
    int finished = 0;
    for (RunIndex.Entry e : RunIndex.instance().snapshot()) {
      assertTrue(e.runId == a || e.runId == b || e.runId == c);
      if (e.generatedPackages == 40) {
        finished++;
        assertEquals(100.0, e.totalEnergy, 1e-9);
      }
    }
    assertEquals(1, finished);
  }

  @Test
  void theStartUpAlsoLoadsTheIndex() {
    storeRun(0);
    storeRun(1);
    RunIndex.instance().clear();
    new OptimizationStartup().onApplicationReady();
    assertEquals(2, RunIndex.instance().size());
  }

  @Test
  void aRequestUsesTheStoredRunsAsNeighbours() {
    long a = storeRun(0);
    RunStore.finishRun(a, results(60, 300.0), START.plusMinutes(5), 1000L);
    assertTrue(request(a, false).doAction().isSuccessful());
    assertEquals(3, FtdtManager.getSuggestionList().size());
  }
}
