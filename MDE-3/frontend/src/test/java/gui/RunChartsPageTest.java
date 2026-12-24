package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.sim.RunParameters;
import ftdt.sim.RunResultValues;
import ftdt.sim.RunStore;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import mc.fenix.charts.gembarcharttypes.GemBarChartData;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The charts and the machine table of the results page (SRS ANA-4, ANA-5), AC-5 numbers. */
class RunChartsPageTest extends FtdtMockTestSetup {

  private static final LocalDateTime START = LocalDateTime.of(2026, 3, 1, 12, 0, 0);
  private static final String[] MACHINES = {"SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01"};
  private static final int[] OVERHEATING = {0, 1, 1, 5, 1, 1};
  private static final double[] ENERGY = {120.5, 80.25, 60.0, 200.0, 150.5, 120.0};

  RunChartsPageTest() {
    super(ClientSetup.of(1));
  }

  private static List<Double> series(int entries) {
    List<Double> list = new ArrayList<>();
    for (int i = 0; i < entries; i++) {
      list.add(1.0 + i);
    }
    return list;
  }

  private long storeRun(int hours, int minutes, int generated, int seriesEntries,
      double[] energies) {
    getBackend().activate();
    long id = RunStore.createRun(new RunParameters(0, hours, minutes, 2, 1.5,
        Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0)), START);
    List<RunResultValues.MachineValues> machines = new ArrayList<>();
    for (int i = 0; i < 6; i++) {
      machines.add(new RunResultValues.MachineValues(energies[i], OVERHEATING[i], 100 + i));
    }
    double total = 0;
    for (double e : energies) {
      total += e;
    }
    RunStore.finishRun(id, new RunResultValues(150, generated, 60, 34.4, 1, 1.74,
        Arrays.asList(36, 34, 16), total, series(seriesEntries), machines),
        START.plusMinutes(5), 4_500_000L);
    getClients(0).activate();
    return id;
  }

  private RunView openPage(long id) {
    getBackend().activate();
    FtdtManager.getSimulationService();
    FtdtManager.getOptimizationService();
    getClients(0).activate();
    ftdt.MockSingletons.loadSimulationServiceForClient();
    ftdt.MockSingletons.loadOptimizationServiceForClient();
    RunView page = new RunView();
    page.gui_RunView_run_RoutingId = (int) id;
    page.init();
    return page;
  }

  private static double number(Object value) {
    return ((Number) value).doubleValue();
  }

  private static List<Double> values(GemBarChartData data, int entry) {
    List<Double> result = new ArrayList<>();
    for (Object v : data.getEntries(entry).getDataList()) {
      result.add(number(v));
    }
    return result;
  }

  @Test
  void overheatingChartHasSixBarsInProcessOrder() {
    RunView page = openPage(storeRun(2, 30, 86, 150, ENERGY));
    GemBarChartData data = page.computeOverheatingData();
    assertEquals(Arrays.asList(MACHINES), data.getLabelsList());
    assertEquals(Arrays.asList(0.0, 1.0, 1.0, 5.0, 1.0, 1.0), values(data, 0));
  }

  @Test
  void machineEnergyChartHasSixBars() {
    RunView page = openPage(storeRun(2, 30, 86, 150, ENERGY));
    GemBarChartData data = page.computeMachineEnergyData();
    assertEquals(Arrays.asList(MACHINES), data.getLabelsList());
    assertEquals(Arrays.asList(120.5, 80.25, 60.0, 200.0, 150.5, 120.0), values(data, 0));
  }

  @Test
  void packagesPerHourChartHasHourLabels() {
    RunView page = openPage(storeRun(2, 30, 86, 150, ENERGY));
    GemBarChartData data = page.computePackagesPerHourData();
    assertEquals(Arrays.asList("h0", "h1", "h2"), data.getLabelsList());
    assertEquals(Arrays.asList(36.0, 34.0, 16.0), values(data, 0));
  }

  @Test
  void estimatedAgainstRealCharts() {
    RunView page = openPage(storeRun(2, 30, 86, 150, ENERGY));
    assertEquals(Arrays.asList("Estimated", "Real"),
        page.computeThroughputData().getLabelsList());
    assertEquals(Arrays.asList(60.0, 34.4), values(page.computeThroughputData(), 0));
    assertEquals(Arrays.asList(1.0, 1.74), values(page.computeTimePerPackageData(), 0));
  }

  @Test
  void energyLineIsLabelledInMinutesForAShortRun() {
    RunView page = openPage(storeRun(2, 30, 86, 150, ENERGY));
    assertEquals(150, page.computeEnergyData().getLabelsList().size());
    assertEquals("1", page.computeEnergyData().getLabelsList().get(0));
    assertEquals(150, page.computeEnergyData().getEntries(0).getDataList().size());
    assertTrue(page.getEnergyChartTitle().contains("minute"));
  }

  @Test
  void energyLineIsLabelledInHoursForALongRun() {
    RunView page = openPage(storeRun(10, 0, 86, 10, ENERGY));
    assertEquals(10, page.computeEnergyData().getLabelsList().size());
    assertTrue(page.getEnergyChartTitle().contains("hour"));
  }

  @Test
  void theTableSharesSumToHundredAndNameVacuumGripper01() {
    RunView page = openPage(storeRun(2, 30, 86, 150, ENERGY));
    assertEquals(Arrays.asList(MACHINES), page.getTableMachines());
    double sum = 0;
    for (String machine : page.getTableMachines()) {
      sum += Double.parseDouble(page.getTableCell(machine, 2));
    }
    assertEquals(100.0, sum, 0.1);
    assertEquals("VacuumGripper01", page.getTableCell("VacuumGripper01", 0));
    assertEquals("200.0", page.getTableCell("VacuumGripper01", 1));
    assertEquals("5", page.getTableCell("VacuumGripper01", 4));
    assertEquals("Most overheating events: VacuumGripper01 (5)", page.getMostOverheatingText());
  }

  @Test
  void energyPerPackageIsZeroWhenNoPackageWasGenerated() {
    RunView page = openPage(storeRun(2, 30, 0, 150, ENERGY));
    for (String machine : page.getTableMachines()) {
      assertEquals("0.0", page.getTableCell(machine, 3));
    }
  }

  @Test
  void sharesAreZeroWithoutEnergy() {
    RunView page = openPage(storeRun(2, 30, 0, 150, new double[] {0, 0, 0, 0, 0, 0}));
    for (String machine : page.getTableMachines()) {
      assertEquals("0.0", page.getTableCell(machine, 2));
    }
  }

  @Test
  void theChartDataObjectStaysTheSameBetweenReads() {
    RunView page = openPage(storeRun(2, 30, 86, 150, ENERGY));
    assertSame(page.computeOverheatingData(), page.computeOverheatingData());
    assertSame(page.computeEnergyData(), page.computeEnergyData());
  }
}
