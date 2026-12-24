package ftdt;

import ftdt.ingest.MachineCatalog;
import ftdt.opt.OptimizationStore;
import ftdt.opt.RunIndex;
import ftdt.sim.MachineTotals;
import ftdt.sim.RunParameters;
import ftdt.sim.RunResults;
import ftdt.sim.RunStore;
import ftdt.sim.RunTotals;
import ftdt.sim.RunWindow;
import ftdt.sim.SharedRandom;
import ftdt.sim.SimulationEngine;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.CleanupMode;
import org.junit.jupiter.api.io.TempDir;

import java.nio.file.Path;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Random;
import java.util.function.Supplier;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * PER-4 and PER-5 on a real database with 20,000 stored runs: an optimization request, and what the
 * run list, the comparison and the view of a run load. Each is measured with nothing held in memory.
 * The oldest run is one of a simulated year, the largest there can be.
 */
@Tag("slow")
class ScaleTest {

  private static final int RUNS = 20_000;
  private static final int PAGE = 50;
  private static final LocalDateTime START = LocalDateTime.of(2025, 1, 1, 0, 0);

  @TempDir(cleanup = CleanupMode.ON_SUCCESS)
  Path directory;

  /** Results of an ordinary run: three hours, the energy per minute and per hour. */
  private static RunTotals ordinary(Random random) {
    List<Double> minutes = random.doubles(150, 3, 6).boxed().collect(Collectors.toList());
    List<MachineTotals> machines = MachineCatalog.machineNames().stream()
        .map(name -> new MachineTotals(name, 100 + random.nextDouble() * 100, random.nextInt(3), 80))
        .collect(Collectors.toList());
    return new RunTotals(150, 60 + random.nextInt(30), 60, 34.4, 1, 1.74, List.of(36, 34, 16),
        600 + random.nextDouble() * 300, List.of(290.0, 290.0, 150.0), minutes, machines);
  }

  private static long store(Random random, int index, RunTotals totals, int days) {
    List<Double> multipliers = new ArrayList<>();
    for (int machine = 0; machine < 6; machine++) {
      multipliers.add((5 + random.nextInt(16)) / 10.0);
    }
    long id = RunStore.createRun(
        new RunParameters(days, days == 0 ? 2 : 0, days == 0 ? 30 : 0, 500, (10 + random.nextInt(41)) / 10.0,
            multipliers), START.plusMinutes(index)).getGemId();
    RunStore.finishRun(id, totals, START.plusMinutes(index + 1), 18_000L);
    return id;
  }

  private static RunTotals aSimulatedYear() {
    SimulationEngine engine =
        new SimulationEngine(365L * 24 * 3_600_000L, 1.0, Collections.nCopies(6, 1.0), new SharedRandom(1));
    engine.advanceTo(engine.duration());
    engine.finish();
    return RunResults.of(engine).totals();
  }

  private static void measured(String what, long limitMillis, Supplier<Integer> action, int expected) {
    // as a view finds it when nothing was loaded before
    ShortOfMemory.emptySoftReferences();
    long begin = System.nanoTime();
    int result = action.get();
    long millis = (System.nanoTime() - begin) / 1_000_000;
    System.out.println("SCALE: " + what + " with " + RUNS + " stored runs: " + millis + " ms (limit " + limitMillis
        + " ms)");
    assertEquals(expected, result, what);
    assertTrue(millis < limitMillis, what + " took " + millis + " ms");
  }

  /** Loads what the view of a run shows, and counts the entries of its series. */
  private static int view(long id) {
    SimulationRun run = FtdtManager.simulationRunOpt(id).orElseThrow();
    assertEquals(6, run.getParams().getMachinePowerMultipliersList().size());
    int results = 0;
    for (MachineResult result : run.getResultsList()) {
      results += result.getMachineName().isEmpty() ? 0 : 1;
    }
    assertEquals(6, results);
    // the charts per minute and per package load these too
    run.getEnergySeriesMinutesList().size();
    run.getPackagesPerHourList().size();
    return run.getEnergySeriesList().size();
  }

  @Test
  void twentyThousandStoredRuns() {
    try (FileDatabaseBackend backend = new FileDatabaseBackend(directory)) {
      backend.start();
      Random random = new Random(24);
      long year = store(random, 0, aSimulatedYear(), 365);
      long newest = 0;
      for (int i = 1; i < RUNS; i++) {
        newest = store(random, i, ordinary(random), 0);
      }
      backend.stop();
      RunIndex.shared().clear();
      long starting = System.nanoTime();
      backend.start();
      System.out.println("SCALE: the backend with " + RUNS + " stored runs started in "
          + (System.nanoTime() - starting) / 1_000_000 + " ms");
      assertEquals(RUNS, RunIndex.shared().size());
      long last = newest;

      measured("an optimization request", 10_000,
          () -> OptimizationStore.request(last, false, new boolean[6], new SharedRandom(1)) > 0 ? 1 : 0, 1);
      measured("the first page of the run list", 3_000, () -> {
        List<Long> ids = RunWindow.newestIds(PAGE + 1);
        int multipliers = 0;
        for (Long id : ids.subList(0, PAGE)) {
          multipliers += FtdtManager.simulationRunOpt(id).orElseThrow().getParams().getMachinePowerMultipliersList()
              .size();
        }
        return multipliers;
      }, PAGE * 6);
      measured("the runs to compare", 3_000, () -> {
        int found = 0;
        for (Long id : RunWindow.newestIds(3)) {
          found += FtdtManager.simulationRunOpt(id).isPresent() ? 1 : 0;
        }
        return found;
      }, 3);
      measured("the view of a run", 3_000, () -> view(last), 3);
      measured("the view of a run of a year", 3_000, () -> view(year), 8760);
    }
  }
}
