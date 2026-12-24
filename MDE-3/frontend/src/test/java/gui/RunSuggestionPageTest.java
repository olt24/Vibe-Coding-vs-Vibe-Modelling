package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.Goal;
import ftdt.OptimizationRequest;
import ftdt.Suggestion;
import ftdt.sim.RunParameters;
import ftdt.sim.RunResultValues;
import ftdt.sim.RunStore;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The suggestions on the results page and their hand-over to the Simulation page (SRS OPT-1 to OPT-5, AC-9). */
class RunSuggestionPageTest extends FtdtMockTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2026, 3, 1, 12, 0, 0);
  private static final List<Double> CURRENT = Arrays.asList(1.0, 1.1, 1.2, 1.3, 1.4, 1.5);

  RunSuggestionPageTest() {
    super(ClientSetup.of(1));
  }

  @BeforeEach
  void freshIndex() {
    getBackend().activate();
    ftdt.opt.RunIndex.instance().clear();
    ftdt.sim.RunController.instance().reset();
  }

  @AfterEach
  void cleanUp() {
    getBackend().activate();
    ftdt.sim.RunController.instance().stop();
    ftdt.MockSingletons.disable();
  }

  /** Stores finished runs; the first one is the run of the page. Returns its id. */
  private long storeRuns(int count) {
    getBackend().activate();
    long first = 0;
    for (int i = 0; i < count; i++) {
      List<Double> m = i == 0 ? CURRENT
          : Arrays.asList(0.5 + 0.1 * i, 1.0, 1.5, 0.6, 2.0, 1.0 + 0.05 * i);
      long id = RunStore.createRun(new RunParameters(0, 2, 30, 20, 1.5 + 0.2 * i, m),
          START.plusMinutes(i));
      List<RunResultValues.MachineValues> machines = new ArrayList<>();
      for (int k = 0; k < 6; k++) {
        machines.add(new RunResultValues.MachineValues(10.0 + i, 0, 100));
      }
      RunStore.finishRun(id, new RunResultValues(150, 40 + 7 * i, 60, 34.4, 1, 1.74,
          Arrays.asList(36, 34, 16), 100.0 + 13 * i, new ArrayList<Double>(), machines),
          START.plusMinutes(i + 5), 1000L);
      if (i == 0) {
        first = id;
      }
    }
    getClients(0).activate();
    return first;
  }

  private RunView openPage(long id) {
    getBackend().activate();
    FtdtManager.getSimulationService();
    FtdtManager.getOptimizationService();
    getClients(0).activate();
    ftdt.MockSingletons.loadSimulationServiceForClient();
    ftdt.MockSingletons.loadOptimizationServiceForClient();
    RunView page = new RunView();
    page.gui_RunView_run_RoutingId = (int) id;
    page.init();
    return page;
  }

  private static int requestCount() {
    return FtdtManager.getOptimizationRequestList().size();
  }

  private static Suggestion suggestionOf(Goal goal) {
    for (Suggestion s : FtdtManager.getSuggestionList()) {
      if (s.getGoal() == goal) {
        return s;
      }
    }
    return null;
  }

  // ----------------------------------------------------------------- the section

  @Test
  void theSectionStartsWithUncheckedBoxesAndNoSuggestion() {
    RunView page = openPage(storeRuns(1));
    assertFalse(page.isKeepG());
    assertFalse(page.isKeepSortingLine01());
    assertFalse(page.isKeepVacuumGripper02());
    assertFalse(page.isKeepConveyorBelt01());
    assertFalse(page.isKeepVacuumGripper01());
    assertFalse(page.isKeepMultiProcessing01());
    assertFalse(page.isKeepHighBay01());
    assertFalse(page.hasSuggestions());
    assertEquals("No suggestions yet.", page.getSuggestStatusText());
    assertEquals(0, page.getSuggestionParameters().size());
    assertEquals(0, requestCount());
  }

  @Test
  void aRequestWithGFixedGivesThreeSuggestionsAndATableWithoutG() {
    long run = storeRuns(8);
    RunView page = openPage(run);
    page.setKeepG(true);
    page.runRequest();
    assertEquals(1, requestCount());
    OptimizationRequest request = FtdtManager.getOptimizationRequestList().get(0);
    assertTrue(request.isFixG());
    assertEquals(3, request.getSuggestionsList().size());
    assertTrue(page.hasSuggestions());
    assertEquals("Suggestions for this run:", page.getSuggestStatusText());
    List<String> names = page.getSuggestionParameters();
    assertEquals(6, names.size());
    assertFalse(names.contains("Package generation interval g"));
    assertEquals("SortingLine01 multiplier m", names.get(0));
    assertEquals("1.0", page.getSuggestionCell(names.get(0), 1));
  }

  @Test
  void withNothingFixedTheTableHasSevenRowsGFirst() {
    RunView page = openPage(storeRuns(8));
    page.runRequest();
    List<String> names = page.getSuggestionParameters();
    assertEquals(7, names.size());
    assertEquals("Package generation interval g", names.get(0));
    assertEquals("1.5", page.getSuggestionCell(names.get(0), 1));
  }

  @Test
  void aFixedMachineIsLeftOutOfTheTable() {
    RunView page = openPage(storeRuns(8));
    page.setKeepVacuumGripper02(true);
    page.runRequest();
    List<String> names = page.getSuggestionParameters();
    assertEquals(6, names.size());
    assertFalse(names.contains("VacuumGripper02 multiplier m"));
  }

  @Test
  void theSuggestionsKeepTheRunsTAndSpeed() {
    RunView page = openPage(storeRuns(8));
    page.setKeepG(true);
    page.runRequest();
    for (Suggestion s : FtdtManager.getSuggestionList()) {
      assertEquals(1.5, s.getPackageGenerationInterval(), 0.0);
      assertEquals(2, s.getSimulationHours());
      assertEquals(30, s.getSimulationMinutes());
      assertEquals(20, s.getSpeedMultiplier());
    }
  }

  // ----------------------------------------------------------------- goals

  @Test
  void switchingTheGoalShowsTheValuesOfThatSuggestionAndCreatesNothing() {
    RunView page = openPage(storeRuns(8));
    page.runRequest();
    assertEquals(0, page.getSelectedGoal());
    assertEquals("Goal: Most packages per hour", page.getGoalText());
    assertEquals(1, requestCount());
    int suggestionsBefore = FtdtManager.getSuggestionList().size();

    Goal[] goals = {Goal.MAX_PACKAGES_PER_HOUR, Goal.MIN_ENERGY_PER_HOUR,
        Goal.MIN_ENERGY_PER_PACKAGE};
    String[] labels = {"Most packages per hour", "Least energy per hour",
        "Least energy per package"};
    for (int g = 2; g >= 0; g--) {
      if (g == 2) {
        page.chooseGoal2().accept(null);
      } else if (g == 1) {
        page.chooseGoal1().accept(null);
      } else {
        page.chooseGoal0().accept(null);
      }
      assertEquals(g, page.getSelectedGoal());
      assertEquals("Goal: " + labels[g], page.getGoalText());
      Suggestion s = suggestionOf(goals[g]);
      assertNotNull(s);
      assertEquals(SimulationFormRules.oneDecimal(s.getPackageGenerationInterval()),
          page.getSuggestionCell("Package generation interval g", 2));
      assertEquals(SimulationFormRules.oneDecimal(s.getMachinePowerMultipliersList().get(3)),
          page.getSuggestionCell("VacuumGripper01 multiplier m", 2));
    }
    assertEquals(1, requestCount(), "switching creates no request");
    assertEquals(suggestionsBefore, FtdtManager.getSuggestionList().size());
  }

  // ----------------------------------------------------------------- replace, leave, hand over

  @Test
  void aSecondRequestReplacesTheFirst() {
    RunView page = openPage(storeRuns(3));
    page.runRequest();
    long first = page.getRequestId();
    assertTrue(first != 0L);
    page.runRequest();
    assertTrue(page.hasSuggestions(), "the page shows the new request");
    assertTrue(page.getRequestId() != first, "and holds its ID");
    getBackend().activate();
    assertEquals(1, requestCount());
    assertEquals(3, FtdtManager.getSuggestionList().size());
    assertFalse(FtdtManager.optimizationRequestOpt(first).isPresent());
    assertTrue(FtdtManager.getOptimizationRequestList().get(0).getGemId() != first);
    getClients(0).activate();
  }

  @Test
  void leavingThePageLeavesNoRequestBehind() {
    RunView page = openPage(storeRuns(3));
    page.runRequest();
    assertEquals(1, requestCount());
    page.destroy();
    assertEquals(0, requestCount());
    assertEquals(0, FtdtManager.getSuggestionList().size());
    assertFalse(page.hasSuggestions());
  }

  @Test
  void leavingAPageWithoutARequestDoesNothing() {
    RunView page = openPage(storeRuns(1));
    page.destroy();
    assertEquals(0, requestCount());
  }

  @Test
  void useTheseValuesOpensTheSimulationPageForTheShownSuggestionAndKeepsTheRequest() {
    RunView page = openPage(storeRuns(8));
    page.runRequest();
    page.chooseGoal1().accept(null);
    long id = suggestionOf(Goal.MIN_ENERGY_PER_HOUR).getGemId();
    page.useValues().accept(null);
    assertEquals("/gui/SimulationFromSuggestion/" + id, page.getLastRoute());
    page.destroy();
    assertEquals(1, requestCount(), "the Simulation page deletes it after the read");
  }

  @Test
  void useTheseValuesDoesNothingWithoutSuggestions() {
    RunView page = openPage(storeRuns(1));
    page.useValues().accept(null);
    assertEquals("", page.getLastRoute());
  }

  // ----------------------------------------------------------------- the Simulation page

  private SimulationFromSuggestion openSimulation(long suggestionId) {
    getBackend().activate();
    FtdtManager.getSimulationService();
    FtdtManager.getOptimizationService();
    getClients(0).activate();
    ftdt.MockSingletons.loadSimulationServiceForClient();
    ftdt.MockSingletons.loadOptimizationServiceForClient();
    SimulationFromSuggestion page = new SimulationFromSuggestion();
    page.gui_SimulationFromSuggestion_suggestion_RoutingId = (int) suggestionId;
    page.init();
    return page;
  }

  @Test
  void theSimulationFormIsPrefilledFromTheSuggestionAndTheRequestIsDeleted() {
    RunView view = openPage(storeRuns(8));
    view.setKeepG(true);
    view.runRequest();
    Suggestion s = suggestionOf(Goal.MAX_PACKAGES_PER_HOUR);
    List<Double> m = new ArrayList<Double>(s.getMachinePowerMultipliersList());
    long id = s.getGemId();

    SimulationFromSuggestion page = openSimulation(id);
    assertEquals("0", page.getDaysEntry());
    assertEquals("2", page.getHoursEntry());
    assertEquals("30", page.getMinutesEntry());
    assertEquals("20", page.getSpeedEntry());
    assertEquals("1.5", page.getIntervalEntry());
    assertEquals(SimulationFormRules.oneDecimal(m.get(0)), page.getSortingLine01Entry());
    assertEquals(SimulationFormRules.oneDecimal(m.get(1)), page.getVacuumGripper02Entry());
    assertEquals(SimulationFormRules.oneDecimal(m.get(2)), page.getConveyorBelt01Entry());
    assertEquals(SimulationFormRules.oneDecimal(m.get(3)), page.getVacuumGripper01Entry());
    assertEquals(SimulationFormRules.oneDecimal(m.get(4)), page.getMultiProcessing01Entry());
    assertEquals(SimulationFormRules.oneDecimal(m.get(5)), page.getHighBay01Entry());
    assertEquals("Values of the suggestion for the goal: Most packages per hour",
        page.getSuggestionText());
    assertNull(page.findError());
    assertEquals(0, requestCount(), "the request was deleted after the values were read");
    assertEquals(0, FtdtManager.getSuggestionList().size());
  }

  private static void assertNull(Object value) {
    org.junit.jupiter.api.Assertions.assertNull(value);
  }

  @Test
  void startWorksFromThePrefilledPage() {
    RunView view = openPage(storeRuns(8));
    view.runRequest();
    long id = suggestionOf(Goal.MIN_ENERGY_PER_PACKAGE).getGemId();
    SimulationFromSuggestion page = openSimulation(id);
    assertFalse(page.isStartDisabled());
    page.startRun().accept(null);
    getClients(0).activate();
    assertTrue(page.isRunActive());
    assertTrue(page.isStopDisabled() == false);
  }

  @Test
  void anUnknownSuggestionLeavesTheDefaultsAndSaysSo() {
    storeRuns(1);
    SimulationFromSuggestion page = openSimulation(987_654L);
    assertEquals("Suggestion not found", page.getSuggestionText());
    assertEquals("0", page.getDaysEntry());
    assertEquals("2", page.getHoursEntry());
    assertEquals("30", page.getMinutesEntry());
    assertEquals("2", page.getSpeedEntry());
    assertEquals("1.0", page.getIntervalEntry());
    assertEquals("1.0", page.getHighBay01Entry());
    assertFalse(page.isStartDisabled());
  }
}
