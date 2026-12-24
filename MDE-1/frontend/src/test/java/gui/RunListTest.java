package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import ftdt.SimulationService;
import ftdt.sim.RunParameters;
import ftdt.sim.RunStore;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * The run list, the run view and the offer of the banner (SRS ANA-1, ANA-3, SIM-10): runs are
 * stored in the backend context and shown in the client context.
 *
 * <p>The mock transport cannot load a singleton, so the pages get the backend's instance.
 */
class RunListTest extends FtdtMockTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2026, 5, 12, 9, 8, 7);

  RunListTest() {
    super(ClientSetup.of(1));
  }

  private static List<Double> multipliers(double vg1) {
    return new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, vg1, 1.0, 1.0));
  }

  /** Stores a run; it is marked as finished when {@code finished} is set. */
  private long store(int minutes, int speed, double vg1, boolean finished, int generated,
      double energy, long durationMs, int offsetMinutes) {
    getBackend().activate();
    long id = RunStore.createRun(new RunParameters(0, 2, minutes, speed, 1.0, multipliers(vg1)),
        START.plusMinutes(offsetMinutes));
    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    if (finished) {
      run.setRunning(false);
      run.setGeneratedPackages(generated);
      run.setTotalEnergy(energy);
      run.setDuration(durationMs);
    }
    return id;
  }

  private RunList listPage() {
    getBackend().activate();
    SimulationService service = FtdtManager.getSimulationService();
    getClients(0).activate();
    RunList page = new RunList();
    page.setSimulationService(service);
    page.init();
    return page;
  }

  // --- the list ---------------------------------------------------------------------------

  @Test
  void threeRunsAreListedNewestFirstWithTheirSummary() {
    long first = store(30, 2, 1.0, true, 80, 100.0, 4_500_000L, 0);
    long second = store(30, 50, 1.5, true, 80, 100.0, 180_000L, 10);
    long third = store(30, 2, 2.0, true, 80, 100.0, 45_000L, 20);
    RunList page = listPage();

    List<SimulationRun> rows = page.newestFirst(page.getRuns());
    assertEquals(3, rows.size());
    assertEquals(third, rows.get(0).getGemId());
    assertEquals(second, rows.get(1).getGemId());
    assertEquals(first, rows.get(2).getGemId());
    assertTrue(third > second && second > first);

    assertEquals("s = 2, g = 1.0, 1 machines with m ≠ 1.0", page.summaryInfo(rows.get(0)));
    assertEquals("s = 50, g = 1.0, 1 machines with m ≠ 1.0", page.summaryInfo(rows.get(1)));
    assertEquals("s = 2, g = 1.0, 0 machines with m ≠ 1.0", page.summaryInfo(rows.get(2)));
    assertEquals("45 s", page.durationInfo(rows.get(0)));
    assertEquals("3 min 0 s", page.durationInfo(rows.get(1)));
    assertEquals("1 h 15 min 0 s", page.durationInfo(rows.get(2)));
    assertEquals("2026-05-12 09:28:07", page.startInfo(rows.get(0)));
    assertTrue(page.nameInfo(rows.get(0)).startsWith("Run 2026-05-12"));
    assertFalse(page.isListEmpty(page.getRuns()));
  }

  @Test
  void aRunIsNotFinishedWhileItRuns() {
    store(30, 2, 1.0, false, 0, 0.0, 0L, 0);
    RunList page = listPage();
    assertEquals("running", page.durationInfo(page.getRuns().get(0)));
  }

  @Test
  void selectingARowOpensTheViewOfThatRun() {
    long id = store(30, 2, 1.0, true, 80, 100.0, 1000L, 0);
    RunList page = listPage();
    assertEquals("/gui/RunView/" + id, page.routeOf(page.getRuns().get(0)));
  }

  @Test
  void noRunsGiveAnEmptyListWithAHint() {
    RunList page = listPage();
    assertTrue(page.isListEmpty(page.getRuns()));
    assertFalse(page.canShowMore(page.getRuns(), page.getShown()));
  }

  @Test
  void onlyTheNewest50AreLoadedAndShowMoreAdds50() {
    List<Long> ids = new ArrayList<>();
    for (int i = 0; i < 120; i++) {
      ids.add(store(30, 2, 1.0, true, 10, 1.0, 1000L, i));
    }
    RunList page = listPage();
    assertEquals(50, page.getRuns().size());
    assertEquals(ids.get(119), page.newestFirst(page.getRuns()).get(0).getGemId());
    assertEquals(ids.get(70), page.newestFirst(page.getRuns()).get(49).getGemId());
    assertTrue(page.canShowMore(page.getRuns(), page.getShown()));

    page.showMoreRuns(page.getShown()).accept(null);
    assertEquals(100, page.getRuns().size());
    assertEquals(100, page.getShown());
    assertTrue(page.canShowMore(page.getRuns(), page.getShown()));

    page.showMoreRuns(page.getShown()).accept(null);
    assertEquals(120, page.getRuns().size());
    assertFalse(page.canShowMore(page.getRuns(), page.getShown()));
    assertEquals(ids.get(0), page.newestFirst(page.getRuns()).get(119).getGemId());
  }

  // --- the view ---------------------------------------------------------------------------

  private RunView viewOf(long id) {
    getBackend().activate();
    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    SimulationService service = FtdtManager.getSimulationService();
    getClients(0).activate();
    RunView view = new RunView();
    view.setSimulationService(service);
    view.setRun(run);
    view.init();
    return view;
  }

  @Test
  void theViewShowsTheParametersAndTheResultsOfARun() {
    long id = store(30, 2, 2.0, true, 10, 500.0, 4_500_000L, 0);
    RunView view = viewOf(id);
    assertTrue(view.isRunPresent(view.getRun()));
    assertFalse(view.isRunMissing(view.getRun()));

    List<String> parameters = view.parameterRows(view.getRun());
    assertEquals("Simulated duration T: 150 min (0 d 2 h 30 min)", parameters.get(0));
    assertEquals("Speed multiplier s: 2", parameters.get(1));
    assertEquals("Package generation interval g: 1.0", parameters.get(2));
    assertEquals(9, parameters.size());
    assertEquals("Power multiplier m of SortingLine01: 1.0", parameters.get(3));
    assertEquals("Power multiplier m of VacuumGripper01: 2.0", parameters.get(6));
    assertEquals("Power multiplier m of HighBay01: 1.0", parameters.get(8));

    List<String> results = view.resultRows(view.getRun());
    assertTrue(results.contains("Generated packages: 10"), results.toString());
    assertTrue(results.contains("Total energy: 500.00 Wh"), results.toString());
    assertTrue(results.contains("Energy per package: 50.00 Wh"), results.toString());
    assertTrue(results.get(0).startsWith("Expected packages: "));
    assertEquals("", view.runningInfo(view.getRun()));

    List<String> machines = view.machineRows(view.getRun());
    assertEquals(6, machines.size());
    assertTrue(machines.get(0).startsWith("SortingLine01: energy "));
    assertTrue(machines.get(5).startsWith("HighBay01: energy "));
    assertEquals("Run " + "2026-05-12 09:08:07", view.viewTitleInfo(view.getRun()));
  }

  @Test
  void theEnergyPerPackageIsZeroForARunWithoutPackages() {
    long id = store(30, 2, 1.0, true, 0, 500.0, 1000L, 0);
    RunView view = viewOf(id);
    assertTrue(view.resultRows(view.getRun()).contains("Energy per package: 0.00 Wh"));
  }

  @Test
  void aRunningRunIsSaidToBeRunning() {
    long id = store(30, 2, 1.0, false, 0, 0.0, 0L, 0);
    RunView view = viewOf(id);
    assertTrue(view.runningInfo(view.getRun()).contains("still running"));
  }

  @Test
  void aMissingRunGivesTheNotFoundCaseInsteadOfFailing() {
    getBackend().activate();
    SimulationService service = FtdtManager.getSimulationService();
    getClients(0).activate();
    RunView view = new RunView();
    view.setSimulationService(service);
    view.setRun(null);
    assertTrue(view.isRunMissing(view.getRun()));
    assertFalse(view.isRunPresent(view.getRun()));
    assertTrue(view.parameterRows(null).isEmpty());
    assertTrue(view.resultRows(null).isEmpty());
    assertTrue(view.machineRows(null).isEmpty());
    assertEquals("Run", view.viewTitleInfo(null));
    assertEquals("", view.runningInfo(null));
  }

  // --- the banner -------------------------------------------------------------------------

  @Test
  void theBannerOffersTheResultsOnceWhenARunThatWasSeenActiveEnds() {
    getBackend().activate();
    SimulationService service = FtdtManager.getSimulationService();
    service.setLastEndedRunId(5L); // an earlier run
    getClients(0).activate();
    RunBanner banner = new RunBanner();
    assertFalse(banner.offerOpen(service, 0L), "a run that ended before the page was opened");

    getBackend().activate();
    service.setActiveRunId(6L);
    service.setRunActive(true);
    getClients(0).activate();
    assertFalse(banner.offerOpen(service, 0L), "while the run is active");

    getBackend().activate();
    service.setRunActive(false);
    service.setActiveRunId(0L);
    service.setLastEndedRunId(6L);
    getClients(0).activate();
    assertTrue(banner.offerOpen(service, 0L));
    assertEquals("/gui/RunView/6", banner.resultsRoute(service));

    banner.dismissOffer(service).accept(null);
    assertEquals(6L, banner.getDismissedRunId());
    assertFalse(banner.offerOpen(service, banner.getDismissedRunId()), "closed once");

    getBackend().activate();
    service.setActiveRunId(7L);
    service.setRunActive(true);
    getClients(0).activate();
    assertFalse(banner.offerOpen(service, banner.getDismissedRunId()));
    getBackend().activate();
    service.setRunActive(false);
    service.setActiveRunId(0L);
    service.setLastEndedRunId(7L);
    getClients(0).activate();
    assertTrue(banner.offerOpen(service, banner.getDismissedRunId()), "the next run is offered");
  }

  @Test
  void theBannerButtonLeadsToTheEndedRun() {
    long id = store(30, 2, 1.0, true, 10, 1.0, 1000L, 0);
    getBackend().activate();
    SimulationService service = FtdtManager.getSimulationService();
    service.setLastEndedRunId(id);
    getClients(0).activate();
    RunBanner banner = new RunBanner();
    assertTrue(banner.isBannerEnded(service));
    assertEquals("/gui/RunView/" + id, banner.resultsRoute(service));
  }
}
