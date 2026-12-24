package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import ftdt.sim.RunParameters;
import ftdt.sim.RunResultValues;
import ftdt.sim.RunStore;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The comparison of the newest runs (SRS ANA-2, PER-5): selection, order and figures. */
class RunComparePageTest extends FtdtMockTestSetup {

  private static final double[] ENERGY = {120.5, 80.25, 60.0, 200.0, 150.5, 119.85};

  RunComparePageTest() {
    super(ClientSetup.of(1));
  }

  /** Stores a finished run with the given expected and generated packages; returns its id. */
  private long storeRun(int minute, int expected, int generated, double throughput) {
    getBackend().activate();
    long id = RunStore.createRun(new RunParameters(0, 2, 30, 2, 1.5,
        Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0)), LocalDateTime.of(2026, 3, 1, 12, minute, 0));
    List<RunResultValues.MachineValues> machines = new ArrayList<>();
    double total = 0;
    for (int i = 0; i < 6; i++) {
      machines.add(new RunResultValues.MachineValues(ENERGY[i], 0, 100 + i));
      total += ENERGY[i];
    }
    RunStore.finishRun(id, new RunResultValues(expected, generated, 60, throughput, 1, 1.74,
        Arrays.asList(36, 34, 16), total, new ArrayList<Double>(), machines),
        LocalDateTime.of(2026, 3, 1, 12, minute, 5), 336_000L);
    getClients(0).activate();
    return id;
  }

  private RunCompare openPage() {
    getBackend().activate();
    FtdtManager.getSimulationService();
    getClients(0).activate();
    ftdt.MockSingletons.loadSimulationServiceForClient();
    RunCompare page = new RunCompare();
    page.init();
    return page;
  }

  private static long idOf(SimulationRun run) {
    return run.getGemId();
  }

  @Test
  void fourRunsShowOnlyTheThreeNewestNewestFirst() {
    long a = storeRun(1, 150, 86, 34.4);
    long b = storeRun(2, 150, 90, 36.0);
    long c = storeRun(3, 150, 100, 40.0);
    long d = storeRun(4, 150, 110, 44.0);
    RunCompare page = openPage();
    List<SimulationRun> columns = page.getColumns();
    assertEquals(3, columns.size());
    assertEquals(d, idOf(columns.get(0)));
    assertEquals(c, idOf(columns.get(1)));
    assertEquals(b, idOf(columns.get(2)));
    assertTrue(page.hasColumns());
    getClients(0).activate();
    assertFalse(FtdtManager.isLoadedSimulationRun(a), "the oldest run is not loaded");
  }

  @Test
  void twoRunsShowTwoColumns() {
    long a = storeRun(1, 150, 86, 34.4);
    long b = storeRun(2, 150, 90, 36.0);
    RunCompare page = openPage();
    assertEquals(2, page.getColumns().size());
    assertEquals(b, idOf(page.getColumns().get(0)));
    assertEquals(a, idOf(page.getColumns().get(1)));
  }

  @Test
  void withoutRunsThePageShowsAHint() {
    RunCompare page = openPage();
    assertFalse(page.hasColumns());
    assertEquals(0, page.getColumns().size());
    assertEquals("No runs are stored yet.", page.getEmptyText());
  }

  @Test
  void theAc5RunShowsItsFigures() {
    storeRun(7, 150, 86, 34.4);
    RunCompare page = openPage();
    SimulationRun run = page.getColumns().get(0);
    assertEquals("Run 2026-03-01 12:07:00", page.getNameOf(run));
    List<String> lines = page.getLinesOf(run);
    assertEquals(7, lines.size());
    assertTrue(lines.get(0).startsWith("Started: 2026-03-01 "), lines.get(0));
    assertEquals("Real duration: 5 min 36 s", lines.get(1));
    assertEquals("Packages per hour: 34.4", lines.get(2));
    assertEquals("Total energy: 731.1 Wh", lines.get(3));
    assertEquals("Expected packages: 150", lines.get(4));
    assertEquals("Generated packages: 86", lines.get(5));
    assertEquals("Difference: -42.7 %", lines.get(6));
  }

  @Test
  void aRunWithMoreThanExpectedShowsAPositiveDifference() {
    storeRun(1, 80, 90, 36.0);
    RunCompare page = openPage();
    List<String> lines = page.getLinesOf(page.getColumns().get(0));
    assertEquals("Difference: 12.5 %", lines.get(6));
  }

  @Test
  void theColumnsAreAFreshListAtEveryRead() {
    storeRun(1, 150, 86, 34.4);
    RunCompare page = openPage();
    assertTrue(page.getColumns() != page.getColumns());
  }

  @Test
  void theBackButtonOpensTheRunList() {
    storeRun(1, 150, 86, 34.4);
    RunCompare page = openPage();
    assertEquals("", page.getLastRoute());
    page.openRunList().accept(null);
    assertEquals("/gui/RunList", page.getLastRoute());
  }

  @Test
  void theRunListButtonOpensTheComparison() {
    getBackend().activate();
    FtdtManager.getSimulationService();
    getClients(0).activate();
    ftdt.MockSingletons.loadSimulationServiceForClient();
    RunList list = new RunList();
    list.init();
    list.openCompare().accept(null);
    assertEquals("/gui/RunCompare", list.getLastRoute());
  }
}
