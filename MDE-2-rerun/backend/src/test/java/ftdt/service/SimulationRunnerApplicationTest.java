package ftdt.service;

import ftdt.FileDatabaseBackend;
import ftdt.FtdtManager;
import ftdt.SimulationRun;
import ftdt.SimulationService;
import ftdt.sim.RunController;
import ftdt.sim.SharedRandom;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.CleanupMode;
import org.junit.jupiter.api.io.TempDir;

import java.nio.file.Path;
import java.time.Duration;
import java.time.LocalDateTime;

import static ftdt.service.Mosquitto.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Runs in the whole backend with its real runner thread and clock. */
class SimulationRunnerApplicationTest {

  @TempDir(cleanup = CleanupMode.ON_SUCCESS)
  Path directory;

  private FileDatabaseBackend backend;

  @BeforeEach
  void configure() {
    RunController.use(null);
    backend = new FileDatabaseBackend(directory);
  }

  @AfterEach
  void restore() {
    backend.close();
    RunController.use(null);
  }

  private static SimulationService service() {
    return FtdtManager.getSimulationService();
  }

  private static void start(int minutes, int speed) {
    SimulationService.executeStartRun(0, 0, minutes, speed, 3.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
    assertTrue(service().isRunActive(), service().getStatusMessage());
  }

  private static SimulationRun run(long id) {
    return FtdtManager.getSimulationRunSure(id);
  }

  @Test
  void theRunnerSimulatesARunStartedByCommandAndARestartEndsAnActiveOne() throws Exception {
    backend.start();

    // 10 min at s = 500 take 1.2 s
    long begin = System.nanoTime();
    start(10, 500);
    long finished = service().getActiveRunId();
    await(Duration.ofSeconds(10), "the end of the run", () -> !service().isRunActive());
    long millis = Duration.ofNanos(System.nanoTime() - begin).toMillis();
    assertTrue(millis >= 1100, "ended after " + millis + " ms");
    assertEquals(4, run(finished).getGeneratedPackages());
    assertTrue(run(finished).getDuration() >= 1200, "duration " + run(finished).getDuration());

    // progress while a run goes on
    start(59, 100);
    long interrupted = service().getActiveRunId();
    await(Duration.ofSeconds(10), "progress", () -> service().getElapsedSimSeconds() >= 100);

    backend.stop();
    backend.start();

    assertFalse(service().isRunActive());
    assertEquals(interrupted, service().getLastEndedRunId());
    assertFalse(run(interrupted).isRunning());
    assertTrue(run(interrupted).getGeneratedPackages() >= 1);
    assertTrue(run(interrupted).getTimeEnded().isPresent());
    assertEquals(4, run(finished).getGeneratedPackages());
  }

  @Test
  void aStartAfterACrashReleasesTheInterruptedRun() {
    backend.start();
    start(59, 1);
    long id = service().getActiveRunId();
    // the controller that knows the run is gone, as after a crash
    RunController.use(new RunController(System::nanoTime, LocalDateTime::now, new SharedRandom(1)));

    backend.stop();
    backend.start();

    assertFalse(service().isRunActive());
    assertFalse(run(id).isRunning());
    assertEquals(0, run(id).getGeneratedPackages());
    start(1, 500);
  }
}
