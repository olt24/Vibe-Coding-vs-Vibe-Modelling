package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.MachineResult;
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

/**
 * The charts and the machine table of the run view (SRS ANA-4, ANA-5) for a stored run built from
 * the numbers of acceptance case AC-5: the overheating events per machine are 0, 1, 1, 5, 1, 1.
 */
class RunChartsTest extends FtdtMockTestSetup {

  private static final String[] ORDER = {"SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01"};
  private static final int[] AC5 = {0, 1, 1, 5, 1, 1};
  private static final double[] ENERGY = {2.35, 4.48, 2.39, 4.61, 4.64, 5.58};

  RunChartsTest() {
    super(ClientSetup.of(1));
  }

  private static List<Double> ones() {
    return new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0));
  }

  /** A finished run with T = minutes and the AC-5 counters; the energies are those above. */
  private long storeRun(int hours, int minutes, int generated, int seriesEntries,
      List<Integer> perHour) {
    getBackend().activate();
    long id = RunStore.createRun(new RunParameters(0, hours, minutes, 2, 1.0, ones()),
        LocalDateTime.of(2026, 5, 12, 9, 8, 7));
    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    run.setRunning(false);
    run.setGeneratedPackages(generated);
    run.setExpectedPackages(60);
    run.setEstimatedThroughput(60);
    run.setRealThroughput(55.2);
    run.setEstimatedTimePerPackage(1);
    run.setRealTimePerPackage(1.09);
    double total = 0;
    for (int i = 0; i < 6; i++) {
      MachineResult result = run.getResultsList().get(i);
      result.setEnergy(ENERGY[i]);
      result.setOverheatingCounter(AC5[i]);
      total += ENERGY[i];
    }
    run.setTotalEnergy(total);
    for (int i = 0; i < perHour.size(); i++) {
      run.addPackagesPerHour(i, perHour.get(i));
    }
    for (int i = 0; i < seriesEntries; i++) {
      run.addEnergySeries(i, total / seriesEntries);
    }
    return id;
  }

  private RunView viewOf(long id) {
    getBackend().activate();
    SimulationRun run = FtdtManager.getSimulationRunSure(id);
    SimulationService service = FtdtManager.getSimulationService();
    getClients(0).activate();
    RunView view = new RunView();
    view.setSimulationService(service);
    view.setRun(run);
    view.init();
    return view;
  }

  @Test
  void sixOverheatingBarsShowTheAc5NumbersInProcessOrder() {
    RunView view = viewOf(storeRun(0, 5, 5, 5, Arrays.asList(5)));
    var data = view.overheatingChartData(view.getRun());
    assertEquals(Arrays.asList(ORDER), data.getLabelsList());
    assertEquals(1, data.getEntriesList().size());
    assertEquals(Arrays.asList(0, 1, 1, 5, 1, 1), data.getEntriesList().get(0).getDataList());
  }

  @Test
  void theShareColumnAddsUpTo100AndVacuumGripper01HasTheMostEvents() {
    RunView view = viewOf(storeRun(0, 5, 5, 5, Arrays.asList(5)));
    double sum = 0;
    for (String machine : ORDER) {
      sum += Double.parseDouble(view.tableShare(machine, view.getRun()));
    }
    assertEquals(100.0, sum, 0.1);
    assertEquals("Most overheating events (5): VacuumGripper01",
        view.mostOverheatingInfo(view.getRun()));
    assertEquals("5", view.tableEvents("VacuumGripper01", view.getRun()));
    assertEquals("4.61", view.tableEnergy("VacuumGripper01", view.getRun()));
    assertEquals("0.92", view.tablePerPackage("VacuumGripper01", view.getRun()));
    assertEquals(Arrays.asList(ORDER), view.machineNames());
  }

  @Test
  void theEnergyPerPackageIsZeroWithoutPackagesInTheTable() {
    RunView view = viewOf(storeRun(0, 5, 0, 5, Arrays.asList()));
    for (String machine : ORDER) {
      assertEquals("0.00", view.tablePerPackage(machine, view.getRun()));
    }
    assertTrue(view.hourlyChartData(view.getRun()).getLabelsList().isEmpty());
  }

  @Test
  void thePackagesPerHourAreLabelledH0H1H2() {
    RunView view = viewOf(storeRun(2, 30, 86, 150, Arrays.asList(36, 34, 16)));
    var data = view.hourlyChartData(view.getRun());
    assertEquals(Arrays.asList("h0", "h1", "h2"), data.getLabelsList());
    assertEquals(Arrays.asList(36, 34, 16), data.getEntriesList().get(0).getDataList());
  }

  @Test
  void estimatedAndRealAreTwoBarsEach() {
    RunView view = viewOf(storeRun(0, 5, 5, 5, Arrays.asList(5)));
    var throughput = view.throughputChartData(view.getRun());
    assertEquals(Arrays.asList("Estimated", "Real"), throughput.getLabelsList());
    assertEquals(Arrays.asList(60, 55), throughput.getEntriesList().get(0).getDataList());
    var time = view.timeChartData(view.getRun());
    assertEquals(Arrays.asList("Estimated", "Real"), time.getLabelsList());
    assertEquals(Arrays.asList(60, 65), time.getEntriesList().get(0).getDataList());
  }

  @Test
  void theEnergyLineIsLabelledInMinutesUpToT300AndInHoursAbove() {
    RunView shortRun = viewOf(storeRun(0, 5, 5, 5, Arrays.asList(5)));
    var minutes = shortRun.energyChartData(shortRun.getRun());
    assertEquals(Arrays.asList("1 min", "2 min", "3 min", "4 min", "5 min"),
        minutes.getLabelsList());
    assertEquals(5, minutes.getEntriesList().get(0).getDataList().size());
    assertTrue(shortRun.energyTitleInfo(shortRun.getRun()).contains("minute"));

    RunView longRun = viewOf(storeRun(23, 0, 300, 23, Arrays.asList(10)));
    var hours = longRun.energyChartData(longRun.getRun());
    assertEquals(23, hours.getLabelsList().size());
    assertEquals("1 h", hours.getLabelsList().get(0));
    assertTrue(longRun.energyTitleInfo(longRun.getRun()).contains("hour"));
  }

  @Test
  void theEnergyPerMachineHasSixBarsInMilliWattHours() {
    RunView view = viewOf(storeRun(0, 5, 5, 5, Arrays.asList(5)));
    var data = view.machineEnergyChartData(view.getRun());
    assertEquals(Arrays.asList(ORDER), data.getLabelsList());
    assertEquals(Arrays.asList(2350, 4480, 2390, 4610, 4640, 5580),
        data.getEntriesList().get(0).getDataList());
  }

  @Test
  void aChartIsBuiltOnceAndReusedWhileTheRunIsUnchanged() {
    RunView view = viewOf(storeRun(0, 5, 5, 5, Arrays.asList(5)));
    var first = view.overheatingChartData(view.getRun());
    assertSame(first, view.overheatingChartData(view.getRun()));
    var energy = view.energyChartData(view.getRun());
    assertSame(energy, view.energyChartData(view.getRun()));
    getBackend().activate();
    view.getRun().setGeneratedPackages(6);
    getClients(0).activate();
    assertTrue(first != view.overheatingChartData(view.getRun()), "rebuilt after a change");
  }

  @Test
  void aMissingRunGivesEmptyCharts() {
    getBackend().activate();
    SimulationService service = FtdtManager.getSimulationService();
    getClients(0).activate();
    RunView view = new RunView();
    view.setSimulationService(service);
    view.setRun(null);
    assertNotNull(view.overheatingChartData(null));
    assertTrue(view.hourlyChartData(null).getLabelsList().isEmpty());
    assertTrue(view.energyChartData(null).getLabelsList().isEmpty());
    assertEquals("No machine overheated", view.mostOverheatingInfo(null));
  }
}
