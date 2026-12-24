package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import ftdt.SimulationService;
import ftdt.service.RunController;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import mc.fenix.input.gemtextinputtypes.GemTextInputValidity;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * Tests of the simulation page and its form: the defaults, the live durations, Restore defaults,
 * the buttons, and Start and Stop through the client context into the backend.
 *
 * <p>The generated test base class runs {@code _init()} itself; it is not called again here.
 */
class SimulationTest extends FtdtMockTestSetup {

  private RunController controller;

  SimulationTest() {
    super(ClientSetup.of(1));
  }

  @AfterEach
  void tearDown() {
    if (controller != null) {
      controller.shutdown();
    }
  }

  /**
   * The page in the client context. The mock transport does not deliver the singleton to a client
   * (its get command fails there; the browser check covers the real load), so the page gets the
   * backend's instance, which the mock shares with the client.
   */
  private Simulation openPage() {
    getBackend().activate();
    SimulationService service = FtdtManager.getSimulationService();
    getClients(0).activate();
    Simulation page = new Simulation();
    page.setSimulationService(service);
    page.init();
    return page;
  }

  private static Boolean startDisabled(Simulation p) {
    return p.startDisabled(p.getSimulationService(), p.getDays(), p.getHours(), p.getMinutes(),
        p.getSpeedMultiplier(), p.getPackageGenerationInterval(), p.getMSortingLine01(),
        p.getMVacuumGripper02(), p.getMConveyorBelt01(), p.getMVacuumGripper01(),
        p.getMMultiProcessing01(), p.getMHighBay01());
  }

  private static void clickStart(Simulation p) {
    p.startRun(p.getDays(), p.getHours(), p.getMinutes(), p.getSpeedMultiplier(),
        p.getPackageGenerationInterval(), p.getMSortingLine01(), p.getMVacuumGripper02(),
        p.getMConveyorBelt01(), p.getMVacuumGripper01(), p.getMMultiProcessing01(),
        p.getMHighBay01()).accept(null);
  }

  private static void clickStop(Simulation p) {
    p.stopRun().accept(null);
  }

  private static void waitUntilIdle(RunController c) throws InterruptedException {
    long deadline = System.currentTimeMillis() + 10_000;
    while (c.isActive() && System.currentTimeMillis() < deadline) {
      Thread.sleep(20);
    }
    assertFalse(c.isActive(), "the run did not end");
  }

  // --- defaults and durations ------------------------------------------------------------

  @Test
  void thePageStartsWithTheSrsDefaults() {
    Simulation page = openPage();
    assertEquals("0", page.getDays());
    assertEquals("2", page.getHours());
    assertEquals("30", page.getMinutes());
    assertEquals("2", page.getSpeedMultiplier());
    assertEquals("1.0", page.getPackageGenerationInterval());
    assertEquals("1.0", page.getMSortingLine01());
    assertEquals("1.0", page.getMVacuumGripper02());
    assertEquals("1.0", page.getMConveyorBelt01());
    assertEquals("1.0", page.getMVacuumGripper01());
    assertEquals("1.0", page.getMMultiProcessing01());
    assertEquals("1.0", page.getMHighBay01());
    assertEquals("No run active", page.runStateText(page.getSimulationService()));
    assertFalse(startDisabled(page));
    assertTrue(page.stopDisabled(page.getSimulationService()));
  }

  @Test
  void theDurationsFollowEveryInput() {
    SimulationParameterForm form = new SimulationParameterForm();
    form.setDays("0");
    form.setHours("2");
    form.setMinutes("30");
    form.setSpeedMultiplier("2");
    assertEquals("Simulated duration T = 150 min (2 h 30 min), real duration = 4500 s (1 h 15 min 0 s)",
        form.durationInfo(form.getDays(), form.getHours(), form.getMinutes(),
            form.getSpeedMultiplier()));
    form.setSpeedMultiplier("50");
    assertTrue(form.durationInfo(form.getDays(), form.getHours(), form.getMinutes(),
        form.getSpeedMultiplier()).contains("180 s (3 min 0 s)"));
    form.setHours("25");
    assertTrue(form.durationInfo(form.getDays(), form.getHours(), form.getMinutes(),
        form.getSpeedMultiplier()).contains("Hours"));
  }

  @Test
  void everyInputShowsAMessageThatNamesItsFieldAndRange() {
    SimulationParameterForm form = new SimulationParameterForm();
    GemTextInputValidity valid = form.daysValidity("3");
    GemTextInputValidity bad = form.daysValidity("366");
    assertNotNull(valid);
    assertNotNull(bad);
    assertNotEquals(valid.getStatus(), bad.getStatus());
    assertTrue(bad.getMessage().contains("Days"));
    assertTrue(bad.getMessage().contains("365"));
    assertTrue(form.minutesValidity("60").getMessage().contains("59"));
    assertTrue(form.speedValidity("0").getMessage().contains("500"));
    assertTrue(form.intervalValidity("1.25").getMessage().contains("0.1"));
    assertTrue(form.highBay01Validity("2.1").getMessage().contains("HighBay01"));
    assertTrue(form.sortingLine01Validity("0.4").getMessage().contains("SortingLine01"));
    assertTrue(form.vacuumGripper02Validity("x").getMessage().contains("VacuumGripper02"));
    assertTrue(form.conveyorBelt01Validity("x").getMessage().contains("ConveyorBelt01"));
    assertTrue(form.vacuumGripper01Validity("x").getMessage().contains("VacuumGripper01"));
    assertTrue(form.multiProcessing01Validity("x").getMessage().contains("MultiProcessing01"));
  }

  @Test
  void aParentCanPrefillTheForm() {
    SimulationParameterForm form = new SimulationParameterForm();
    form.setDays("1");
    form.setHours("0");
    form.setMinutes("30");
    form.setSpeedMultiplier("10");
    form.setMHighBay01("1.5");
    assertEquals("1", form.getDays());
    assertEquals("1.5", form.getMHighBay01());
    assertTrue(form.durationInfo(form.getDays(), form.getHours(), form.getMinutes(),
        form.getSpeedMultiplier()).contains("1470 min"));
  }

  // --- restore defaults ------------------------------------------------------------------

  @Test
  void restoreDefaultsResetsAllElevenValuesWithOneAction() {
    Simulation page = openPage();
    page.setDays("5");
    page.setHours("7");
    page.setMinutes("9");
    page.setSpeedMultiplier("100");
    page.setPackageGenerationInterval("3.5");
    page.setMSortingLine01("0.5");
    page.setMVacuumGripper02("1.5");
    page.setMConveyorBelt01("2.0");
    page.setMVacuumGripper01("0.7");
    page.setMMultiProcessing01("1.9");
    page.setMHighBay01("x");
    page.restoreDefaults().accept(null);
    assertEquals("0", page.getDays());
    assertEquals("2", page.getHours());
    assertEquals("30", page.getMinutes());
    assertEquals("2", page.getSpeedMultiplier());
    assertEquals("1.0", page.getPackageGenerationInterval());
    assertEquals("1.0", page.getMSortingLine01());
    assertEquals("1.0", page.getMVacuumGripper02());
    assertEquals("1.0", page.getMConveyorBelt01());
    assertEquals("1.0", page.getMVacuumGripper01());
    assertEquals("1.0", page.getMMultiProcessing01());
    assertEquals("1.0", page.getMHighBay01());
  }

  // --- buttons ---------------------------------------------------------------------------

  @Test
  void startIsDisabledWhileTheFormIsInvalid() {
    Simulation page = openPage();
    page.setHours("24");
    assertTrue(startDisabled(page));
    page.setHours("2");
    assertFalse(startDisabled(page));
    page.setMHighBay01("2.1");
    assertTrue(startDisabled(page));
  }

  @Test
  void invalidValuesNeverReachTheBackend() {
    getBackend().activate();
    controller = new RunController();
    Simulation page = openPage();
    page.setMinutes("60");
    clickStart(page);
    page.setSpeedMultiplier("0");
    clickStart(page);
    getBackend().activate();
    assertFalse(controller.isActive());
    assertEquals(0, FtdtManager.getSimulationRunList().getIDs().size());
    assertEquals("", FtdtManager.getSimulationService().getStatusMessage());
  }

  // --- start and stop through the client context -----------------------------------------

  @Test
  void startRunsAndStoresARunThatTheClientSees() throws Exception {
    getBackend().activate();
    controller = new RunController();
    Simulation page = openPage();
    page.setDays("0");
    page.setHours("0");
    page.setMinutes("1");
    page.setSpeedMultiplier("500");
    clickStart(page);
    getBackend().activate();
    long deadline = System.currentTimeMillis() + 10_000;
    while (FtdtManager.getSimulationService().getLastEndedRunId() == 0L
        && System.currentTimeMillis() < deadline) {
      Thread.sleep(20);
    }
    waitUntilIdle(controller);

    long id = FtdtManager.getSimulationService().getLastEndedRunId();
    assertNotEquals(0L, id);
    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertFalse(run.isRunning());

    getClients(0).activate();
    SimulationService service = page.getSimulationService();
    assertFalse(service.isRunActive());
    assertEquals("No run active", page.runStateText(service));
    assertEquals(id, service.getLastEndedRunId());
  }

  @Test
  void whileARunIsActiveStartIsDisabledAndStopIsEnabled() throws Exception {
    getBackend().activate();
    controller = new RunController();
    Simulation page = openPage();
    page.setHours("1");
    page.setMinutes("0");
    page.setSpeedMultiplier("1");
    clickStart(page);

    getClients(0).activate();
    SimulationService service = page.getSimulationService();
    assertTrue(service.isRunActive());
    assertTrue(startDisabled(page));
    assertFalse(page.stopDisabled(service));
    assertTrue(page.runStateText(service).startsWith("Run "));
    assertTrue(page.runStateText(service).endsWith(" active"));

    clickStop(page);
    waitUntilIdle(controller);
    getClients(0).activate();
    assertFalse(service.isRunActive());
    assertFalse(startDisabled(page));
    assertTrue(page.stopDisabled(service));
  }

  @Test
  void aRejectedSecondStartShowsTheReason() throws Exception {
    getBackend().activate();
    controller = new RunController();
    Simulation page = openPage();
    page.setHours("1");
    page.setMinutes("0");
    page.setSpeedMultiplier("1");
    clickStart(page);
    clickStart(page); // the button is disabled, but the backend has the final word

    getClients(0).activate();
    String message = page.statusText(page.getSimulationService());
    assertTrue(message.contains("already active"), message);
    clickStop(page);
    waitUntilIdle(controller);
  }

  @Test
  void stopWithoutARunShowsThatNoRunIsActive() {
    getBackend().activate();
    controller = new RunController();
    Simulation page = openPage();
    clickStop(page);
    getClients(0).activate();
    assertEquals("No run is active", page.statusText(page.getSimulationService()));
  }
}
