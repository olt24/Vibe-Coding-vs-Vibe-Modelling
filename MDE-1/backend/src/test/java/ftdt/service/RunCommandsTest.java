package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import ftdt.commands.StartRun;
import ftdt.commands.StopRun;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The two commands with the real controller: its own clock and its own runner thread. */
class RunCommandsTest extends FtdtMockTestSetup {

  private RunController controller;

  RunCommandsTest() {
    super(ClientSetup.of(0));
  }

  @AfterEach
  void tearDown() {
    if (controller != null) {
      controller.shutdown();
    }
  }

  private static StartRun start(int minutes, int speed) {
    return new StartRun(0, 0, minutes, speed, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
  }

  @Test
  void withoutAControllerTheCommandsSayThatRunControlIsNotAvailable() {
    getBackend().activate();
    assertEquals(null, RunController.getInstance());
    start(1, 500).doAction();
    assertEquals("Run control is not available", FtdtManager.getSimulationService().getStatusMessage());
    new StopRun().doAction();
    assertEquals("Run control is not available", FtdtManager.getSimulationService().getStatusMessage());
    assertEquals(0, FtdtManager.getSimulationRunList().getIDs().size());
  }

  @Test
  void theStartCommandStartsARunThatEndsByItselfOnTheRunnerThread() throws Exception {
    getBackend().activate();
    controller = new RunController(); // the bean as the application creates it
    assertTrue(RunController.getInstance() == controller);

    start(1, 500).doAction(); // T = 1 minute at speed 500 = 120 ms of real time
    assertEquals("", FtdtManager.getSimulationService().getStatusMessage());
    long deadline = System.currentTimeMillis() + 10_000;
    while (controller.isActive() && System.currentTimeMillis() < deadline) {
      Thread.sleep(20);
    }
    assertFalse(controller.isActive(), "the run did not end");
    long id = FtdtManager.getSimulationService().getLastEndedRunId();
    assertNotEquals(0L, id);
    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertFalse(run.isRunning());
    assertEquals(1, run.getExpectedPackages());
    assertEquals(1, run.getEnergySeriesList().size());
    assertEquals(60L, FtdtManager.getSimulationService().getTotalSimSeconds());
    assertEquals(60L, FtdtManager.getSimulationService().getElapsedSimSeconds());
  }

  @Test
  void theStopCommandStopsAnActiveRun() throws Exception {
    getBackend().activate();
    controller = new RunController();
    new StartRun(0, 1, 0, 1, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0).doAction(); // an hour at speed 1
    assertTrue(controller.isActive());
    assertEquals(true, FtdtManager.getSimulationService().isRunActive());
    Thread.sleep(150);

    new StopRun().doAction();
    assertFalse(controller.isActive());
    assertFalse(FtdtManager.getSimulationService().isRunActive());
    SimulationRun run = FtdtManager.getSimulationRunSure(
        FtdtManager.getSimulationService().getLastEndedRunId());
    assertFalse(run.isRunning());
    assertEquals(60, run.getExpectedPackages()); // T = 60 minutes, g = 1.0
  }
}
