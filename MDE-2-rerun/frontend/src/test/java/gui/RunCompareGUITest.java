package gui;

import ftdt.FtdtManager;
import ftdt.SimulationRun;
import ftdt.SimulationService;
import ftdt.sim.RunParameters;
import ftdt.sim.RunResults;
import ftdt.sim.RunStore;
import ftdt.sim.RunTotals;
import ftdt.sim.SharedRandom;
import ftdt.sim.SimulationEngine;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/* The comparison of the three most recent runs. Iteration 1 are its columns. */
class RunCompareGUITest extends FtdtMockTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2025, 5, 2, 9, 5, 3);

  RunCompareGUITest() {
    super(ClientSetup.of(1));
  }

  @BeforeEach
  void nothingRemembered() {
    RunNavigation.lastOpened = 0;
    RunNavigation.comparisonOpened = false;
  }

  private SimulationService backendService() {
    getBackend().activate();
    return FtdtManager.getSimulationService();
  }

  private long createRun(int minute) {
    getBackend().activate();
    return RunStore.createRun(new RunParameters(0, 2, 30, 2, 1.0, Collections.nCopies(6, 1.0)),
        START.plusMinutes(minute)).getGemId();
  }

  /** Ends the run with the results of AC-5, T = 150 min and g = 1.0, as the engine simulates it. */
  private void finishAsAc5(long runId, long realMillis) {
    SimulationEngine engine =
        new SimulationEngine(150 * 60_000L, 1.0, Collections.nCopies(6, 1.0), new SharedRandom(1));
    engine.advanceTo(engine.duration());
    engine.finish();
    RunTotals totals = RunResults.of(engine).totals();
    getBackend().activate();
    RunStore.finishRun(runId, totals, START.plusHours(1), realMillis);
  }

  private RunCompare openPage() {
    backendService();
    getClients(0).activate();
    RunCompare page = new RunCompare();
    page.init();
    return page;
  }

  private static List<SimulationRun> columns(RunCompare page) {
    page.getHintTextValue();
    List<SimulationRun> columns = new ArrayList<>();
    for (SimulationRun compared : page.getIt1Iterable()) {
      columns.add(compared);
    }
    return columns;
  }

  private static List<String> names(RunCompare page) {
    List<String> names = new ArrayList<>();
    for (SimulationRun compared : columns(page)) {
      names.add(page.getRunColumnTitle(compared));
    }
    return names;
  }

  private static List<String> lines(RunCompare page, int column) {
    SimulationRun compared = columns(page).get(column);
    return List.of(page.getStartTextValue(compared), page.getDurationTextValue(compared),
        page.getThroughputTextValue(compared), page.getEnergyTextValue(compared),
        page.getExpectedTextValue(compared), page.getGeneratedTextValue(compared),
        page.getDifferenceTextValue(compared));
  }

  @Test
  void showsTheThreeNewestOfFourRunsNewestFirst() {
    for (int minute = 0; minute < 4; minute++) {
      finishAsAc5(createRun(minute), 1000);
    }

    RunCompare page = openPage();

    assertEquals(List.of("Run 2025-05-02 09:08:03", "Run 2025-05-02 09:07:03", "Run 2025-05-02 09:06:03"),
        names(page));
    assertEquals("The most recent runs, newest first.", page.getHintTextValue());
  }

  @Test
  void showsTheFiguresOfTheRunOfAc5() {
    finishAsAc5(createRun(0), 4_500_000L);

    RunCompare page = openPage();

    assertEquals(List.of("Start date: 2025-05-02 09:05:03", "Real duration: 1 h 15 min 0 s",
        "Packages per hour: 34.40", "Total energy: 731.10 Wh", "Expected packages: 150",
        "Generated packages: 86", "Difference: -42.7 %"), lines(page, 0));
  }

  @Test
  void showsAsManyRunsAsThereAre() {
    finishAsAc5(createRun(0), 1000);

    assertEquals(List.of("Run 2025-05-02 09:05:03"), names(openPage()));
  }

  @Test
  void saysThatThereAreNoRunsToCompare() {
    RunCompare page = openPage();

    assertEquals(List.of(), names(page));
    assertEquals("No stored runs to compare.", page.getHintTextValue());
  }

  @Test
  void aRunningRunHasNoResultsUntilItEnds() {
    long run = createRun(0);
    backendService().setActiveRunId(run);
    RunCompare page = openPage();
    assertEquals(List.of("Start date: 2025-05-02 09:05:03", "Real duration: running", "Packages per hour: -",
        "Total energy: -", "Expected packages: -", "Generated packages: -", "Difference: -"), lines(page, 0));

    finishAsAc5(run, 1000);
    SimulationService service = backendService();
    service.setActiveRunId(0L);
    service.setLastEndedRunId(run);
    getClients(0).activate();

    assertEquals("Generated packages: 86", lines(page, 0).get(5));
    assertEquals("Difference: -42.7 %", lines(page, 0).get(6));
  }

  @Test
  void aRunThatStartsJoinsTheOpenComparison() {
    finishAsAc5(createRun(0), 1000);
    RunCompare page = openPage();

    long started = createRun(1);
    backendService().setActiveRunId(started);
    getClients(0).activate();

    assertEquals(List.of("Run 2025-05-02 09:06:03", "Run 2025-05-02 09:05:03"), names(page));
  }

  @Test
  void anInterruptedRunHasNoDifference() {
    long run = createRun(0);
    getBackend().activate();
    RunStore.endInterrupted(run, START.plusMinutes(1));

    List<String> lines = lines(openPage(), 0);

    assertEquals("Expected packages: 0", lines.get(4));
    assertEquals("Difference: -", lines.get(6));
  }

  @Test
  void aColumnOpensItsRun() {
    long run = createRun(0);
    RunCompare page = openPage();

    page.resultsButtonLeftClick(null, columns(page).get(0));

    assertEquals(run, RunNavigation.lastOpened);
  }

  @Test
  void theRunListLinksToTheComparison() {
    backendService();
    getClients(0).activate();
    RunList list = new RunList();
    list.init();

    list.compareButtonLeftClick(null);

    assertTrue(RunNavigation.comparisonOpened);
  }

  @Test
  void writesTheDifferenceWithItsSignAndOneDecimal() {
    assertEquals("-10.0 %", RunTexts.differenceInPercent(40, 36));
    assertEquals("0.0 %", RunTexts.differenceInPercent(36, 36));
    assertEquals("25.0 %", RunTexts.differenceInPercent(4, 5));
    assertEquals("0.0 %", RunTexts.differenceInPercent(100_000, 99_999));
  }
}
