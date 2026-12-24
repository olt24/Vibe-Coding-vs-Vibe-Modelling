package gui;

import ftdt.FtdtManager;
import ftdt.SimulationService;
import ftdt.sim.RunController;
import ftdt.sim.SharedRandom;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** A client starts and stops runs and sees their state on the service. */
class RunControlSyncTest extends FtdtMockTestSetup {

  private long realMs;

  RunControlSyncTest() {
    super(ClientSetup.of(1));
  }

  @BeforeEach
  void useAStoppedClock() {
    RunController.use(new RunController(() -> realMs * 1_000_000, LocalDateTime::now, new SharedRandom(7)));
  }

  @AfterEach
  void restore() {
    RunController.use(null);
  }

  private static void startFromAClient() {
    SimulationService.executeStartRun(0, 0, 10, 20, 3.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
  }

  @Test
  void theClientSeesStartProgressRejectionAndEnd() {
    // the backend creates the singleton when it starts
    getBackend().activate();
    FtdtManager.getSimulationService();
    getClients(0).activate();
    SimulationService service = FtdtManager.getSimulationService();
    assertFalse(service.isRunActive());

    startFromAClient();

    assertTrue(service.isRunActive(), service.getStatusMessage());
    assertEquals(600, service.getTotalSimSeconds());
    long id = service.getActiveRunId();

    getBackend().activate();
    realMs = 15_000;
    RunController.shared().tick();
    getClients(0).activate();
    assertEquals(300, service.getElapsedSimSeconds());
    assertEquals(2, service.getGeneratedPackages());

    startFromAClient();
    assertTrue(service.getStatusMessage().startsWith("A run is already active"), service.getStatusMessage());

    SimulationService.executeStopRun();
    assertFalse(service.isRunActive());
    assertEquals("", service.getStatusMessage());
    assertEquals(id, service.getLastEndedRunId());
    assertFalse(FtdtManager.getSimulationRunSure(id).isRunning());
  }
}
