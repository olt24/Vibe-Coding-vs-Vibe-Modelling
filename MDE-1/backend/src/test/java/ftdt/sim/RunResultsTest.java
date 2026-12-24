package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** Every value of SRS Table 4.3 for the acceptance runs, the energy series and edge cases. */
class RunResultsTest {

  private static final long MIN = 60_000L;

  private static List<Double> ones() {
    return new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0));
  }

  private static SimulationEngine run(double g, List<Double> m, long minutes) {
    SimulationEngine e = new SimulationEngine(g, m, new SharedRandom(1));
    e.advanceTo(minutes * MIN);
    e.finish();
    return e;
  }

  private static void assertCount(int expected, int actual, String what) {
    assertEquals(expected, actual, Math.max(1.0, expected * 0.05), what);
  }

  private static void assertEnergy(double expected, double actual, String what) {
    assertEquals(expected, actual, expected * 0.05, what);
  }

  private static double sum(List<Double> values) {
    double total = 0;
    for (double value : values) {
      total += value;
    }
    return total;
  }

  // --- AC-2 to AC-6 -----------------------------------------------------------------------------

  @Test
  void ac2() {
    RunResults r = RunResults.of(run(5, ones(), 5), 5, 5);
    assertEquals(1, r.getExpectedPackages());
    assertEquals(1, r.getGeneratedPackages());
    assertEquals(1, r.getCompletedPackages());
    assertEquals(173.28, r.getAverageLeadTimeSeconds(), 1e-9);
    assertEnergy(16.88, r.getTotalEnergy(), "total");
    double[] perMachine = {2.14, 2.88, 2.10, 3.17, 2.88, 3.71};
    for (int i = 0; i < 6; i++) {
      assertEnergy(perMachine[i], r.getEnergyPerMachine().get(i), r.getMachineNames().get(i));
    }
    assertEquals(Arrays.asList(1, 1, 1, 2, 1, 1), r.getProcessedSteps());
    assertEquals(Arrays.asList(0, 0, 0, 0, 0, 0), r.getOverheatingCounters());
    assertEquals(Arrays.asList(1), r.getPackagesPerHour());
    assertEquals(1, r.getPackagesOfColour(PackageColour.RED) + r.getPackagesOfColour(PackageColour.BLUE)
        + r.getPackagesOfColour(PackageColour.WHITE));
    assertEquals(r.getTotalEnergy() / 1, r.getEnergyPerPackage(), 1e-12);
    assertEquals(12, r.getEstimatedThroughput()); // 1 / (5/60) = 12 per hour
    assertEquals(12.0, r.getRealThroughput(), 1e-9);
    assertEquals(5, r.getEstimatedTimePerPackage());
    assertEquals(5.0, r.getRealTimePerPackage(), 1e-9);
  }

  @Test
  void ac3() {
    RunResults r = RunResults.of(run(3, ones(), 10), 10, 3);
    assertEquals(4, r.getExpectedPackages());
    assertEquals(4, r.getGeneratedPackages());
    assertEquals(3, r.getCompletedPackages());
    assertEnergy(39.78, r.getTotalEnergy(), "total");
    assertEquals(Arrays.asList(0, 0, 0, 0, 0, 0), r.getOverheatingCounters());
    assertEquals(Arrays.asList(4), r.getPackagesPerHour());
  }

  @Test
  void ac4() {
    RunResults r = RunResults.of(run(1.5, ones(), 60), 60, 1.5);
    assertEquals(40, r.getExpectedPackages());
    assertCount(36, r.getGeneratedPackages(), "generated");
    assertCount(33, r.getCompletedPackages(), "completed");
    assertEquals(Arrays.asList(36), r.getPackagesPerHour());
    assertEquals(36.00, r.getRealThroughput(), 0.005);
    assertEquals(1.67, r.getRealTimePerPackage(), 0.005);
    assertEquals(40, r.getEstimatedThroughput());
    assertEquals(1, r.getEstimatedTimePerPackage());
    assertEnergy(293.40, r.getTotalEnergy(), "total");
    assertEquals(Arrays.asList(0, 0, 0, 2, 0, 0), r.getOverheatingCounters());
  }

  @Test
  void ac5() {
    RunResults r = RunResults.of(run(1.0, ones(), 150), 150, 1.0);
    assertEquals(150, r.getExpectedPackages());
    assertCount(86, r.getGeneratedPackages(), "generated");
    assertCount(83, r.getCompletedPackages(), "completed");
    assertEquals(Arrays.asList(36, 34, 16), r.getPackagesPerHour());
    assertEquals(60, r.getEstimatedThroughput());
    assertEquals(1, r.getEstimatedTimePerPackage());
    assertEnergy(731.10, r.getTotalEnergy(), "total");
    int[] expected = {0, 1, 1, 5, 1, 1};
    for (int i = 0; i < 6; i++) {
      assertEquals(expected[i], r.getOverheatingCounters().get(i), 1, "machine " + i);
    }
    assertEquals(150, r.getEnergySeries().size());
  }

  @Test
  void ac6() {
    List<Double> m = ones();
    m.set(1, 2.0);
    m.set(3, 2.0);
    RunResults r = RunResults.of(run(2.5, m, 1440), 1440, 2.5);
    assertEquals(576, r.getExpectedPackages());
    assertCount(576, r.getGeneratedPackages(), "generated");
    assertCount(576, r.getCompletedPackages(), "completed");
    assertEnergy(5578.14, r.getTotalEnergy(), "total");
    int[] expected = {0, 4, 4, 32, 4, 4};
    for (int i = 0; i < 6; i++) {
      assertEquals(expected[i], r.getOverheatingCounters().get(i), 1, "machine " + i);
    }
    assertEquals(24, r.getEnergySeries().size());
    assertEquals(24, r.getPackagesPerHour().size());
  }

  @Test
  void ac7AtEngineLevelStoppedAtFiveMinutes() {
    SimulationEngine e = new SimulationEngine(3, ones(), new SharedRandom(1));
    e.advanceTo(5 * MIN); // stopped at exactly 5.00 minutes
    e.finish();
    RunResults r = RunResults.of(e, 10, 3);
    assertEquals(4, r.getExpectedPackages()); // T stays the configured 10 minutes
    assertEquals(2, r.getGeneratedPackages());
    assertEquals(1, r.getCompletedPackages());
    assertEnergy(20.26, r.getTotalEnergy(), "total");
    assertEquals(5, r.getEnergySeries().size());
    assertEquals(r.getTotalEnergy(), sum(r.getEnergySeries()), 1e-9);
  }

  // --- the energy series ----------------------------------------------------------------------

  @Test
  void theSeriesHasOneEntryPerMinuteUpTo300MinutesAndAddsUpToTheTotal() {
    assertEquals(5, RunResults.of(run(5, ones(), 5), 5, 5).getEnergySeries().size());
    RunResults r = RunResults.of(run(3, ones(), 10), 10, 3);
    assertEquals(10, r.getEnergySeries().size());
    assertEquals(r.getTotalEnergy(), sum(r.getEnergySeries()), 1e-9);
    RunResults fiveHours = RunResults.of(run(1, ones(), 300), 300, 1);
    assertEquals(300, fiveHours.getEnergySeries().size());
  }

  @Test
  void aLongerRunGetsOneEntryPerHour() {
    RunResults r = RunResults.of(run(2.5, ones(), 301), 301, 2.5);
    // 301 minutes: 5 full hours and a partial interval of one minute
    assertEquals(6, r.getEnergySeries().size());
    assertEquals(r.getTotalEnergy(), sum(r.getEnergySeries()), 1e-9);
  }

  @Test
  void aRunOf400MinutesGivesSixFullHoursAndOnePartialEntry() {
    RunResults r = RunResults.of(run(2.5, ones(), 400), 400, 2.5);
    assertEquals(7, r.getEnergySeries().size());
    assertEquals(r.getTotalEnergy(), sum(r.getEnergySeries()), 1e-9);
    assertTrue(r.getEnergySeries().get(6) < r.getEnergySeries().get(0));
  }

  @Test
  void aStoppedRunEndsItsSeriesWithThePartialInterval() {
    SimulationEngine e = new SimulationEngine(5, ones(), new SharedRandom(1));
    e.advanceTo(90_000);
    e.finish();
    RunResults r = RunResults.of(e, 5, 5);
    assertEquals(2, r.getEnergySeries().size()); // a full minute, then 30 s
    assertTrue(r.getEnergySeries().get(1) < r.getEnergySeries().get(0));
    assertEquals(r.getTotalEnergy(), sum(r.getEnergySeries()), 1e-9);
    assertEquals(1, r.getExpectedPackages()); // T stays 5 minutes
  }

  @Test
  void aRunThatNeverAdvancedHasAnEmptySeriesAndNoPackages() {
    SimulationEngine e = new SimulationEngine(5, ones(), new SharedRandom(1));
    RunResults r = RunResults.of(e, 5, 5);
    assertTrue(r.getEnergySeries().isEmpty());
    assertEquals(0, r.getGeneratedPackages());
    assertEquals(0.0, r.getRealThroughput());
    assertEquals(5.0, r.getRealTimePerPackage()); // T / max(0, 1)
    assertEquals(0.0, r.getEnergyPerPackage());
    assertTrue(r.getPackagesPerHour().isEmpty());
    assertEquals(0.0, r.getAverageLeadTimeSeconds());
    assertEquals(1, r.getExpectedPackages());
  }

  // --- the other formulas ---------------------------------------------------------------------

  @Test
  void aPackageCreatedExactlyAtSixtyMinutesBelongsToHourOne() {
    // g = 60 minutes: creations at 0 and at exactly 60 minutes
    SimulationEngine e = new SimulationEngine(60, ones(), new SharedRandom(1));
    e.advanceTo(61 * MIN);
    assertEquals(2, e.getGeneratedPackages());
    assertEquals(60 * MIN, e.getPackages().get(1).getCreationMs());
    assertEquals(Arrays.asList(1, 1), RunResults.of(e, 120, 60).getPackagesPerHour());
  }

  @Test
  void packagesPerHourIsFilledUpToTheLatestPackageOnly() {
    SimulationEngine e = new SimulationEngine(150, ones(), new SharedRandom(1)); // 0 and 150 min
    e.advanceTo(151 * MIN);
    assertEquals(Arrays.asList(1, 0, 1), RunResults.of(e, 300, 150).getPackagesPerHour());
  }

  @Test
  void theRoundingOfTheExpectedPackagesAndTheEstimates() {
    SimulationEngine e = new SimulationEngine(1, ones(), new SharedRandom(1));
    assertEquals(4, RunResults.of(e, 10, 3).getExpectedPackages());
    assertEquals(40, RunResults.of(e, 60, 1.5).getExpectedPackages());
    assertEquals(150, RunResults.of(e, 150, 1.0).getExpectedPackages());
    assertEquals(576, RunResults.of(e, 1440, 2.5).getExpectedPackages());
    assertEquals(1, RunResults.of(e, 5, 5).getExpectedPackages());
    assertEquals(1, RunResults.of(e, 1, 5).getExpectedPackages());
    // estimated throughput rounds down: 4 / (10 / 60) = 24; 2 / (7 / 60) = 17.14 -> 17
    assertEquals(24, RunResults.of(e, 10, 3).getEstimatedThroughput());
    assertEquals(17, RunResults.of(e, 7, 3.5).getEstimatedThroughput());
    // estimated time rounds down: 10 / 4 = 2
    assertEquals(2, RunResults.of(e, 10, 3).getEstimatedTimePerPackage());
  }

  @Test
  void theOutcomeHoldsExactlyTheStoredValues() {
    RunResults r = RunResults.of(run(1.5, ones(), 60), 60, 1.5);
    RunOutcome o = r.toOutcome();
    assertEquals(r.getExpectedPackages(), o.getExpectedPackages());
    assertEquals(r.getGeneratedPackages(), o.getGeneratedPackages());
    assertEquals(r.getEstimatedThroughput(), o.getEstimatedThroughput());
    assertEquals(r.getRealThroughput(), o.getRealThroughput());
    assertEquals(r.getEstimatedTimePerPackage(), o.getEstimatedTimePerPackage());
    assertEquals(r.getRealTimePerPackage(), o.getRealTimePerPackage());
    assertEquals(r.getPackagesPerHour(), o.getPackagesPerHour());
    assertEquals(r.getTotalEnergy(), o.getTotalEnergy());
    assertEquals(r.getEnergySeries(), o.getEnergySeries());
    assertEquals(6, o.getMachines().size());
    for (int i = 0; i < 6; i++) {
      assertEquals(r.getMachineNames().get(i), o.getMachines().get(i).getMachineName());
      assertEquals(r.getEnergyPerMachine().get(i), o.getMachines().get(i).getEnergy());
      assertEquals(r.getOverheatingCounters().get(i), o.getMachines().get(i).getOverheatingCounter());
      assertEquals(r.getProcessedSteps().get(i), o.getMachines().get(i).getProcessedSteps());
    }
  }

  @Test
  void invalidArgumentsAreRejected() {
    SimulationEngine e = new SimulationEngine(1, ones(), new SharedRandom(1));
    assertThrows(IllegalArgumentException.class, () -> RunResults.of(null, 5, 5));
    assertThrows(IllegalArgumentException.class, () -> RunResults.of(e, 0, 5));
    assertThrows(IllegalArgumentException.class, () -> RunResults.of(e, 5, 0));
    assertThrows(IllegalArgumentException.class, () -> RunResults.of(e, 5, -1));
  }

  @Test
  void theResultListsCannotBeChanged() {
    RunResults r = RunResults.of(run(5, ones(), 5), 5, 5);
    assertThrows(UnsupportedOperationException.class, () -> r.getPackagesPerHour().add(1));
    assertThrows(UnsupportedOperationException.class, () -> r.getEnergySeries().clear());
    assertThrows(UnsupportedOperationException.class, () -> r.getProcessedSteps().clear());
  }

  // --- the minute totals of the engine --------------------------------------------------------

  @Test
  void minuteTotalsAreCumulativeMonotoneAndEqualToAShorterRun() {
    SimulationEngine e = new SimulationEngine(1, ones(), new SharedRandom(1));
    e.advanceTo(30 * MIN + 17_000);
    assertEquals(30, e.getRecordedMinutes());
    assertEquals(0.0, e.getTotalEnergyWhAtMinute(0));
    for (int m = 1; m <= 30; m++) {
      assertTrue(e.getTotalEnergyWhAtMinute(m) > e.getTotalEnergyWhAtMinute(m - 1), "minute " + m);
      SimulationEngine shorter = new SimulationEngine(1, ones(), new SharedRandom(1));
      shorter.advanceTo(m * MIN);
      assertEquals(shorter.getTotalEnergyWh(), e.getTotalEnergyWhAtMinute(m), 0.0, "minute " + m);
    }
    assertTrue(e.getTotalEnergyWhAtMinute(30) <= e.getTotalEnergyWh());
  }

  @Test
  void minuteTotalsDoNotDependOnTheStepSize() {
    SimulationEngine big = new SimulationEngine(1, ones(), new SharedRandom(2));
    big.advanceTo(25 * MIN);
    SimulationEngine small = new SimulationEngine(1, ones(), new SharedRandom(2));
    for (long t = 777; t <= 25 * MIN; t += 777) {
      small.advanceTo(t);
    }
    small.advanceTo(25 * MIN);
    assertEquals(big.getRecordedMinutes(), small.getRecordedMinutes());
    for (int m = 0; m <= 25; m++) {
      assertEquals(big.getTotalEnergyWhAtMinute(m), small.getTotalEnergyWhAtMinute(m), 0.0);
    }
    assertEquals(big.getTotalEnergyWh(), small.getTotalEnergyWh(), 0.0);
  }

  @Test
  void aMinuteThatIsNotRecordedIsRejected() {
    SimulationEngine e = new SimulationEngine(1, ones(), new SharedRandom(1));
    e.advanceTo(2 * MIN + 1);
    assertEquals(2, e.getRecordedMinutes());
    assertThrows(IllegalArgumentException.class, () -> e.getTotalEnergyWhAtMinute(3));
    assertThrows(IllegalArgumentException.class, () -> e.getTotalEnergyWhAtMinute(-1));
    assertEquals(0, new SimulationEngine(1, ones(), new SharedRandom(1)).getRecordedMinutes());
  }

  @Test
  void aVeryLongRunRecordsEveryMinute() {
    SimulationEngine e = new SimulationEngine(2.5, ones(), new SharedRandom(1));
    e.advanceTo(2000 * MIN); // beyond the first buffer sizes
    assertEquals(2000, e.getRecordedMinutes());
    assertEquals(e.getTotalEnergyWh(), e.getTotalEnergyWhAtMinute(2000), 0.0);
  }
}
