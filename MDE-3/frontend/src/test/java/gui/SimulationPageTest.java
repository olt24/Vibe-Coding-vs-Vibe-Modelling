package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import ftdt.SimulationService;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The Simulation page: button states, status message and starting through the real command. */
class SimulationPageTest extends FtdtMockTestSetup {

  SimulationPageTest() {
    super(ClientSetup.of(1));
  }

  @BeforeEach
  void freshRunControl() {
    getBackend().activate();
    ftdt.sim.RunController.instance().reset();
  }

  @AfterEach
  void stopAnyRun() {
    getBackend().activate();
    ftdt.sim.RunController.instance().stop();
    ftdt.MockSingletons.disable();
  }

  private Simulation openPage() {
    getClients(0).activate();
    Simulation page = new Simulation();
    // the mock only gives a client its singleton while a dummy provider is set; the client keeps
    // the singleton afterwards, and the provider would make the mock invent runs, so it is only
    // set while the page starts
    ftdt.MockSingletons.enable();
    try {
      page.init();
    } finally {
      ftdt.MockSingletons.disable();
    }
    return page;
  }

  @Test
  void theRunControlIsFoundAndStartsInactive() {
    Simulation page = openPage();
    assertNotNull(page.findService());
    assertFalse(page.isRunActive());
    assertEquals("No run is active.", page.getRunText());
    assertEquals("", page.getStatusText());
  }

  @Test
  void startIsEnabledForValidInputAndStopIsNot() {
    Simulation page = openPage();
    assertEquals("0", page.getDaysEntry());
    assertEquals("30", page.getMinutesEntry());
    assertFalse(page.isStartDisabled());
    assertTrue(page.isStopDisabled());
  }

  @Test
  void startIsDisabledForInvalidInput() {
    Simulation page = openPage();
    page.setSpeedEntry("501");
    assertTrue(page.isStartDisabled());
    page.setSpeedEntry("2");
    assertFalse(page.isStartDisabled());
    page.setIntervalEntry("1.25");
    assertTrue(page.isStartDisabled());
    page.setIntervalEntry("1.0");
    page.setHighBay01Entry("");
    assertTrue(page.isStartDisabled());
    page.setHighBay01Entry("1.0");
    page.setMinutesEntry("0");
    page.setHoursEntry("0");
    assertTrue(page.isStartDisabled(), "a duration of 0 minutes");
    assertNotNull(page.findError());
  }

  @Test
  void aRunThatIsActiveDisablesStartAndEnablesStop() {
    Simulation page = openPage();
    getBackend().activate();
    SimulationService s = FtdtManager.getSimulationService();
    s.setActiveRunId(5L);
    s.setRunActive(true);
    getClients(0).activate();
    assertTrue(page.isRunActive());
    assertTrue(page.isStartDisabled());
    assertFalse(page.isStopDisabled());
    assertEquals("A run is active (run 5).", page.getRunText());
  }

  @Test
  void theStatusMessageOfTheRunControlIsShown() {
    Simulation page = openPage();
    getBackend().activate();
    FtdtManager.getSimulationService().setStatusMessage("A run is already active.");
    getClients(0).activate();
    assertEquals("A run is already active.", page.getStatusText());
  }

  @Test
  void startingStoresARunWithTheEnteredParameters() {
    Simulation page = openPage();
    page.setDaysEntry("0");
    page.setHoursEntry("0");
    page.setMinutesEntry("10");
    page.setSpeedEntry("20");
    page.setIntervalEntry("3.0");
    page.setSortingLine01Entry("0.5");
    page.setVacuumGripper02Entry("0.6");
    page.setConveyorBelt01Entry("0.7");
    page.setVacuumGripper01Entry("1.6");
    page.setMultiProcessing01Entry("1.8");
    page.setHighBay01Entry("2.0");

    page.startRun().accept(null);

    getBackend().activate();
    assertEquals(1, FtdtManager.getSimulationRunList().size());
    SimulationRun run = FtdtManager.getSimulationRunList().get(0);
    assertTrue(run.isRunning());
    assertEquals(10, run.getParams().getSimulationMinutes());
    assertEquals(20, run.getParams().getSpeedMultiplier());
    assertEquals(3.0, run.getParams().getPackageGenerationInterval());
    assertEquals(java.util.Arrays.asList(0.5, 0.6, 0.7, 1.6, 1.8, 2.0),
        run.getParams().getMachinePowerMultipliersList());
    assertTrue(FtdtManager.getSimulationService().isRunActive());

    getClients(0).activate();
    assertTrue(page.isRunActive());
    assertTrue(page.isStartDisabled());
  }

  @Test
  void aSecondStartShowsTheRejectionMessage() {
    Simulation page = openPage();
    page.startRun().accept(null);
    page.startRun().accept(null); // the command is sent although the button would be disabled

    getBackend().activate();
    assertEquals(1, FtdtManager.getSimulationRunList().size(), "no second run");
    getClients(0).activate();
    assertTrue(page.getStatusText().contains("already active"), page.getStatusText());
  }

  @Test
  void invalidInputSendsNoCommand() {
    Simulation page = openPage();
    page.setSpeedEntry("501");
    page.startRun().accept(null);
    getBackend().activate();
    assertEquals(0, FtdtManager.getSimulationRunList().size());
  }

  @Test
  void stoppingEndsTheRun() {
    Simulation page = openPage();
    page.startRun().accept(null);
    assertTrue(page.isRunActive());
    page.stopRun().accept(null);
    getBackend().activate();
    assertFalse(FtdtManager.getSimulationService().isRunActive());
    assertFalse(FtdtManager.getSimulationRunList().get(0).isRunning());
    getClients(0).activate();
    assertFalse(page.isRunActive());
    assertTrue(page.isStopDisabled());
    assertFalse(page.isStartDisabled());
  }
}
