package ftdt.sim;

import ftdt.Colour;
import ftdt.ingest.MachineCatalog;
import org.junit.jupiter.api.Test;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The results of Table 4.3, checked against the acceptance runs of SRS Chapter 7. */
class RunResultsTest {

  private static final List<Double> NORMAL = Collections.nCopies(6, 1.0);
  private static final List<Double> FAST_GRIPPERS = List.of(1.0, 2.0, 1.0, 2.0, 1.0, 1.0);
  private static final List<Integer> NONE = List.of(0, 0, 0, 0, 0, 0);

  private static long minutes(int minutes) {
    return minutes * 60_000L;
  }

  private static SimulationEngine engine(int durationMinutes, double interval, List<Double> multipliers) {
    return new SimulationEngine(minutes(durationMinutes), interval, multipliers, new SharedRandom(7));
  }

  private static SimulationEngine finished(int durationMinutes, double interval, List<Double> multipliers) {
    SimulationEngine engine = engine(durationMinutes, interval, multipliers);
    engine.advanceTo(minutes(durationMinutes));
    return engine;
  }

  private static void assertCount(int expected, int actual, String what) {
    assertEquals(expected, actual, Math.max(1, expected * 0.05), what);
  }

  private static void assertWithin5Percent(double expected, double actual, String what) {
    assertEquals(expected, actual, expected * 0.05, what);
  }

  private static double sum(List<Double> series) {
    return series.stream().mapToDouble(Double::doubleValue).sum();
  }

  /** Expected, generated, completed packages, total energy and overheating events of a run. */
  private static void assertAcceptance(RunResults results, int expected, int generated, int completed,
                                       double energy, List<Integer> overheating) {
    assertEquals(expected, results.expectedPackages(), "expected");
    assertCount(generated, results.generatedPackages(), "generated");
    assertCount(completed, results.completedPackages(), "completed");
    assertWithin5Percent(energy, results.totalEnergy(), "total energy");
    assertEquals(MachineCatalog.machineNames(),
        results.machines().stream().map(MachineTotals::machineName).collect(Collectors.toList()));
    for (int i = 0; i < overheating.size(); i++) {
      assertEquals(overheating.get(i), results.machines().get(i).overheatingCounter(), 1,
          results.machines().get(i).machineName());
    }
    assertEquals(results.totalEnergy(),
        results.machines().stream().mapToDouble(MachineTotals::energy).sum(), 1e-6);
    assertEquals(results.generatedPackages(),
        results.packagesPerHour().stream().mapToInt(Integer::intValue).sum());
    assertEquals(results.generatedPackages(),
        results.packagesPerColour().values().stream().mapToInt(Integer::intValue).sum());
    assertEquals(results.totalEnergy() / results.generatedPackages(), results.energyPerPackage(), 1e-9);
    assertEquals(results.totalEnergy(), sum(results.energySeries()), 1e-6);
  }

  private static void assertRates(RunResults results, int estimatedThroughput, double realThroughput,
                                  int estimatedTime, double realTime) {
    assertEquals(estimatedThroughput, results.estimatedThroughput(), "estimated throughput");
    assertWithin5Percent(realThroughput, results.realThroughput(), "real throughput");
    assertEquals(estimatedTime, results.estimatedTimePerPackage(), "estimated time per package");
    assertWithin5Percent(realTime, results.realTimePerPackage(), "real time per package");
  }

  @Test
  void acceptanceRunAc2() {
    SimulationEngine engine = finished(5, 5, NORMAL);

    RunResults results = RunResults.of(engine);

    assertAcceptance(results, 1, 1, 1, 16.88, NONE);
    assertRates(results, 12, 12, 5, 5);
    assertWithin5Percent(173.28, results.averageLeadTimeSeconds(), "lead time");
    assertEquals(List.of(1), results.packagesPerHour());
    double[] energy = {2.14, 2.88, 2.10, 3.17, 2.88, 3.71};
    for (int i = 0; i < energy.length; i++) {
      assertWithin5Percent(energy[i], results.machines().get(i).energy(), results.machines().get(i).machineName());
    }
    assertEquals(List.of(1, 1, 1, 2, 1, 1),
        results.machines().stream().map(MachineTotals::processedSteps).collect(Collectors.toList()));
  }

  @Test
  void acceptanceRunAc3() {
    RunResults results = RunResults.of(finished(10, 3, NORMAL));

    assertAcceptance(results, 4, 4, 3, 39.78, NONE);
    assertRates(results, 24, 24, 2, 2.5);
    assertEquals(List.of(4), results.packagesPerHour());
  }

  @Test
  void acceptanceRunAc4() {
    RunResults results = RunResults.of(finished(60, 1.5, NORMAL));

    assertAcceptance(results, 40, 36, 33, 293.40, List.of(0, 0, 0, 2, 0, 0));
    assertRates(results, 40, 36.00, 1, 1.67);
    assertEquals(List.of(36), results.packagesPerHour());
    assertEquals(36.00, results.realThroughput(), 0.005);
    assertEquals(1.67, results.realTimePerPackage(), 0.005);
  }

  @Test
  void acceptanceRunAc5() {
    RunResults results = RunResults.of(finished(150, 1.0, NORMAL));

    assertAcceptance(results, 150, 86, 83, 731.10, List.of(0, 1, 1, 5, 1, 1));
    assertRates(results, 60, 34.4, 1, 150.0 / 86);
    assertEquals(List.of(36, 34, 16), results.packagesPerHour());
    assertEquals(150, results.energySeriesMinutes().size());
    assertEquals(3, results.energySeries().size());
    assertEquals(results.totalEnergy(), sum(results.energySeriesMinutes()), 1e-6);
  }

  @Test
  void acceptanceRunAc6() {
    RunResults results = RunResults.of(finished(1440, 2.5, FAST_GRIPPERS));

    assertAcceptance(results, 576, 576, 576, 5578.14, List.of(0, 4, 4, 32, 4, 4));
    assertRates(results, 24, 24, 2, 2.5);
    assertEquals(Collections.nCopies(24, 24), results.packagesPerHour());
    assertEquals(24, results.energySeries().size());
    assertEquals(300, results.energySeriesMinutes().size());
    SimulationEngine before = engine(1440, 2.5, FAST_GRIPPERS);
    before.advanceTo(minutes(1140));
    assertEquals(results.totalEnergy() - before.totalEnergyWh(), sum(results.energySeriesMinutes()), 1e-6);
  }

  @Test
  void everyMinuteEntryIsTheEnergyUsedInThatMinute() {
    // long enough for overheating, so that powers change between the marks
    List<Double> series = RunResults.of(finished(150, 1.0, NORMAL)).energySeriesMinutes();
    SimulationEngine engine = engine(150, 1.0, NORMAL);
    double before = 0;
    for (int minute = 1; minute <= 150; minute++) {
      engine.advanceTo(minutes(minute));
      assertEquals(engine.totalEnergyWh() - before, series.get(minute - 1), 1e-9, "minute " + minute);
      before = engine.totalEnergyWh();
    }
  }

  @Test
  void theSeriesDoNotDependOnPacing() {
    RunResults atOnce = RunResults.of(finished(400, 1.0, NORMAL));
    SimulationEngine inSteps = engine(400, 1.0, NORMAL);
    for (long time = 0; time < minutes(400); time += 997) {
      inSteps.advanceTo(time);
    }
    inSteps.advanceTo(minutes(400));

    assertEquals(atOnce.energySeries(), RunResults.of(inSteps).energySeries());
    assertEquals(atOnce.energySeriesMinutes(), RunResults.of(inSteps).energySeriesMinutes());
  }

  @Test
  void aStoppedRunKeepsTheConfiguredDurationAndEndsItsSeriesWhereItStopped() {
    SimulationEngine engine = engine(10, 3, NORMAL);
    engine.advanceTo(minutes(5));
    double atFive = engine.totalEnergyWh();
    engine.advanceTo(330_000);
    engine.finish();

    RunResults results = RunResults.of(engine);

    assertEquals(4, results.expectedPackages());
    assertEquals(24, results.estimatedThroughput());
    assertEquals(2, results.generatedPackages());
    assertEquals(12.0, results.realThroughput(), 1e-9);
    assertEquals(5.0, results.realTimePerPackage(), 1e-9);
    assertEquals(6, results.energySeriesMinutes().size());
    assertEquals(results.totalEnergy() - atFive, results.energySeriesMinutes().get(5), 1e-9);
    assertEquals(1, results.energySeries().size());
    assertEquals(results.totalEnergy(), results.energySeries().get(0), 1e-9);
  }

  @Test
  void aRunStoppedBeforeTheFirstCompletionHasNoLeadTime() {
    SimulationEngine engine = engine(10, 3, NORMAL);
    engine.advanceTo(60_000);
    engine.finish();

    RunResults results = RunResults.of(engine);

    assertEquals(1, results.generatedPackages());
    assertEquals(0, results.completedPackages());
    assertEquals(0.0, results.averageLeadTimeSeconds());
    assertEquals(1, results.energySeriesMinutes().size());
  }

  @Test
  void aRunWithoutAnyPackageHasEmptyListsAndNoEnergyPerPackage() {
    SimulationEngine engine = engine(10, 3, NORMAL);
    engine.finish();

    RunResults results = RunResults.of(engine);

    assertEquals(0, results.generatedPackages());
    assertEquals(0.0, results.energyPerPackage());
    assertEquals(10.0, results.realTimePerPackage(), 1e-9);
    assertTrue(results.packagesPerHour().isEmpty());
    assertTrue(results.energySeries().isEmpty());
    assertTrue(results.energySeriesMinutes().isEmpty());
    assertEquals(0, results.packagesPerColour().get(Colour.RED));
  }
}
