package gui;

import ftdt.FtdtManager;
import ftdt.MachineResult;
import ftdt.sim.MachineTotals;
import ftdt.sim.RunParameters;
import ftdt.sim.RunResults;
import ftdt.sim.RunStore;
import ftdt.sim.RunTotals;
import ftdt.sim.SharedRandom;
import ftdt.sim.SimulationEngine;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import mc.fenix.charts.gembarcharttypes.GemBarChartData;
import mc.fenix.charts.gemlinecharttypes.GemLineChartData;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;

/* The charts and the machine table of the run view. Guard 14 of the view is the results. */
class RunChartsGUITest extends FtdtMockTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2025, 5, 2, 9, 5, 3);
  private static final List<String> MACHINES = List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01");

  RunChartsGUITest() {
    super(ClientSetup.of(1));
  }

  private long store(int hours, int minutes, RunTotals totals) {
    getBackend().activate();
    FtdtManager.getSimulationService();
    long id = RunStore.createRun(new RunParameters(0, hours, minutes, 2, 1.0, Collections.nCopies(6, 1.0)), START)
        .getGemId();
    RunStore.finishRun(id, totals, START.plusMinutes(1), 60_000L);
    return id;
  }

  /** The run of AC-5, T = 150 min and g = 1.0, as the engine simulates it. */
  private static RunTotals acceptanceRunAc5() {
    SimulationEngine engine =
        new SimulationEngine(150 * 60_000L, 1.0, Collections.nCopies(6, 1.0), new SharedRandom(1));
    engine.advanceTo(engine.duration());
    engine.finish();
    return RunResults.of(engine).totals();
  }

  private static RunTotals totals(int generated, List<Integer> overheatings, double energy,
                                  List<Double> perHour, List<Double> perMinute) {
    List<MachineTotals> machines = new ArrayList<>();
    for (int i = 0; i < MACHINES.size(); i++) {
      machines.add(new MachineTotals(MACHINES.get(i), energy, overheatings.get(i), 1));
    }
    return new RunTotals(10, generated, 5, 4.5, 1, 1.6667, List.of(generated), 6 * energy, perHour, perMinute,
        machines);
  }

  private RunView openView(long runId) {
    getClients(0).activate();
    RunView page = new RunView();
    page.gui_RunView_run_RoutingId = (int) runId;
    page.init();
    return page;
  }

  private static List<Integer> bars(GemBarChartData data) {
    return new ArrayList<>(data.getEntriesList().get(0).getDataList());
  }

  private static List<String> column(RunView page, java.util.function.Function<MachineResult, String> cell) {
    List<String> values = new ArrayList<>();
    for (MachineResult machine : page.getIt23Iterable()) {
      values.add(cell.apply(machine));
    }
    return values;
  }

  @Test
  void chartsAndTabulatesTheRunOfAc5() {
    RunView page = openView(store(2, 30, acceptanceRunAc5()));

    GemBarChartData overheating = page.getOverheatingChartData();
    assertEquals(MACHINES, new ArrayList<>(overheating.getLabelsList()));
    assertEquals(List.of(0, 1, 1, 5, 1, 1), bars(overheating));
    assertEquals(List.of("h0", "h1", "h2"), new ArrayList<>(page.getPerHourChartData().getLabelsList()));
    assertEquals(List.of(36, 34, 16), bars(page.getPerHourChartData()));

    assertEquals(MACHINES, column(page, page::getCellMachineValue));
    assertEquals(List.of("0", "1", "1", "5", "1", "1"), column(page, page::getCellOverheatingValue));
    double shares = column(page, page::getCellShareValue).stream().mapToDouble(Double::parseDouble).sum();
    assertEquals(100.0, shares, 0.1);
    double energy = column(page, page::getCellEnergyValue).stream().mapToDouble(Double::parseDouble).sum();
    assertEquals(731.10, energy, 0.05);
    double perPackage = column(page, page::getCellPerPackageValue).stream().mapToDouble(Double::parseDouble).sum();
    assertEquals(731.10 / 86, perPackage, 0.05);
    assertEquals("Most overheating events: VacuumGripper01 (5)", page.getMostOverheatedValue());

    assertEquals(MACHINES, new ArrayList<>(page.getEnergyMachineChartData().getLabelsList()));
  }

  @Test
  void aShortRunChartsItsEnergyPerMinute() {
    RunView page = openView(store(2, 30, acceptanceRunAc5()));

    GemLineChartData data = page.getEnergyTimeChartData();

    assertEquals(150, data.getLabelsList().size());
    assertEquals("0 min", data.getLabelsList().get(0));
    assertEquals("total energy per minute (Wh)", data.getEntriesList().get(0).getLabel());
    assertEquals(731.10, data.getEntriesList().get(0).getDataList().stream().mapToDouble(d -> d).sum(), 0.05);
    assertSame(data, page.getEnergyTimeChartData(), "an unchanged chart keeps its data");
    assertSame(page.getOverheatingChartData(), page.getOverheatingChartData());
  }

  @Test
  void theLimitBetweenMinutesAndHoursIs300Minutes() {
    RunTotals series = totals(4, List.of(0, 0, 0, 0, 0, 0), 1.0, List.of(3.0, 2.0, 1.0),
        List.of(0.5, 0.25));

    GemLineChartData atLimit = openView(store(5, 0, series)).getEnergyTimeChartData();
    GemLineChartData beyond = openView(store(5, 1, series)).getEnergyTimeChartData();

    assertEquals(List.of("0 min", "1 min"), new ArrayList<>(atLimit.getLabelsList()));
    assertEquals(List.of("0 h", "1 h", "2 h"), new ArrayList<>(beyond.getLabelsList()));
    assertEquals(List.of(3.0, 2.0, 1.0), new ArrayList<>(beyond.getEntriesList().get(0).getDataList()));
  }

  @Test
  void comparesEstimatedAndRealValues() {
    RunView page = openView(store(1, 0, totals(4, List.of(0, 0, 0, 0, 0, 0), 1.0, List.of(1.0), List.of(1.0))));

    assertEquals(List.of("estimated 5", "real 4.50"),
        new ArrayList<>(page.getThroughputChartData().getLabelsList()));
    assertEquals(List.of("estimated 1 min", "real 1.67 min"),
        new ArrayList<>(page.getPackageTimeChartData().getLabelsList()));
    // a JVM has to round what the browser draws exactly
    assertEquals(List.of(1, 2), bars(page.getPackageTimeChartData()));
  }

  @Test
  void namesEveryMachineThatSharesTheMostOverheatings() {
    RunView page = openView(store(1, 0, totals(4, List.of(0, 3, 1, 3, 0, 0), 1.0, List.of(1.0), List.of(1.0))));

    assertEquals("Most overheating events: VacuumGripper02, VacuumGripper01 (3)", page.getMostOverheatedValue());
  }

  @Test
  void namesNoMachineWithoutOverheatingAndSharesNothingOfNoEnergy() {
    RunView page = openView(store(1, 0, totals(0, List.of(0, 0, 0, 0, 0, 0), 0.0, List.of(0.0), List.of(0.0))));

    assertEquals("No machine overheated.", page.getMostOverheatedValue());
    assertEquals(Collections.nCopies(6, "0.00"), column(page, page::getCellShareValue));
    assertEquals(Collections.nCopies(6, "0.00"), column(page, page::getCellPerPackageValue));
  }

  @Test
  void aRunningRunHasNoCharts() {
    getBackend().activate();
    FtdtManager.getSimulationService();
    long id = RunStore.createRun(new RunParameters(0, 1, 0, 2, 1.0, Collections.nCopies(6, 1.0)), START).getGemId();

    assertFalse(openView(id).getGuard14Condition(), "no results, so no table and no charts");
  }
}
