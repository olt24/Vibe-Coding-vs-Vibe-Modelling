package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.OptimizationRequest;
import ftdt.SimulationRun;
import ftdt.SimulationService;
import ftdt.Suggestion;
import ftdt.opt.RunIndex;
import ftdt.sim.RunParameters;
import ftdt.sim.RunStore;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * The suggestions in the run view and the hand-over to the Simulation page (SRS OPT-1, OPT-2,
 * OPT-4, OPT-5): the command runs in the backend context, the page shows the result in the client
 * context. The mock transport cannot load a singleton, so the pages get the backend's instance.
 */
class SuggestionsUiTest extends FtdtMockTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2026, 5, 12, 9, 8, 7);

  private long runId;

  SuggestionsUiTest() {
    super(ClientSetup.of(1));
  }

  @BeforeEach
  void storeARun() {
    getBackend().activate();
    RunIndex.shared().clear();
    runId = RunStore.createRun(new RunParameters(0, 3, 45, 7, 2.6,
        new ArrayList<>(Arrays.asList(1.1, 1.2, 1.3, 1.4, 1.5, 1.6))), START);
    RunStore.createRun(new RunParameters(0, 2, 30, 2, 1.0,
        new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0))), START.plusMinutes(5));
  }

  private RunView openView() {
    getBackend().activate();
    SimulationRun run = FtdtManager.getSimulationRunSure(runId);
    SimulationService service = FtdtManager.getSimulationService();
    getClients(0).activate();
    RunView view = new RunView();
    view.setSimulationService(service);
    view.setRun(run);
    view.init();
    return view;
  }

  private static void request(RunView v, boolean g, boolean sl, boolean vg2, boolean cb,
      boolean vg1, boolean mp, boolean hb) {
    v.requestSuggestions(v.getRun(), g, sl, vg2, cb, vg1, mp, hb).accept(null);
  }

  private static int requestCount() {
    return FtdtManager.getOptimizationRequestList().getIDs().size();
  }

  private static OptimizationRequest onlyRequest() {
    return FtdtManager.getOptimizationRequestSure(
        new ArrayList<>(FtdtManager.getOptimizationRequestList().getIDs()).get(0));
  }

  @Test
  void nothingIsCheckedAndNoSuggestionsShowBeforeARequest() {
    RunView view = openView();
    assertFalse(view.isKeepG());
    assertFalse(view.isKeepMSortingLine01());
    assertFalse(view.isKeepMHighBay01());
    assertEquals(SuggestionLogic.MAX_PACKAGES, view.getSelectedGoal());
    assertFalse(view.hasSuggestions(view.getOptimizationRequests(), view.getRun()));
    assertTrue(view.suggestionParameters(view.getOptimizationRequests(), view.getRun()).isEmpty());
  }

  @Test
  void requestingWithGFixedGivesThreeSuggestionsAndATableWithoutTheGRow() {
    RunView view = openView();
    request(view, true, false, false, false, false, false, false);

    assertEquals(1, requestCount());
    assertEquals(3, onlyRequest().getSuggestionsList().size());
    assertTrue(view.hasSuggestions(view.getOptimizationRequests(), view.getRun()));
    List<String> rows = view.suggestionParameters(view.getOptimizationRequests(), view.getRun());
    assertEquals(6, rows.size());
    assertFalse(rows.contains("g"));
    assertEquals("m SortingLine01", rows.get(0));
    assertEquals("m HighBay01", rows.get(5));
    assertEquals("1.1", view.currentValueOf("m SortingLine01", view.getRun()));
    assertEquals("1.6", view.currentValueOf("m HighBay01", view.getRun()));
    assertEquals("2.6", view.currentValueOf("g", view.getRun()));
    for (Suggestion s : onlyRequest().getSuggestionsList()) {
      assertEquals(2.6, s.getPackageGenerationInterval(), "g is kept in every suggestion");
    }
  }

  @Test
  void aFixedMachineHasNoRowAndAnUnfixedRequestHasSevenRows() {
    RunView view = openView();
    request(view, false, true, false, false, true, false, false);
    List<String> rows = view.suggestionParameters(view.getOptimizationRequests(), view.getRun());
    assertEquals(5, rows.size());
    assertTrue(rows.contains("g"));
    assertFalse(rows.contains("m SortingLine01"));
    assertFalse(rows.contains("m VacuumGripper01"));

    request(view, false, false, false, false, false, false, false);
    assertEquals(7, view.suggestionParameters(view.getOptimizationRequests(), view.getRun())
        .size());
  }

  @Test
  void switchingTheGoalChangesTheShownValuesAndCreatesNoRequest() {
    RunView view = openView();
    request(view, false, false, false, false, false, false, false);
    assertEquals(1, requestCount());
    OptimizationRequest request = onlyRequest();

    String[] goals = {SuggestionLogic.MAX_PACKAGES, SuggestionLogic.MIN_ENERGY_HOUR,
        SuggestionLogic.MIN_ENERGY_PACKAGE};
    Runnable[] switches = {() -> view.selectMostPackages().accept(null),
        () -> view.selectLeastEnergyHour().accept(null),
        () -> view.selectLeastEnergyPackage().accept(null)};
    for (int i = 0; i < 3; i++) {
      switches[i].run();
      assertEquals(goals[i], view.getSelectedGoal());
      Suggestion expected = null;
      for (Suggestion s : request.getSuggestionsList()) {
        if (goals[i].equals(s.getGoal().name())) {
          expected = s;
        }
      }
      for (int p = 0; p < 7; p++) {
        String name = SuggestionLogic.parameterName(p);
        double value = p == 0 ? expected.getPackageGenerationInterval()
            : expected.getMachinePowerMultipliersList().get(p - 1);
        assertEquals(RunListLogic.decimals(value, 1),
            view.suggestedValueOf(name, view.getOptimizationRequests(), view.getRun(),
                view.getSelectedGoal()), goals[i] + " " + name);
      }
      assertEquals(1, requestCount(), "switching goals starts no computation");
    }
  }

  @Test
  void aNewRequestReplacesThePreviousOneAndLeavingThePageLeavesNone() {
    RunView view = openView();
    request(view, false, false, false, false, false, false, false);
    long first = onlyRequest().getGemId();
    request(view, true, false, false, false, false, false, false);
    assertEquals(1, requestCount(), "the previous request was discarded");
    assertNotEquals(first, onlyRequest().getGemId());
    assertEquals(3, FtdtManager.getSuggestionList().getIDs().size());

    getClients(0).activate();
    view.destroy();
    getBackend().activate();
    assertEquals(0, requestCount());
    assertEquals(0, FtdtManager.getSuggestionList().getIDs().size());
  }

  @Test
  void leavingWithoutARequestIsHarmless() {
    RunView view = openView();
    view.destroy();
    assertEquals(0, requestCount());
  }

  @Test
  void theSimulationFormIsPrefilledFromTheSuggestion() {
    RunView view = openView();
    request(view, true, false, false, false, false, false, false);
    Suggestion suggestion = onlyRequest().getSuggestionsList().get(0);

    getBackend().activate();
    SimulationService service = FtdtManager.getSimulationService();
    getClients(0).activate();
    SimulationFromSuggestion page = new SimulationFromSuggestion();
    page.setSimulationService(service);
    page.setSuggestion(suggestion);
    page.init();

    assertEquals("0", page.getDays());
    assertEquals("3", page.getHours());
    assertEquals("45", page.getMinutes());
    assertEquals("7", page.getSpeedMultiplier());
    assertEquals("2.6", page.getPackageGenerationInterval());
    List<Double> m = suggestion.getMachinePowerMultipliersList();
    assertEquals(RunListLogic.decimals(m.get(0), 1), page.getMSortingLine01());
    assertEquals(RunListLogic.decimals(m.get(1), 1), page.getMVacuumGripper02());
    assertEquals(RunListLogic.decimals(m.get(2), 1), page.getMConveyorBelt01());
    assertEquals(RunListLogic.decimals(m.get(3), 1), page.getMVacuumGripper01());
    assertEquals(RunListLogic.decimals(m.get(4), 1), page.getMMultiProcessing01());
    assertEquals(RunListLogic.decimals(m.get(5), 1), page.getMHighBay01());
    assertFalse(page.startDisabled(page.getSimulationService(), page.getDays(), page.getHours(),
        page.getMinutes(), page.getSpeedMultiplier(), page.getPackageGenerationInterval(),
        page.getMSortingLine01(), page.getMVacuumGripper02(), page.getMConveyorBelt01(),
        page.getMVacuumGripper01(), page.getMMultiProcessing01(), page.getMHighBay01()),
        "Start works with the suggested values");
  }
}
