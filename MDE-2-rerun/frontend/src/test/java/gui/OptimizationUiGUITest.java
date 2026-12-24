package gui;

import ftdt.FtdtManager;
import ftdt.Goal;
import ftdt.OptimizationRequest;
import ftdt.SimulationRun;
import ftdt.SimulationService;
import ftdt.Suggestion;
import ftdt.opt.RunIndex;
import ftdt.sim.RunController;
import ftdt.sim.RunParameters;
import ftdt.sim.RunStore;
import ftdt.sim.SharedRandom;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/*
 * Suggestions in the run view and their way to the simulation page. Guard 5 of the view are the
 * suggestions, guard 6 their table, guard 13 the note that everything is fixed; iteration 11 are
 * the rows of the table.
 */
class OptimizationUiGUITest extends FtdtMockTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2025, 5, 2, 9, 5, 3);
  private static final List<Double> MULTIPLIERS = List.of(1.0, 0.7, 1.3, 1.9, 0.5, 2.0);
  private static final List<String> MACHINES = List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01");

  OptimizationUiGUITest() {
    super(ClientSetup.of(1));
  }

  @BeforeEach
  void startTheBackend() {
    // the index belongs to the application, which the tests share
    RunIndex.shared().clear();
    SuggestionPrefill.take();
    RunController.use(new RunController(() -> 0, LocalDateTime::now, new SharedRandom(7)));
    getBackend().activate();
    FtdtManager.getSimulationService();
  }

  @AfterEach
  void restore() {
    RunController.use(null);
  }

  private long createRun(int minute) {
    getBackend().activate();
    return RunStore.createRun(new RunParameters(1, 2, 30, 7, 2.7, MULTIPLIERS), START.plusMinutes(minute))
        .getGemId();
  }

  private RunView openView(long runId) {
    getClients(0).activate();
    RunView page = new RunView();
    page.gui_RunView_run_RoutingId = (int) runId;
    page.init();
    return page;
  }

  private void request(RunView page) {
    getClients(0).activate();
    page.suggestButtonLeftClick(null);
  }

  private List<OptimizationRequest> requests() {
    getBackend().activate();
    return new ArrayList<>(FtdtManager.getOptimizationRequestList());
  }

  private Suggestion stored(Goal goal) {
    getBackend().activate();
    return FtdtManager.getSuggestionList().stream().filter(s -> s.getGoal() == goal).findFirst().orElseThrow();
  }

  private List<String> rows(RunView page) {
    getClients(0).activate();
    List<String> rows = new ArrayList<>();
    if (page.getGuard5Condition() && page.getGuard6Condition()) {
      for (String free : page.getIt11Iterable()) {
        rows.add(page.getCellFreeValue(free) + " | " + page.getCellCurrentValue(free) + " | "
            + page.getCellSuggestedValue(free));
      }
    }
    return rows;
  }

  private static List<String> parameters(List<String> rows) {
    List<String> parameters = new ArrayList<>();
    rows.forEach(row -> parameters.add(row.substring(0, row.indexOf(" |"))));
    return parameters;
  }

  private static List<String> entries(Simulation page) {
    return List.of(page.getParameterFormSimulationDays(), page.getParameterFormSimulationHours(),
        page.getParameterFormSimulationMinutes(), page.getParameterFormSpeedMultiplier(),
        page.getParameterFormPackageGenerationInterval(), page.getParameterFormMSortingLine01(),
        page.getParameterFormMVacuumGripper02(), page.getParameterFormMConveyorBelt01(),
        page.getParameterFormMVacuumGripper01(), page.getParameterFormMMultiProcessing01(),
        page.getParameterFormMHighBay01());
  }

  private Simulation openSimulation() {
    getClients(0).activate();
    Simulation page = new Simulation();
    page.init();
    return page;
  }

  @Test
  void nothingIsTickedAndNothingShownBeforeARequest() {
    RunView page = openView(createRun(0));

    assertFalse(page.getCheckGChecked() || page.getCheckSortingLine01Checked() || page.getCheckHighBay01Checked());
    assertFalse(page.getGuard5Condition());
    assertEquals(List.of(), requests());
  }

  @Test
  void showsCurrentAndSuggestedValuesOfWhatIsNotFixed() {
    long run = createRun(0);
    RunView page = openView(run);
    page.setCheckGChecked(true);

    request(page);

    assertEquals(1, requests().size());
    assertEquals(3, FtdtManager.getSuggestionList().size());
    FtdtManager.getSuggestionList().forEach(s -> assertEquals(2.7, s.getPackageGenerationInterval()));
    Suggestion most = stored(Goal.MAX_PACKAGES_PER_HOUR);
    List<Double> suggested = new ArrayList<>(most.getMachinePowerMultipliersList());
    List<String> rows = rows(page);
    assertEquals(MACHINES, parameters(rows), "no row for g");
    for (int machine = 0; machine < 6; machine++) {
      assertEquals(MACHINES.get(machine) + " | " + MULTIPLIERS.get(machine) + " | " + suggested.get(machine),
          rows.get(machine));
    }
    assertEquals("Suggestion for the most packages per hour", page.getGoalTextValue());
  }

  @Test
  void anotherGoalShowsItsSuggestionWithoutAnotherRequest() {
    RunView page = openView(createRun(0));
    request(page);
    // told apart: with a single stored run all three goals suggest the same candidate
    stored(Goal.MIN_ENERGY_PER_HOUR).setPackageGenerationInterval(4.4);
    stored(Goal.MIN_ENERGY_PER_PACKAGE).setPackageGenerationInterval(3.3);
    stored(Goal.MAX_PACKAGES_PER_HOUR).setPackageGenerationInterval(1.1);
    long request = requests().get(0).getGemId();

    assertEquals("g | 2.7 | 1.1", rows(page).get(0));
    page.energyButtonLeftClick(null);
    assertEquals("g | 2.7 | 4.4", rows(page).get(0));
    assertEquals("Suggestion for the least energy per hour", page.getGoalTextValue());
    page.perPackageButtonLeftClick(null);
    assertEquals("g | 2.7 | 3.3", rows(page).get(0));
    page.packagesButtonLeftClick(null);
    assertEquals("g | 2.7 | 1.1", rows(page).get(0));

    assertEquals(1, requests().size());
    assertEquals(request, requests().get(0).getGemId());
  }

  @Test
  void theTableFollowsTheChoicesOfTheRequest() {
    RunView page = openView(createRun(0));
    page.setCheckGChecked(true);
    page.setCheckConveyorBelt01Checked(true);
    request(page);

    page.setCheckGChecked(false);
    page.setCheckHighBay01Checked(true);

    assertEquals(List.of("SortingLine01", "VacuumGripper02", "VacuumGripper01", "MultiProcessing01", "HighBay01"),
        parameters(rows(page)));
  }

  @Test
  void saysThatThereIsNothingToChangeWhenEverythingIsFixed() {
    RunView page = openView(createRun(0));
    page.setCheckGChecked(true);
    page.setCheckSortingLine01Checked(true);
    page.setCheckVacuumGripper02Checked(true);
    page.setCheckConveyorBelt01Checked(true);
    page.setCheckVacuumGripper01Checked(true);
    page.setCheckMultiProcessing01Checked(true);
    page.setCheckHighBay01Checked(true);

    request(page);

    assertFalse(page.getGuard6Condition(), "no table");
    assertTrue(page.getGuard13Condition());
    assertEquals("Everything is kept fixed: there is nothing to change.", page.getNothingTextValue());
  }

  @Test
  void usingTheValuesFillsTheSimulationPageFromWhereARunStarts() {
    long run = createRun(0);
    RunView page = openView(run);
    request(page);
    Suggestion energy = stored(Goal.MIN_ENERGY_PER_HOUR);
    energy.setPackageGenerationInterval(4.4);
    List<Double> suggested = new ArrayList<>(energy.getMachinePowerMultipliersList());
    getClients(0).activate();
    page.energyButtonLeftClick(null);

    page.useButtonLeftClick(null);
    page.destroy();
    Simulation simulation = openSimulation();

    List<String> expected = new ArrayList<>(List.of("1", "2", "30", "7", "4.4"));
    suggested.forEach(multiplier -> expected.add(String.valueOf(multiplier)));
    assertEquals(expected, entries(simulation));
    assertEquals(List.of(), requests(), "the view was left");

    getClients(0).activate();
    simulation.startSimulation().accept(null);

    getBackend().activate();
    SimulationService service = FtdtManager.getSimulationService();
    assertTrue(service.isRunActive(), service.getStatusMessage());
    SimulationRun started = FtdtManager.getSimulationRunSure(service.getActiveRunId());
    assertEquals(4.4, started.getParams().getPackageGenerationInterval());
    assertEquals(7, started.getParams().getSpeedMultiplier());
    assertEquals(suggested, new ArrayList<>(started.getParams().getMachinePowerMultipliersList()));
    RunController.shared().stop();

    // taken over once
    assertEquals(List.of("0", "2", "30", "2", "1.0", "1.0", "1.0", "1.0", "1.0", "1.0", "1.0"),
        entries(openSimulation()));
  }

  @Test
  void leavingTheViewLeavesNoRequest() {
    RunView page = openView(createRun(0));
    request(page);
    assertEquals(1, requests().size());

    getClients(0).activate();
    page.destroy();

    assertEquals(List.of(), requests());
    assertTrue(FtdtManager.getSuggestionList().isEmpty());
  }

  @Test
  void anAnswerThatArrivesAfterLeavingIsDiscarded() {
    RunView page = openView(createRun(0));
    getClients(0).activate();
    page.destroy();

    request(page);

    assertEquals(List.of(), requests());
  }

  @Test
  void askingAgainKeepsOnlyTheNewRequest() {
    RunView page = openView(createRun(0));
    request(page);
    long first = requests().get(0).getGemId();

    request(page);

    assertEquals(1, requests().size());
    assertTrue(requests().get(0).getGemId() != first);
    assertEquals(3, FtdtManager.getSuggestionList().size());
  }

  @Test
  void showingAnotherRunDiscardsTheRequest() {
    long first = createRun(0);
    long second = createRun(1);
    RunView page = openView(first);
    request(page);

    getClients(0).activate();
    page.gui_RunView_run_RoutingId = (int) second;
    page.initRun();

    assertEquals(List.of(), requests());
    assertFalse(page.getGuard5Condition());
  }
}
