package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** Table 4.3 values for the acceptance runs AC-2 to AC-6 and the formulas behind them. */
class RunResultsTest {

  private static List<Double> ones() {
    return Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
  }

  private static SimulationEngine engine(long minutes, double g, List<Double> m) {
    return new SimulationEngine(minutes * 60_000L, g, m, new SharedRandom(42));
  }

  private static RunResults run(long minutes, double g, List<Double> m) {
    SimulationEngine e = engine(minutes, g, m);
    e.advanceTo(minutes * 60_000L);
    e.finish();
    return RunResults.of(e);
  }

  private static void assertWithin(double expected, double actual, double fraction, String what) {
    assertTrue(Math.abs(actual - expected) <= expected * fraction,
        what + ": expected " + expected + " +/- " + fraction * 100 + " % but was " + actual);
  }

  private static void assertCount(int expected, int actual, String what) {
    long tolerance = Math.max(1, Math.round(expected * 0.05));
    assertTrue(Math.abs(expected - actual) <= tolerance,
        what + ": expected " + expected + " +/- " + tolerance + " but was " + actual);
  }

  private static double sum(List<Double> values) {
    double s = 0;
    for (double v : values) {
      s += v;
    }
    return s;
  }

  // ----------------------------------------------------------------- AC-2 to AC-6

  @Test
  void ac2() {
    RunResults r = run(5, 5, ones());
    assertEquals(1, r.expectedPackages());
    assertEquals(1, r.generatedPackages());
    assertEquals(1, r.completedPackages());
    assertEquals(12, r.estimatedThroughput());
    assertEquals(12.0, r.realThroughput(), 1e-9);
    assertEquals(5, r.estimatedTimePerPackage());
    assertEquals(5.0, r.realTimePerPackage(), 1e-9);
    assertEquals(Arrays.asList(1), r.packagesPerHour());
    assertEquals(173.28, r.averageLeadTimeSeconds(), 1e-9);
    assertWithin(16.88, r.totalEnergy(), 0.05, "total energy");
    assertEquals(Arrays.asList(1, 1, 1, 2, 1, 1), r.processedSteps());
    assertEquals(Arrays.asList(0, 0, 0, 0, 0, 0), r.overheatingCounters());
    assertEquals(r.totalEnergy() / 1, r.energyPerPackage(), 1e-9);
    assertEquals(1, r.packagesRed() + r.packagesBlue() + r.packagesWhite());
  }

  @Test
  void ac3() {
    RunResults r = run(10, 3, ones());
    assertEquals(4, r.expectedPackages(), "ceil(10 / 3)");
    assertEquals(4, r.generatedPackages());
    assertEquals(3, r.completedPackages());
    assertEquals(24, r.estimatedThroughput());
    assertEquals(24.0, r.realThroughput(), 1e-9);
    assertEquals(2, r.estimatedTimePerPackage());
    assertEquals(2.5, r.realTimePerPackage(), 1e-9);
    assertEquals(Arrays.asList(4), r.packagesPerHour());
    assertWithin(39.78, r.totalEnergy(), 0.05, "total energy");
  }

  @Test
  void ac4() {
    RunResults r = run(60, 1.5, ones());
    assertEquals(40, r.expectedPackages());
    assertCount(36, r.generatedPackages(), "generated");
    assertCount(33, r.completedPackages(), "completed");
    assertEquals(40, r.estimatedThroughput());
    assertEquals(36.0, r.realThroughput(), 0.0001);
    assertEquals(1, r.estimatedTimePerPackage());
    assertEquals(1.67, r.realTimePerPackage(), 0.005);
    assertEquals(Arrays.asList(36), r.packagesPerHour());
    assertEquals(2, (int) r.overheatingCounters().get(MachineModel.VACUUM_GRIPPER_01));
    assertWithin(293.40, r.totalEnergy(), 0.05, "total energy");
    assertEquals(r.totalEnergy() / 36, r.energyPerPackage(), 1e-9);
  }

  @Test
  void ac5() {
    RunResults r = run(150, 1.0, ones());
    assertEquals(150, r.expectedPackages());
    assertCount(86, r.generatedPackages(), "generated");
    assertCount(83, r.completedPackages(), "completed");
    assertEquals(60, r.estimatedThroughput());
    assertEquals(1, r.estimatedTimePerPackage());
    assertEquals(Arrays.asList(36, 34, 16), r.packagesPerHour());
    int[] expected = {0, 1, 1, 5, 1, 1};
    for (int i = 0; i < 6; i++) {
      assertTrue(Math.abs(expected[i] - r.overheatingCounters().get(i)) <= 1, "machine " + i);
    }
    assertWithin(731.10, r.totalEnergy(), 0.05, "total energy");
  }

  @Test
  void ac6() {
    RunResults r = run(1440, 2.5, Arrays.asList(1.0, 2.0, 1.0, 2.0, 1.0, 1.0));
    assertEquals(576, r.expectedPackages());
    assertCount(576, r.generatedPackages(), "generated");
    assertCount(576, r.completedPackages(), "completed");
    assertEquals(24, r.estimatedThroughput());
    assertEquals(2, r.estimatedTimePerPackage());
    assertEquals(24, r.packagesPerHour().size());
    int total = 0;
    for (int n : r.packagesPerHour()) {
      total += n;
    }
    assertEquals(r.generatedPackages(), total);
    int[] expected = {0, 4, 4, 32, 4, 4};
    for (int i = 0; i < 6; i++) {
      assertTrue(Math.abs(expected[i] - r.overheatingCounters().get(i)) <= 1, "machine " + i);
    }
    assertWithin(5578.14, r.totalEnergy(), 0.05, "total energy");
  }

  // ----------------------------------------------------------------- energy series

  @Test
  void seriesIsPerMinuteUpTo300MinutesAndPerHourBeyond() {
    assertEquals(60, run(60, 1.5, ones()).energySeries().size());
    assertEquals(150, run(150, 1.0, ones()).energySeries().size());
    assertEquals(300, run(300, 2.0, ones()).energySeries().size());
    assertEquals(6, run(301, 2.0, ones()).energySeries().size(), "5 full hours + a partial one");
    assertEquals(24, run(1440, 2.5, ones()).energySeries().size());
  }

  @Test
  void seriesSumsToTheTotalEnergyAndMachinesSumToTheTotal() {
    for (RunResults r : Arrays.asList(run(60, 1.5, ones()), run(150, 1.0, ones()),
        run(1440, 2.5, ones()), run(301, 2.0, ones()))) {
      assertEquals(r.totalEnergy(), sum(r.energySeries()), 1e-6);
      assertEquals(r.totalEnergy(), sum(r.machineEnergy()), 1e-6);
    }
  }

  @Test
  void theFirstSeriesEntryCoversTheFirstMinuteAtActiveAndIdlePower() {
    RunResults r = run(60, 1.5, ones());
    // minute 1: no machine overheats yet, so every machine draws at least the idle power
    double idleMinute = 6 * SimConstants.IDLE_ENERGY_USAGE / 60.0;
    double activeMinute = 6 * SimConstants.ACTIVE_ENERGY_USAGE / 60.0;
    assertTrue(r.energySeries().get(0) >= idleMinute);
    assertTrue(r.energySeries().get(0) <= activeMinute);
    // active seconds in the first minute (Table 4.2, one package): SortingLine01 5.28,
    // VacuumGripper02 12 + 16 + 2 + 3, ConveyorBelt01 3.68, VacuumGripper01 7 + 5 + 5,
    // MultiProcessing01 7.72 (starts at 52.28 s), HighBay01 0
    double activeSeconds = 5.28 + 33 + 3.68 + 17 + 7.72;
    double expected = (activeSeconds * SimConstants.ACTIVE_ENERGY_USAGE
        + (360 - activeSeconds) * SimConstants.IDLE_ENERGY_USAGE) / 3600.0;
    assertEquals(expected, r.energySeries().get(0), 1e-6);
  }

  @Test
  void aStoppedRunKeepsTheConfiguredDurationAndEndsWithAPartialInterval() {
    SimulationEngine e = engine(10, 3, ones());
    e.advanceTo(4 * 60_000L + 30_000L);
    e.finish();
    RunResults r = RunResults.of(e);
    assertEquals(4, r.expectedPackages(), "based on T = 10, not on the stop instant");
    assertEquals(5, r.energySeries().size(), "4 full minutes and the last half minute");
    assertEquals(r.totalEnergy(), sum(r.energySeries()), 1e-6);
    assertEquals(2, r.generatedPackages());
    assertEquals(24, r.estimatedThroughput());
    assertEquals(10.0 / 2, r.realTimePerPackage(), 1e-9, "T / N with the configured T");
    assertEquals(12.0, r.realThroughput(), 1e-9, "N / (T / 60) with the configured T");
  }

  // ----------------------------------------------------------------- edge cases

  @Test
  void aRunWithoutDurationHasNoResults() {
    SimulationEngine e = new SimulationEngine(0, 1, ones(), new SharedRandom(1));
    assertThrows(IllegalArgumentException.class, () -> RunResults.of(e));
  }

  @Test
  void expectedPackagesRoundUp() {
    assertEquals(4, run(10, 3, ones()).expectedPackages());
    assertEquals(1, run(1, 5, ones()).expectedPackages());
    assertEquals(40, run(60, 1.5, ones()).expectedPackages());
    assertEquals(2, run(2, 1.5, ones()).expectedPackages());
  }

  @Test
  void leadTimeIsZeroWhenNothingIsCompleted() {
    SimulationEngine e = engine(10, 3, ones());
    e.advanceTo(60_000);
    RunResults r = RunResults.of(e);
    assertEquals(0, r.completedPackages());
    assertEquals(0.0, r.averageLeadTimeSeconds());
  }

  // ----------------------------------------------------------------- stored values

  @Test
  void storedValuesEqualTheComputedValues() {
    RunResults r = run(150, 1.0, ones());
    RunResultValues v = r.toStoredValues();
    assertEquals(r.expectedPackages(), v.expectedPackages());
    assertEquals(r.generatedPackages(), v.generatedPackages());
    assertEquals(r.estimatedThroughput(), v.estimatedThroughput());
    assertEquals(r.realThroughput(), v.realThroughput());
    assertEquals(r.estimatedTimePerPackage(), v.estimatedTimePerPackage());
    assertEquals(r.realTimePerPackage(), v.realTimePerPackage());
    assertEquals(r.packagesPerHour(), v.packagesPerHour());
    assertEquals(r.totalEnergy(), v.totalEnergy());
    assertEquals(r.energySeries(), v.energySeries());
    assertEquals(6, v.machines().size());
    for (int i = 0; i < 6; i++) {
      assertEquals(r.machineEnergy().get(i), v.machines().get(i).energy());
      assertEquals(r.overheatingCounters().get(i), (Integer) v.machines().get(i).overheatingCounter());
      assertEquals(r.processedSteps().get(i), (Integer) v.machines().get(i).processedSteps());
    }
  }
}
