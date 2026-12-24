package ftdt.sim;

import ftdt.FileDatabaseBackend;
import ftdt.FtdtManager;
import ftdt.SimulationRun;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.CleanupMode;
import org.junit.jupiter.api.io.TempDir;

import java.nio.file.Path;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.Optional;

import static ftdt.sim.RunExamples.assertParameters;
import static ftdt.sim.RunExamples.assertTotals;
import static ftdt.sim.RunExamples.parameters;
import static ftdt.sim.RunExamples.totals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Runs read back after the whole backend was restarted on the same H2 file (DAT-1). */
class RunRestartTest {

  private static final LocalDateTime START = LocalDateTime.of(2025, 5, 12, 11, 59, 13);
  /** A year of simulated hours, the longest series a run can have per hour. */
  private static final int LONGEST_SERIES = 8760;

  @TempDir(cleanup = CleanupMode.ON_SUCCESS)
  Path directory;

  @Test
  void runsSurviveARestart() {
    try (FileDatabaseBackend backend = new FileDatabaseBackend(directory)) {
      backend.start();
      long finished = RunStore.createRun(parameters(), START).getGemId();
      long begin = System.nanoTime();
      RunStore.finishRun(finished, totals(LONGEST_SERIES), START.plusMinutes(5), 300_000L);
      long millis = Duration.ofNanos(System.nanoTime() - begin).toMillis();
      assertTrue(millis < 10_000, "finishing took " + millis + " ms");
      long running = RunStore.createRun(parameters(), START.plusHours(1)).getGemId();

      backend.stop();
      backend.start();

      assertEquals(2, FtdtManager.getSimulationRunList().size());
      SimulationRun first = FtdtManager.getSimulationRunSure(finished);
      assertEquals("Run 2025-05-12 11:59:13", first.getName());
      assertEquals(START, first.getTimeCreated());
      assertEquals(Optional.of(START.plusMinutes(5)), first.getTimeEnded());
      assertEquals(300_000L, first.getDuration());
      assertParameters(first);
      assertTotals(first, totals(LONGEST_SERIES));

      SimulationRun second = FtdtManager.getSimulationRunSure(running);
      assertTrue(second.isRunning());
      assertEquals(Optional.empty(), second.getTimeEnded());
      assertTrue(second.getEnergySeriesList().isEmpty());
      assertEquals(6, second.getResultsList().size());

      long third = RunStore.createRun(parameters(), START.plusHours(2)).getGemId();
      assertTrue(third > running && running > finished, finished + ", " + running + ", " + third);
    }
  }
}
