package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.SimulationService;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * Tests of the run banner and the progress block: the backend context writes the run state to the
 * singleton, the client context shows it on the Monitoring and the Simulation page.
 *
 * <p>The mock transport cannot load a singleton into a client, so the pages get the backend's
 * instance through {@code setSimulationService}; the real load is covered by the browser check.
 */
class RunBannerTest extends FtdtMockTestSetup {

  RunBannerTest() {
    super(ClientSetup.of(1));
  }

  private SimulationService backendService() {
    getBackend().activate();
    return FtdtManager.getSimulationService();
  }

  private static void halfWay(SimulationService s) {
    s.setRunActive(true);
    s.setActiveRunId(42L);
    s.setElapsedSimSeconds(150L);
    s.setTotalSimSeconds(300L);
    s.setExpectedPackages(10);
    s.setGeneratedPackages(7);
    s.setCompletedPackages(5);
    s.setOverheatingEvents(2);
  }

  private Monitoring monitoringPage(SimulationService s) {
    getClients(0).activate();
    Monitoring page = new Monitoring();
    page.setSimulationService(s);
    page.init();
    return page;
  }

  private Simulation simulationPage(SimulationService s) {
    getClients(0).activate();
    Simulation page = new Simulation();
    page.setSimulationService(s);
    page.init();
    return page;
  }

  private static void assertHalfWayShown(SimulationService s) {
    RunBanner banner = new RunBanner();
    RunProgressBlock block = new RunProgressBlock();
    assertTrue(banner.isBannerActive(s));
    assertFalse(banner.isBannerEnded(s));
    assertEquals("Run 42 is active", banner.activeInfo(s));
    assertEquals("50%", block.fillWidth(s));
    assertEquals("50 % done, elapsed 02:30 of 05:00 simulated", block.timeInfo(s));
    assertEquals("Packages: 10 expected, 7 generated, 5 completed; overheating events: 2",
        block.packagesInfo(s));
  }

  @Test
  void anActiveRunShowsTheBannerAnd50PercentOnTheMonitoringPage() {
    SimulationService backend = backendService();
    Monitoring page = monitoringPage(backend);
    assertFalse(new RunBanner().isBannerActive(page.getSimulationService()));

    getBackend().activate();
    halfWay(backend);

    getClients(0).activate();
    assertHalfWayShown(page.getSimulationService());
  }

  @Test
  void anActiveRunShowsTheBannerAnd50PercentOnTheSimulationPage() {
    SimulationService backend = backendService();
    Simulation page = simulationPage(backend);
    assertFalse(page.progressActive(page.getSimulationService()));

    getBackend().activate();
    halfWay(backend);

    getClients(0).activate();
    assertHalfWayShown(page.getSimulationService());
    assertTrue(page.progressActive(page.getSimulationService()));
  }

  @Test
  void theProgressFollowsTheRunAndIsRoundedDown() {
    SimulationService s = backendService();
    halfWay(s);
    s.setElapsedSimSeconds(100L);
    s.setTotalSimSeconds(300L);
    getClients(0).activate();
    RunProgressBlock block = new RunProgressBlock();
    assertEquals("33%", block.fillWidth(s));
    getBackend().activate();
    s.setElapsedSimSeconds(300L);
    getClients(0).activate();
    assertEquals("100%", block.fillWidth(s));
  }

  @Test
  void nothingIsShownWithoutARun() {
    SimulationService s = backendService();
    getClients(0).activate();
    RunBanner banner = new RunBanner();
    assertFalse(banner.isBannerActive(s));
    assertFalse(banner.isBannerEnded(s));
    assertFalse(simulationPage(s).progressActive(s));
  }

  @Test
  void anEndedRunIsReportedWithoutProgressAndWithoutTheResultsButton() {
    SimulationService s = backendService();
    halfWay(s);
    s.setRunActive(false);
    s.setActiveRunId(0L);
    s.setLastEndedRunId(42L);
    s.setStatusMessage("Run stopped");

    getClients(0).activate();
    RunBanner banner = new RunBanner();
    assertFalse(banner.isBannerActive(s));
    assertTrue(banner.isBannerEnded(s));
    assertEquals("Run 42 ended: Run stopped", banner.endedInfo(s));
    assertEquals("/gui/RunView/42", banner.resultsRoute(s));

    getBackend().activate();
    s.setStatusMessage("");
    getClients(0).activate();
    assertEquals("Run 42 ended", banner.endedInfo(s));
  }

  @Test
  void aNewRunReplacesTheEndedMessage() {
    SimulationService s = backendService();
    s.setLastEndedRunId(42L);
    getClients(0).activate();
    RunBanner banner = new RunBanner();
    assertTrue(banner.isBannerEnded(s));
    getBackend().activate();
    halfWay(s);
    s.setActiveRunId(43L);
    getClients(0).activate();
    assertFalse(banner.isBannerEnded(s));
    assertEquals("Run 43 is active", banner.activeInfo(s));
  }
}
