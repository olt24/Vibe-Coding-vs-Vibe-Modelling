package gui;

import ftdt.FtdtManager;
import ftdt.SimulationService;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/*
 * The backend sets the state of a run, a client shows it. A SimulatedGUI does not create child
 * components, so the banner that NavContainer puts on every page, and its progress block, are
 * created here as the browser creates them.
 */
class RunProgressGUITest extends FtdtMockTestSetup {

  RunProgressGUITest() {
    super(ClientSetup.of(1));
  }

  private SimulationService backendService() {
    getBackend().activate();
    return FtdtManager.getSimulationService();
  }

  private void backendRuns(long elapsed, long total) {
    SimulationService service = backendService();
    service.setElapsedSimSeconds(elapsed);
    service.setTotalSimSeconds(total);
    service.setRunActive(true);
  }

  private static RunBanner banner() {
    RunBanner banner = new RunBanner();
    banner.init();
    return banner;
  }

  private static RunProgress progress() {
    RunProgress progress = new RunProgress();
    progress.init();
    return progress;
  }

  private static void assertHalfWay() {
    RunBanner banner = banner();
    assertTrue(banner.getGuard0Condition(), "run active");
    assertEquals("A simulation run is active", banner.getActiveTextValue());
    assertFalse(banner.getGuard1Condition(), "nothing ended");
    assertEquals("Simulated time: 2 min 30 s of 5 min 0 s (50 %)", progress().getTimeTextValue());
    assertEquals("50%", progress().getProgressFillWidth());
  }

  @Test
  void theMonitoringPageShowsTheActiveRun() {
    backendRuns(150, 300);

    getClients(0).activate();
    new Monitoring().init();

    assertHalfWay();
  }

  @Test
  void theSimulationPageShowsTheActiveRunAndItsProgressInFull() {
    backendRuns(150, 300);

    getClients(0).activate();
    Simulation page = new Simulation();
    page.init();

    assertTrue(page.getGuard1Condition(), "full progress block");
    assertHalfWay();
  }

  @Test
  void theProgressFollowsTheRunAndRoundsDown() {
    backendRuns(0, 300);
    getClients(0).activate();
    RunProgress shown = progress();
    assertEquals("0%", shown.getProgressFillWidth());

    SimulationService service = backendService();
    service.setElapsedSimSeconds(299L);
    service.setExpectedPackages(5);
    service.setGeneratedPackages(4);
    service.setCompletedPackages(3);
    service.setOverheatingEvents(2);

    getClients(0).activate();
    assertEquals("Simulated time: 4 min 59 s of 5 min 0 s (99 %)", shown.getTimeTextValue());
    assertEquals("99%", shown.getProgressFillWidth());
    assertEquals("Packages: 5 expected, 4 generated, 3 completed · 2 overheating events", shown.getCountsTextValue());
  }

  @Test
  void whenTheRunEndsTheBannerNamesIt() {
    backendRuns(299, 300);
    getClients(0).activate();
    RunBanner shown = banner();

    SimulationService service = backendService();
    service.setLastEndedRunId(7L);
    service.setRunActive(false);

    getClients(0).activate();
    assertFalse(shown.getGuard0Condition());
    assertTrue(shown.getGuard1Condition());
    assertEquals("Run 7 has ended.", shown.getEndedTextValue());
    assertEquals("Open results", shown.getOpenResultsButtonLabel());
  }

  @Test
  void withoutARunNothingIsShown() {
    backendService();

    getClients(0).activate();
    Simulation page = new Simulation();
    page.init();
    RunBanner shown = banner();

    assertFalse(shown.getGuard0Condition());
    assertFalse(shown.getGuard1Condition());
    assertFalse(page.getGuard1Condition());
    assertEquals("0%", progress().getProgressFillWidth());
  }
}
