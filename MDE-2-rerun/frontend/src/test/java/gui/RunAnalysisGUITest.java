package gui;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import ftdt.SimulationService;
import ftdt.sim.MachineTotals;
import ftdt.sim.RunParameters;
import ftdt.sim.RunStore;
import ftdt.sim.RunTotals;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/*
 * The run list, the run view and the offer of the results. Guard 2 of the list is "Show more"; of
 * the view guard 1 is "not found", guard 2 the run, guard 3 the running notice and guard 14 the
 * results; guard 2 of the banner is the offer.
 */
class RunAnalysisGUITest extends FtdtMockTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2025, 5, 2, 9, 5, 3);
  private static final List<String> MACHINES = List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01");

  RunAnalysisGUITest() {
    super(ClientSetup.of(1));
  }

  @BeforeEach
  void nothingRemembered() {
    ResultsOffer.forget();
    RunNavigation.lastOpened = 0;
  }

  private SimulationService backendService() {
    getBackend().activate();
    return FtdtManager.getSimulationService();
  }

  private long createRun(int speed, List<Double> multipliers, int minute) {
    getBackend().activate();
    return RunStore.createRun(new RunParameters(0, 2, 30, speed, 1.0, multipliers), START.plusMinutes(minute))
        .getGemId();
  }

  private long createRun(int minute) {
    return createRun(2, Collections.nCopies(6, 1.0), minute);
  }

  private void finish(long runId, int generated, long realMillis) {
    List<MachineTotals> machines = new ArrayList<>();
    for (int i = 0; i < MACHINES.size(); i++) {
      machines.add(new MachineTotals(MACHINES.get(i), 10.5 + i, i, 100 + i));
    }
    getBackend().activate();
    RunStore.finishRun(runId, new RunTotals(150, generated, 60, 14.4, 1, 4.1667, List.of(20, 16), 293.4,
        List.of(200.0, 93.4), List.of(1.0, 2.0), machines), START.plusHours(1), realMillis);
  }

  private RunList openList() {
    backendService();
    getClients(0).activate();
    RunList page = new RunList();
    page.init();
    return page;
  }

  private RunView openView(long runId) {
    backendService();
    getClients(0).activate();
    RunView page = new RunView();
    page.gui_RunView_run_RoutingId = (int) runId;
    page.init();
    return page;
  }

  private static List<SimulationRun> rows(RunList page) {
    page.getCountTextValue();
    List<SimulationRun> rows = new ArrayList<>();
    for (SimulationRun shown : page.getIt1Iterable()) {
      rows.add(shown);
    }
    return rows;
  }

  private static List<String> names(RunList page) {
    List<String> names = new ArrayList<>();
    for (SimulationRun shown : rows(page)) {
      names.add(page.getOpenButtonLabel(shown));
    }
    return names;
  }

  private static List<String> parameters(RunView page) {
    List<String> lines = new ArrayList<>();
    for (String line : page.getIt4Iterable()) {
      lines.add(line);
    }
    return lines;
  }

  private static List<String> results(RunView page) {
    List<String> lines = new ArrayList<>();
    for (String line : page.getIt15Iterable()) {
      lines.add(line);
    }
    return lines;
  }

  @Test
  void listsTheRunsNewestFirstWithTheirSummary() {
    long first = createRun(0);
    long second = createRun(2, List.of(1.0, 1.0, 1.0, 2.0, 1.0, 1.0), 1);
    createRun(500, List.of(0.5, 1.0, 1.0, 2.0, 1.0, 1.5), 2);
    finish(first, 36, 150_400L);
    finish(second, 36, 3_723_000L);

    RunList page = openList();

    assertEquals(List.of("Run 2025-05-02 09:07:03", "Run 2025-05-02 09:06:03", "Run 2025-05-02 09:05:03"),
        names(page));
    List<SimulationRun> rows = rows(page);
    assertEquals("s = 500, g = 1.0, 3 machines with m ≠ 1.0", page.getRowSummaryValue(rows.get(0)));
    assertEquals("s = 2, g = 1.0, 1 machines with m ≠ 1.0", page.getRowSummaryValue(rows.get(1)));
    assertEquals("s = 2, g = 1.0, 0 machines with m ≠ 1.0", page.getRowSummaryValue(rows.get(2)));
    assertEquals("2025-05-02 09:07:03", page.getRowStartValue(rows.get(0)));
    assertEquals("running", page.getRowDurationValue(rows.get(0)));
    assertEquals("1 h 2 min 3 s", page.getRowDurationValue(rows.get(1)));
    assertEquals("2 min 30 s", page.getRowDurationValue(rows.get(2)));
    assertEquals("Newest runs shown: 3", page.getCountTextValue());
    assertFalse(page.getGuard2Condition(), "no older runs");
  }

  @Test
  void saysThatThereAreNoRuns() {
    RunList page = openList();

    assertEquals(List.of(), names(page));
    assertEquals("No stored runs", page.getCountTextValue());
    assertFalse(page.getGuard2Condition());
  }

  @Test
  void showsFiftyRunsAndMoreOnRequest() {
    for (int i = 0; i < 60; i++) {
      createRun(i);
    }
    RunList page = openList();
    assertEquals(50, rows(page).size());
    assertEquals("Run 2025-05-02 10:04:03", names(page).get(0));
    assertTrue(page.getGuard2Condition(), "older runs");

    page.showMore().accept(null);

    assertEquals(60, rows(page).size());
    assertEquals("Run 2025-05-02 09:05:03", names(page).get(59));
    assertFalse(page.getGuard2Condition(), "no older runs");
  }

  @Test
  void aRunThatStartsAppearsInTheOpenList() {
    createRun(0);
    RunList page = openList();
    assertEquals(1, rows(page).size());

    long started = createRun(1);
    backendService().setActiveRunId(started);
    getClients(0).activate();

    assertEquals(List.of("Run 2025-05-02 09:06:03", "Run 2025-05-02 09:05:03"), names(page));
  }

  @Test
  void theListShowsWhenTheActiveRunHasEnded() {
    long run = createRun(0);
    backendService().setActiveRunId(run);
    RunList page = openList();
    assertEquals("running", page.getRowDurationValue(rows(page).get(0)));

    finish(run, 36, 90_000L);
    backendRunEnds(run);
    getClients(0).activate();

    assertEquals("1 min 30 s", page.getRowDurationValue(rows(page).get(0)));
  }

  @Test
  void selectingARunOpensItsViewWithItsParameters() {
    long wanted = createRun(2, List.of(1.0, 0.5, 1.0, 2.0, 1.0, 1.5), 0);
    createRun(1);
    RunList page = openList();

    page.openRun(rows(page).get(1)).accept(null);

    assertEquals(wanted, RunNavigation.lastOpened);
    RunView view = openView(RunNavigation.lastOpened);
    assertFalse(view.getGuard1Condition(), "found");
    assertTrue(view.getGuard2Condition());
    assertEquals(List.of("Simulated duration T: 150 min", "speedMultiplier s: 2",
        "packageGenerationInterval g: 1.0 min", "m SortingLine01: 1.0", "m VacuumGripper02: 0.5",
        "m ConveyorBelt01: 1.0", "m VacuumGripper01: 2.0", "m MultiProcessing01: 1.0", "m HighBay01: 1.5"),
        parameters(view));
  }

  @Test
  void showsEveryStoredResultOfAFinishedRun() {
    long run = createRun(0);
    finish(run, 36, 1000);

    RunView view = openView(run);

    assertFalse(view.getGuard3Condition(), "not running");
    assertTrue(view.getGuard14Condition(), "results");
    assertEquals(List.of("expectedPackages: 150", "generatedPackages: 36", "estimatedThroughput: 60 packages/h",
        "realThroughput: 14.40 packages/h", "estimatedTimePerPackage: 1 min", "realTimePerPackage: 4.17 min",
        "packagesPerHour: h0: 20, h1: 16", "totalEnergy: 293.40 Wh", "energyPerPackage: 8.15 Wh"),
        results(view));
    List<String> machines = new ArrayList<>();
    view.getIt23Iterable().forEach(m -> machines.add(String.join(" | ", view.getCellMachineValue(m),
        view.getCellEnergyValue(m), view.getCellOverheatingValue(m), view.getCellStepsValue(m))));
    assertEquals(6, machines.size());
    assertEquals("SortingLine01 | 10.50 | 0 | 100", machines.get(0));
    assertEquals("HighBay01 | 15.50 | 5 | 105", machines.get(5));
  }

  @Test
  void aRunWithoutPackagesHasNoEnergyPerPackage() {
    long run = createRun(0);
    finish(run, 0, 1000);

    assertTrue(results(openView(run)).contains("energyPerPackage: 0.00 Wh"));
  }

  @Test
  void aRunningRunSaysSoAndShowsItsResultsOnceItHasEnded() {
    long run = createRun(0);
    RunView view = openView(run);
    assertTrue(view.getGuard3Condition(), "running notice");
    assertEquals("This run is still running.", view.getRunningNoticeValue());
    assertFalse(view.getGuard14Condition(), "no results yet");

    finish(run, 36, 1000);
    getClients(0).activate();

    assertFalse(view.getGuard3Condition());
    assertTrue(view.getGuard14Condition());
    assertTrue(results(view).contains("generatedPackages: 36"));
    assertTrue(results(view).contains("packagesPerHour: h0: 20, h1: 16"));
    List<String> energies = new ArrayList<>();
    view.getIt23Iterable().forEach(m -> energies.add(view.getCellEnergyValue(m)));
    assertEquals("10.50", energies.get(0));
  }

  @Test
  void anUnknownRunIsReported() {
    createRun(0);

    RunView view = openView(999_999);

    assertTrue(view.getGuard1Condition(), "not found");
    assertEquals("Run not found", view.getNotFoundValue());
    assertFalse(view.getGuard2Condition(), "no run shown");
  }

  private void backendRunActive(long runId) {
    SimulationService service = backendService();
    service.setActiveRunId(runId);
    service.setRunActive(true);
  }

  private void backendRunEnds(long runId) {
    SimulationService service = backendService();
    service.setRunActive(false);
    service.setActiveRunId(0L);
    service.setLastEndedRunId(runId);
  }

  private RunBanner banner() {
    getClients(0).activate();
    RunBanner banner = new RunBanner();
    banner.init();
    return banner;
  }

  @Test
  void theBannerButtonOpensTheEndedRun() {
    backendRunEnds(7);
    RunBanner banner = banner();
    assertTrue(banner.getGuard1Condition(), "ended run");

    banner.openResultsButtonLeftClick(null);

    assertEquals(7, RunNavigation.lastOpened);
  }

  @Test
  void offersTheResultsWhenARunEndsAndOnlyOnce() {
    backendRunActive(7);
    RunBanner banner = banner();
    assertFalse(banner.getGuard2Condition(), "still running");

    backendRunEnds(7);
    getClients(0).activate();
    assertTrue(banner.getGuard2Condition(), "offered");
    assertEquals("Run 7 has ended. Open its results?", banner.getOfferTextValue());
    assertTrue(banner().getGuard2Condition(), "still offered on the next page");

    banner.offerCloseButtonLeftClick(null);

    assertFalse(banner.getGuard2Condition());
    assertFalse(banner().getGuard2Condition());
    assertEquals(0, RunNavigation.lastOpened);
  }

  @Test
  void acceptingTheOfferOpensTheResults() {
    backendRunActive(8);
    RunBanner banner = banner();
    backendRunEnds(8);
    getClients(0).activate();

    banner.offerOpenButtonLeftClick(null);

    assertEquals(8, RunNavigation.lastOpened);
    assertFalse(banner.getGuard2Condition());
  }

  @Test
  void offersNothingForARunThatEndedBefore() {
    backendRunEnds(7);

    assertFalse(banner().getGuard2Condition());
  }
}
