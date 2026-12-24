package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import ftdt.SimulationService;
import ftdt.commands.StartRun;
import ftdt.commands.StopRun;
import ftdt.service.RunTicker;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * The SimulationService singleton, the two generated commands and the ticker, with the real
 * controller instance and the system clock.
 */
class RunCommandsTest extends FtdtMockTestSetup {

  RunCommandsTest() {
    super(ClientSetup.of(0));
  }

  @BeforeEach
  void freshController() {
    getBackend().activate();
    RunController.instance().reset();
  }

  private static StartRun start(int days, int hours, int minutes, int speed, double g) {
    return new StartRun(days, hours, minutes, speed, g, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
  }

  // ----------------------------------------------------------------- the singleton sink

  @Test
  void theSinkWritesTheStatusIntoTheSingleton() {
    RunControllerTest.FakeClock clock = new RunControllerTest.FakeClock();
    RunController c = new RunController(clock, new ServiceStatusSink());
    assertTrue(c.start(RunControllerTest.params(10, 20, 3.0)));
    SimulationService s = FtdtManager.getSimulationService();
    long id = c.status().activeRunId;
    assertTrue(s.isRunActive());
    assertEquals(id, s.getActiveRunId());
    assertEquals(600, s.getTotalSimSeconds());
    assertEquals(4, s.getExpectedPackages());
    assertEquals(1, s.getGeneratedPackages());
    clock.advance(15_000);
    c.tick();
    assertEquals(300, s.getElapsedSimSeconds());
    assertEquals(2, s.getGeneratedPackages());
    c.stop();
    assertFalse(s.isRunActive());
    assertEquals(0, s.getActiveRunId());
    assertEquals(id, s.getLastEndedRunId());
    assertEquals(1, s.getCompletedPackages());
    assertEquals(173.28, s.getAverageLeadTimeSeconds(), 1e-9);
  }

  @Test
  void aRejectionIsWrittenAsTheStatusMessage() {
    RunController c = new RunController(new RunControllerTest.FakeClock(), new ServiceStatusSink());
    assertFalse(c.start(RunControllerTest.params(30, 501, 1.0)));
    assertTrue(FtdtManager.getSimulationService().getStatusMessage().contains("speed"));
    assertFalse(FtdtManager.getSimulationService().isRunActive());
    assertTrue(c.start(RunControllerTest.params(30, 5, 1.0)));
    assertEquals("", FtdtManager.getSimulationService().getStatusMessage(), "cleared by a start");
  }

  // ----------------------------------------------------------------- the commands

  @Test
  void theStartCommandStartsAndTheStopCommandStops() {
    assertTrue(start(0, 0, 10, 20, 3.0).doAction().isSuccessful());
    SimulationService s = FtdtManager.getSimulationService();
    assertTrue(s.isRunActive());
    long id = s.getActiveRunId();
    SimulationRun run = FtdtManager.simulationRunOpt(id).get();
    assertTrue(run.isRunning());
    assertEquals(10, run.getParams().getSimulationMinutes());

    assertTrue(new StopRun().doAction().isSuccessful());
    assertFalse(s.isRunActive());
    assertEquals(id, s.getLastEndedRunId());
    assertFalse(FtdtManager.simulationRunOpt(id).get().isRunning());
  }

  @Test
  void aRejectedStartCommandAnswersWithAnErrorAndTheReason() {
    assertFalse(start(0, 0, 10, 501, 3.0).doAction().isSuccessful());
    assertEquals(0, FtdtManager.getSimulationRunList().size());
    assertTrue(FtdtManager.getSimulationService().getStatusMessage().contains("speed"));
  }

  @Test
  void aSecondStartCommandIsRejectedWithAMessage() {
    assertTrue(start(0, 0, 10, 20, 3.0).doAction().isSuccessful());
    assertFalse(start(0, 0, 10, 20, 3.0).doAction().isSuccessful());
    assertEquals(1, FtdtManager.getSimulationRunList().size());
    assertTrue(FtdtManager.getSimulationService().getStatusMessage().contains("already"));
    assertTrue(FtdtManager.getSimulationService().isRunActive());
  }

  @Test
  void theStopCommandWithoutARunIsHarmless() {
    assertTrue(new StopRun().doAction().isSuccessful());
    assertFalse(FtdtManager.getSimulationService().isRunActive());
    assertEquals(0, FtdtManager.getSimulationRunList().size());
  }

  // ----------------------------------------------------------------- the ticker, real clock

  @Test
  void theTickerAdvancesARunToItsEndInRealTime() throws InterruptedException {
    // 1 simulated minute at speed 500 takes 120 ms of real time
    assertTrue(start(0, 0, 1, 500, 5.0).doAction().isSuccessful());
    long id = FtdtManager.getSimulationService().getActiveRunId();
    RunTicker ticker = new RunTicker();
    long deadline = System.currentTimeMillis() + 5_000;
    while (FtdtManager.getSimulationService().isRunActive()
        && System.currentTimeMillis() < deadline) {
      ticker.tick();
      Thread.sleep(20);
    }
    SimulationService s = FtdtManager.getSimulationService();
    assertFalse(s.isRunActive(), "the run ended");
    assertEquals(id, s.getLastEndedRunId());
    SimulationRun run = FtdtManager.simulationRunOpt(id).get();
    assertFalse(run.isRunning());
    assertEquals(1, run.getGeneratedPackages());
    assertTrue(run.getDuration() >= 120 && run.getDuration() < 3_000, "took " + run.getDuration());
    assertEquals(1, run.getEnergySeriesList().size());
  }

  @Test
  void theTickerSurvivesAnIdleController() {
    new RunTicker().tick();
    new RunTicker().tick();
    assertFalse(FtdtManager.getSimulationService().isRunActive());
  }

  @Test
  void startupResetsAStatusLeftActiveByACrash() {
    SimulationService s = FtdtManager.getSimulationService();
    s.setRunActive(true);
    s.setActiveRunId(77L);
    new RunTicker().onApplicationReady();
    assertFalse(s.isRunActive());
    assertEquals(0L, s.getActiveRunId());
  }

  @Test
  void theTickIsScheduledEvery50Milliseconds() throws NoSuchMethodException {
    org.springframework.scheduling.annotation.Scheduled scheduled = RunTicker.class
        .getMethod("tick").getAnnotation(org.springframework.scheduling.annotation.Scheduled.class);
    org.junit.jupiter.api.Assertions.assertNotNull(scheduled, "tick() must be @Scheduled");
    assertEquals(50L, scheduled.fixedRate());
    org.junit.jupiter.api.Assertions.assertNotNull(RunTicker.class
        .getAnnotation(org.springframework.stereotype.Component.class), "must be a Spring bean");
    org.junit.jupiter.api.Assertions.assertNotNull(RunTicker.class.getMethod("onApplicationReady")
        .getAnnotation(org.springframework.context.event.EventListener.class));
  }
}
