package ftdt.sim;

import ftdt.MachineResult;
import ftdt.SimulationRun;
import ftdt.ingest.MachineCatalog;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

/** Example parameters and results of a run, with the checks that read them back. */
final class RunExamples {

  /** Equal values on purpose: they must not collapse into one. */
  static final List<Double> MULTIPLIERS = List.of(1.0, 0.5, 1.0, 2.0, 1.0, 1.5);

  static RunParameters parameters() {
    return new RunParameters(1, 2, 30, 100, 2.5, MULTIPLIERS);
  }

  /** Results whose energy series has the given length and repeats every ten entries. */
  static RunTotals totals(int seriesLength) {
    List<Double> series = new ArrayList<>();
    for (int i = 0; i < seriesLength; i++) {
      series.add(i % 10 + 0.25);
    }
    List<Double> minutes = new ArrayList<>();
    for (int i = 0; i < Math.min(seriesLength, 300); i++) {
      minutes.add(i % 7 + 0.5);
    }
    List<MachineTotals> machines = new ArrayList<>();
    List<String> names = MachineCatalog.machineNames();
    // handed in back to front: the store goes by name
    for (int i = names.size() - 1; i >= 0; i--) {
      machines.add(new MachineTotals(names.get(i), 10.5 + i, i, 100 + i));
    }
    return new RunTotals(60, 58, 24, 23.2, 2, 2.5862, List.of(24, 24, 10, 0), 1234.5, series, minutes, machines);
  }

  static void assertParameters(SimulationRun run) {
    assertEquals(1, run.getParams().getSimulationDays());
    assertEquals(2, run.getParams().getSimulationHours());
    assertEquals(30, run.getParams().getSimulationMinutes());
    assertEquals(100, run.getParams().getSpeedMultiplier());
    assertEquals(2.5, run.getParams().getPackageGenerationInterval());
    assertEquals(MULTIPLIERS, new ArrayList<>(run.getParams().getMachinePowerMultipliersList()));
    assertEquals(2.5, run.getVectorG());
    assertEquals(MULTIPLIERS, List.of(run.getVectorMSortingLine01(), run.getVectorMVacuumGripper02(),
        run.getVectorMConveyorBelt01(), run.getVectorMVacuumGripper01(),
        run.getVectorMMultiProcessing01(), run.getVectorMHighBay01()));
  }

  static MachineResult result(SimulationRun run, String machine) {
    List<MachineResult> found = new ArrayList<>();
    for (MachineResult result : run.getResultsList()) {
      if (result.getMachineName().equals(machine)) {
        found.add(result);
      }
    }
    assertEquals(1, found.size(), machine);
    return found.get(0);
  }

  static void assertTotals(SimulationRun run, RunTotals totals) {
    assertFalse(run.isRunning());
    assertEquals(totals.expectedPackages(), run.getExpectedPackages());
    assertEquals(totals.generatedPackages(), run.getGeneratedPackages());
    assertEquals(totals.estimatedThroughput(), run.getEstimatedThroughput());
    assertEquals(totals.realThroughput(), run.getRealThroughput());
    assertEquals(totals.estimatedTimePerPackage(), run.getEstimatedTimePerPackage());
    assertEquals(totals.realTimePerPackage(), run.getRealTimePerPackage());
    assertEquals(totals.totalEnergy(), run.getTotalEnergy());
    assertEquals(totals.packagesPerHour(), new ArrayList<>(run.getPackagesPerHourList()));
    assertEquals(totals.energySeries(), new ArrayList<>(run.getEnergySeriesList()));
    assertEquals(totals.energySeriesMinutes(), new ArrayList<>(run.getEnergySeriesMinutesList()));
    assertEquals(6, run.getResultsList().size());
    for (MachineTotals expected : totals.machines()) {
      MachineResult actual = result(run, expected.machineName());
      assertEquals(expected.energy(), actual.getEnergy(), expected.machineName());
      assertEquals(expected.overheatingCounter(), actual.getOverheatingCounter(), expected.machineName());
      assertEquals(expected.processedSteps(), actual.getProcessedSteps(), expected.machineName());
    }
  }

  private RunExamples() {
  }
}
