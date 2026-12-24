package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import ftdt.SimulationService;
import ftdt.sim.RunParameters;
import ftdt.sim.RunStore;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The comparison of the three most recent runs (SRS ANA-2). */
class RunCompareTest extends FtdtMockTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2026, 5, 12, 9, 8, 7);

  RunCompareTest() {
    super(ClientSetup.of(1));
  }

  private long store(int offsetMinutes, int expected, int generated, double throughput,
      double energy, long durationMs) {
    getBackend().activate();
    long id = RunStore.createRun(new RunParameters(0, 2, 30, 2, 1.0,
        new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0))),
        START.plusMinutes(offsetMinutes));
    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    run.setRunning(false);
    run.setExpectedPackages(expected);
    run.setGeneratedPackages(generated);
    run.setRealThroughput(throughput);
    run.setTotalEnergy(energy);
    run.setDuration(durationMs);
    return id;
  }

  private RunCompare page() {
    getBackend().activate();
    SimulationService service = FtdtManager.getSimulationService();
    getClients(0).activate();
    RunCompare page = new RunCompare();
    page.setSimulationService(service);
    page.init();
    return page;
  }

  @Test
  void fourStoredRunsShowOnlyTheThreeNewestNewestFirst() {
    long first = store(0, 150, 86, 34.4, 100.0, 1000L);
    long second = store(10, 150, 86, 34.4, 100.0, 1000L);
    long third = store(20, 150, 86, 34.4, 100.0, 1000L);
    long fourth = store(30, 150, 86, 34.4, 100.0, 1000L);
    RunCompare page = page();

    List<SimulationRun> shown = page.newestFirst(page.getRuns());
    assertEquals(3, shown.size());
    assertEquals(fourth, shown.get(0).getGemId());
    assertEquals(third, shown.get(1).getGemId());
    assertEquals(second, shown.get(2).getGemId());
    for (SimulationRun run : shown) {
      assertTrue(run.getGemId() != first, "the oldest run is not shown");
    }
    assertFalse(page.isCompareEmpty(page.getRuns()));
  }

  @Test
  void theAc5RunShowsExpected150Generated86AndMinus427Percent() {
    store(0, 150, 86, 34.4, 5123.456, 4_500_000L);
    RunCompare page = page();
    SimulationRun run = page.getRuns().get(0);
    List<String> lines = page.compareLines(run);
    assertEquals(page.rowLabels().size(), lines.size());
    assertTrue(lines.get(0).startsWith("Run 2026-05-12"));
    assertEquals("2026-05-12 09:08:07", lines.get(1));
    assertEquals("1 h 15 min 0 s", lines.get(2));
    assertEquals("34.4", lines.get(3));
    assertEquals("5123.46", lines.get(4));
    assertEquals("150", lines.get(5));
    assertEquals("86", lines.get(6));
    assertEquals("-42.7 %", lines.get(7));
  }

  @Test
  void fewerThanThreeRunsAreShownAsTheyAre() {
    store(0, 100, 110, 10.0, 1.0, 1000L);
    store(5, 100, 90, 10.0, 1.0, 1000L);
    RunCompare page = page();
    assertEquals(2, page.getRuns().size());
    List<SimulationRun> shown = page.newestFirst(page.getRuns());
    assertEquals("-10.0 %", page.compareLines(shown.get(0)).get(7));
    assertEquals("+10.0 %", page.compareLines(shown.get(1)).get(7));
  }

  @Test
  void noRunsGiveAHint() {
    RunCompare page = page();
    assertTrue(page.isCompareEmpty(page.getRuns()));
    assertTrue(page.newestFirst(page.getRuns()).isEmpty());
  }

  @Test
  void aRunningRunShowsThatItRuns() {
    getBackend().activate();
    long id = RunStore.createRun(new RunParameters(0, 2, 30, 2, 1.0,
        new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0))), START);
    RunCompare page = page();
    assertEquals("running", page.compareLines(page.getRuns().get(0)).get(2));
    assertEquals(id, page.getRuns().get(0).getGemId());
  }

  @Test
  void aNewRunReplacesTheOldestOfTheThree() {
    store(0, 10, 10, 1.0, 1.0, 1L);
    store(1, 10, 10, 1.0, 1.0, 1L);
    store(2, 10, 10, 1.0, 1.0, 1L);
    RunCompare page = page();
    long newest = store(3, 10, 10, 1.0, 1.0, 1L);
    getClients(0).activate();
    List<SimulationRun> shown = page.newestFirst(page.getRuns());
    assertEquals(3, shown.size());
    assertEquals(newest, shown.get(0).getGemId());
  }
}
