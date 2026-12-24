package ftdt.sim;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import ftdt.ingest.MachineCatalog;
import ftdt.test_infrastructure.FtdtSQLDBTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static ftdt.sim.RunExamples.assertParameters;
import static ftdt.sim.RunExamples.assertTotals;
import static ftdt.sim.RunExamples.parameters;
import static ftdt.sim.RunExamples.totals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The writing of runs against real persistence, using the in-memory test database. */
class RunStoreTest extends FtdtSQLDBTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2025, 5, 12, 11, 59, 13);

  RunStoreTest() {
    super(ClientSetup.of(0));
  }

  private int storedRuns() {
    return FtdtManager.getSimulationRunList().size();
  }

  @Test
  void aNewRunIsStoredRunningWithItsParametersAndSixEmptyResults() {
    getBackend().activate();

    SimulationRun run = RunStore.createRun(parameters(), START);

    assertEquals("Run 2025-05-12 11:59:13", run.getName());
    assertEquals(START, run.getTimeCreated());
    assertEquals(Optional.empty(), run.getTimeEnded());
    assertTrue(run.isRunning());
    assertParameters(run);
    assertEquals(6, run.getResultsList().size());
    for (String machine : MachineCatalog.machineNames()) {
      assertEquals(0.0, RunExamples.result(run, machine).getEnergy());
      assertEquals(0, RunExamples.result(run, machine).getOverheatingCounter());
      assertEquals(0, RunExamples.result(run, machine).getProcessedSteps());
    }
  }

  @Test
  void aRunWithoutSixMultipliersIsRejected() {
    getBackend().activate();

    for (List<Double> multipliers : List.of(List.<Double>of(), List.of(1.0, 1.0, 1.0, 1.0, 1.0))) {
      assertThrows(IllegalArgumentException.class,
          () -> RunStore.createRun(new RunParameters(0, 2, 30, 2, 1.0, multipliers), START));
    }

    assertEquals(0, storedRuns());
    assertTrue(FtdtManager.getSimulationParametersList().isEmpty());
    assertTrue(FtdtManager.getMachineResultList().isEmpty());
  }

  @Test
  void finishingStoresTheResultsAndEndsTheRun() {
    getBackend().activate();
    long id = RunStore.createRun(parameters(), START).getGemId();

    RunStore.finishRun(id, totals(150), START.plusSeconds(90), 90_123L);

    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertTotals(run, totals(150));
    assertEquals(Optional.of(START.plusSeconds(90)), run.getTimeEnded());
    assertEquals(90_123L, run.getDuration());
    assertParameters(run);
  }

  @Test
  void resultsThatDoNotFitAreRejected() {
    getBackend().activate();
    long id = RunStore.createRun(parameters(), START).getGemId();
    RunTotals good = totals(3);
    List<MachineTotals> five = new ArrayList<>(good.machines().subList(0, 5));
    List<MachineTotals> twice = new ArrayList<>(five);
    twice.add(five.get(0));

    for (List<MachineTotals> machines : List.of(five, twice)) {
      RunTotals bad = new RunTotals(1, 1, 1, 1, 1, 1, List.of(1), 1, List.of(1.0), List.of(1.0), machines);
      assertThrows(IllegalArgumentException.class, () -> RunStore.finishRun(id, bad, START, 1));
    }
    assertThrows(IllegalArgumentException.class, () -> RunStore.finishRun(id + 1000, good, START, 1));

    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertTrue(run.isRunning());
    assertEquals(0, run.getExpectedPackages());
    assertTrue(run.getEnergySeriesList().isEmpty());

    RunStore.finishRun(id, good, START.plusSeconds(1), 1000);
    assertThrows(IllegalStateException.class, () -> RunStore.finishRun(id, totals(9), START.plusSeconds(2), 2000));
    assertTotals(FtdtManager.getSimulationRunSure(id), good);
    assertEquals(1000, FtdtManager.getSimulationRunSure(id).getDuration());
  }

  @Test
  void storesTheResultsOfASimulatedRun() {
    getBackend().activate();
    long id = RunStore.createRun(parameters(), START).getGemId();
    SimulationEngine engine =
        new SimulationEngine(400 * 60_000L, 1.0, Collections.nCopies(6, 1.0), new SharedRandom(7));
    engine.advanceTo(engine.duration());
    RunTotals totals = RunResults.of(engine).totals();

    RunStore.finishRun(id, totals, START.plusMinutes(4), 240_000L);

    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    assertTotals(run, totals);
    assertEquals(7, run.getEnergySeriesList().size());
    assertEquals(300, run.getEnergySeriesMinutesList().size());
  }

  @Test
  void runsGetPositiveIdsInOrderOfCreation() {
    getBackend().activate();

    long first = RunStore.createRun(parameters(), START).getGemId();
    long second = RunStore.createRun(parameters(), START).getGemId();

    assertTrue(first > 0, "first ID " + first);
    assertTrue(second > first, first + " then " + second);
    assertEquals(2, storedRuns());
  }
}
