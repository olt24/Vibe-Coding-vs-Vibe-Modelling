package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.SimulationService;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The run banner (SRS SIM-7, SIM-10): states, dismissal and the hidden results button. */
class RunBannerTest extends FtdtMockTestSetup {

  RunBannerTest() {
    super(ClientSetup.of(1));
  }

  private RunBanner openBanner() {
    getBackend().activate();
    FtdtManager.getSimulationService();
    getClients(0).activate();
    RunBanner banner = new RunBanner();
    // see RunProgressTest: the mock gives a client its singleton only with a dummy provider
    ftdt.MockSingletons.enable();
    try {
      banner.init();
    } finally {
      ftdt.MockSingletons.disable();
    }
    return banner;
  }

  private void backend(boolean active, long activeId, long lastEnded) {
    getBackend().activate();
    SimulationService s = FtdtManager.getSimulationService();
    s.setRunActive(active);
    s.setActiveRunId(activeId);
    s.setLastEndedRunId(lastEnded);
    getClients(0).activate();
  }

  @Test
  void noBannerWithoutARunAndWithoutAnEndedRun() {
    RunBanner banner = openBanner();
    assertFalse(banner.isActive());
    assertFalse(banner.isEndedMessageShown());
  }

  @Test
  void anActiveRunShowsTheActiveBanner() {
    RunBanner banner = openBanner();
    backend(true, 5, 0);
    assertTrue(banner.isActive());
    assertEquals("Run 5 is active.", banner.getActiveText());
    assertFalse(banner.isEndedMessageShown());
  }

  @Test
  void anEndedRunShowsTheEndedMessage() {
    RunBanner banner = openBanner();
    backend(false, 0, 7);
    assertFalse(banner.isActive());
    assertTrue(banner.isEndedMessageShown());
    assertEquals("Run 7 has ended.", banner.getEndedText());
  }

  @Test
  void theEndedMessageGivesWayToAnActiveRunAndReturnsAfterIt() {
    RunBanner banner = openBanner();
    backend(false, 0, 7);
    assertTrue(banner.isEndedMessageShown());
    backend(true, 8, 7);
    assertFalse(banner.isEndedMessageShown(), "an active run replaces the ended message");
    assertTrue(banner.isActive());
    backend(false, 0, 8);
    assertTrue(banner.isEndedMessageShown());
    assertEquals("Run 8 has ended.", banner.getEndedText());
  }

  @Test
  void dismissHidesTheMessageOfThatRunOnly() {
    RunBanner banner = openBanner();
    backend(false, 0, 7);
    banner.dismiss().accept(null);
    assertFalse(banner.isEndedMessageShown());
    backend(true, 8, 7);
    backend(false, 0, 8);
    assertTrue(banner.isEndedMessageShown(), "the next run's message is shown again");
  }

  @Test
  void theResultsButtonIsAvailableNowThatTheResultsPageExists() {
    RunBanner banner = openBanner();
    backend(false, 0, 7);
    assertTrue(banner.isOpenResultsAvailable(), "step 18 built the page");
  }

  @Test
  void theResultsLinkPointsToTheLastEndedRun() {
    RunBanner banner = openBanner();
    backend(false, 0, 7);
    assertEquals("/gui/RunView/7", banner.getResultsRoute());
    backend(false, 0, 3454);
    assertEquals("/gui/RunView/3454", banner.getResultsRoute());
  }

  @Test
  void aBannerWithoutTheSingletonShowsNothing() {
    getClients(0).activate();
    RunBanner banner = new RunBanner(); // not initialised: no singleton
    assertFalse(banner.isActive());
    assertFalse(banner.isEndedMessageShown());
  }

  // ----------------------------------------------------------------- the one-time dialog (SIM-10)

  @Test
  void aRunThatEndsWhileTheBannerIsOpenOpensTheDialog() {
    RunBanner banner = openBanner();
    assertFalse(banner.isResultsDialogOpen());
    backend(true, 7, 0);
    assertTrue(banner.isActive()); // the banner sees the run while it is active
    assertFalse(banner.isResultsDialogOpen(), "not while the run is active");
    backend(false, 0, 7);
    assertTrue(banner.isResultsDialogOpen(), "when it ends");
    assertEquals("Run 7 has ended. Do you want to open its results?", banner.getDialogText());
    assertEquals("/gui/RunView/7", banner.getResultsRoute());
  }

  @Test
  void aRunThatEndedBeforeThePageWasOpenedDoesNotOpenTheDialog() {
    RunBanner banner = openBanner();
    backend(false, 0, 7); // never seen active by this banner
    assertFalse(banner.isActive());
    assertFalse(banner.isResultsDialogOpen());
    assertTrue(banner.isEndedMessageShown(), "the ended message and its button are still there");
  }

  @Test
  void closingTheDialogDoesNotShowItAgainForThatRun() {
    RunBanner banner = openBanner();
    backend(true, 7, 0);
    banner.isActive();
    backend(false, 0, 7);
    assertTrue(banner.isResultsDialogOpen());
    banner.setResultsDialogOpen(false); // what the dialog writes back when it is closed
    assertFalse(banner.isResultsDialogOpen());
    assertFalse(banner.isResultsDialogOpen(), "still closed on the next look");
  }

  @Test
  void theCloseHandlerOfTheButtonsClosesTheDialog() {
    RunBanner banner = openBanner();
    backend(true, 7, 0);
    banner.isActive();
    backend(false, 0, 7);
    assertTrue(banner.isResultsDialogOpen());
    banner.closeDialog().accept(null);
    assertFalse(banner.isResultsDialogOpen());
  }

  @Test
  void eachRunOpensItsOwnDialogOnce() {
    RunBanner banner = openBanner();
    backend(true, 7, 0);
    banner.isActive();
    backend(false, 0, 7);
    banner.setResultsDialogOpen(false);
    assertFalse(banner.isResultsDialogOpen());

    backend(true, 8, 7);
    banner.isActive();
    assertFalse(banner.isResultsDialogOpen(), "a new run is active");
    backend(false, 0, 8);
    assertTrue(banner.isResultsDialogOpen(), "the next run offers its results again");
    assertEquals("/gui/RunView/8", banner.getResultsRoute());
    banner.setResultsDialogOpen(false);
    assertFalse(banner.isResultsDialogOpen());
  }

  @Test
  void anOpeningWriteBackDoesNotCountAsAClose() {
    RunBanner banner = openBanner();
    backend(true, 7, 0);
    banner.isActive();
    backend(false, 0, 7);
    banner.setResultsDialogOpen(true);
    assertTrue(banner.isResultsDialogOpen(), "opening is not a dismissal");
  }

  @Test
  void theBannerButtonNavigatesToTheResultsOfTheEndedRun() {
    RunBanner banner = openBanner();
    backend(false, 0, 7);
    banner.openResults().accept(null);
    assertEquals("/gui/RunView/7", banner.getLastRoute());
  }

  @Test
  void theDialogButtonClosesTheDialogAndNavigates() {
    RunBanner banner = openBanner();
    backend(true, 7, 0);
    banner.isActive();
    backend(false, 0, 7);
    assertTrue(banner.isResultsDialogOpen());
    banner.openResultsFromDialog().accept(null);
    assertFalse(banner.isResultsDialogOpen(), "closed for good");
    assertEquals("/gui/RunView/7", banner.getLastRoute());
  }

  @Test
  void aBannerWithoutTheSingletonNeverOpensTheDialog() {
    getClients(0).activate();
    RunBanner banner = new RunBanner();
    assertFalse(banner.isResultsDialogOpen());
  }
}
